/**
 * Delivery of ninong/ninang answers to the family's monitoring spreadsheet.
 *
 * The invitation is exported as a fully static site (`output: "export"`), so
 * there is no Next.js server that could host a route handler. The browser
 * therefore posts straight to a Google Apps Script Web App that is bound to the
 * spreadsheet. The script source and the one-time deployment steps live in
 * `google-apps-script/`.
 *
 * Requests are sent as `text/plain` so the browser treats them as a "simple
 * request" and never issues a CORS preflight, which Apps Script cannot answer.
 */

export type GodparentResponseValue = "accepted" | "declined";

/** Outcome of one delivery attempt, used to drive the confirmation UI. */
export type GodparentDeliveryStatus = "sent" | "failed" | "not-configured";

export interface GodparentResponsePayload {
  /**
   * Idempotency key. Apps Script ignores a payload whose id is already in the
   * sheet, so a retried request can never create a duplicate row.
   */
  responseId: string;
  recipientId: string;
  name: string;
  role: string;
  response: GodparentResponseValue;
  babyName: string;
  /** The personalized link the guest actually opened. */
  invitationUrl: string;
  /** ISO 8601 timestamp recorded on the guest's device. */
  respondedAt: string;
}

/**
 * Build-time value. `NEXT_PUBLIC_*` variables are inlined when the site is
 * built, so a host such as Vercel only picks this up if the variable is set in
 * that project's environment settings - not merely in a local `.env` file.
 */
const ENV_ENDPOINT = (
  process.env.NEXT_PUBLIC_GODPARENT_RESPONSE_ENDPOINT ?? ""
).trim();

/**
 * Runtime fallback. `public/godparent-endpoint.json` ships with the static
 * files, so it works on any host without any build configuration. Edit it on
 * GitHub and redeploy - no local build required.
 */
const RUNTIME_ENDPOINT_PATH = "/godparent-endpoint.json";

const REQUEST_TIMEOUT_MS = 12_000;

/** Apps Script Web App URLs look like `https://script.google.com/macros/s/<id>/exec`. */
function isUsableEndpoint(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.startsWith("https://") &&
    value.includes("/macros/") &&
    value.trim().length > 24
  );
}

let resolvedEndpoint: string | null | undefined;

/** Resolve the Web App URL once: build-time env first, then the runtime file. */
async function resolveEndpoint(): Promise<string | null> {
  if (resolvedEndpoint !== undefined) return resolvedEndpoint;

  if (isUsableEndpoint(ENV_ENDPOINT)) {
    resolvedEndpoint = ENV_ENDPOINT;
    return resolvedEndpoint;
  }

  try {
    const response = await fetch(RUNTIME_ENDPOINT_PATH, { cache: "no-store" });

    if (response.ok) {
      const data: unknown = await response.json();
      const value = (data as { endpoint?: unknown } | null)?.endpoint;

      if (isUsableEndpoint(value)) {
        resolvedEndpoint = value.trim();
        return resolvedEndpoint;
      }
    }
  } catch {
    // No runtime file, or it is unreachable: fall through to "not configured".
  }

  resolvedEndpoint = null;

  console.warn(
    "[godparent] No response endpoint configured. Set NEXT_PUBLIC_GODPARENT_RESPONSE_ENDPOINT, or put your Apps Script /exec URL in public/godparent-endpoint.json.",
  );

  return resolvedEndpoint;
}

/** Create the idempotency key for one answer. */
export function createResponseId(): string {
  const cryptoApi = globalThis.crypto;

  if (cryptoApi && typeof cryptoApi.randomUUID === "function") {
    return cryptoApi.randomUUID();
  }

  return `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

async function fetchWithTimeout(
  endpoint: string,
  init: RequestInit,
  signal?: AbortSignal,
): Promise<Response> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, REQUEST_TIMEOUT_MS);

  signal?.addEventListener("abort", abort);

  try {
    return await fetch(endpoint, {
      ...init,
      cache: "no-store",
      redirect: "follow",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}

const POST_INIT: RequestInit = {
  method: "POST",
  // A safelisted content type keeps this a simple request (no preflight).
  headers: { "Content-Type": "text/plain;charset=utf-8" },
};

/**
 * Readable request. Returns the parsed result only when the script really
 * answered with `{ ok: true }`. A redirect to a Google sign-in page, a plain
 * error page, or a non-JSON reply all count as a failure.
 */
async function postReadable(
  endpoint: string,
  body: string,
  signal?: AbortSignal,
): Promise<boolean> {
  const response = await fetchWithTimeout(
    endpoint,
    { ...POST_INIT, mode: "cors", body },
    signal,
  );

  if (!response.ok) return false;

  const contentType = response.headers.get("content-type") ?? "";

  // A 200 HTML page means the request never reached the script (typically the
  // Web App is not deployed with access "Anyone" and Google redirected to login).
  if (!contentType.includes("json")) return false;

  try {
    const data: unknown = await response.json();

    return (data as { ok?: unknown } | null)?.ok === true;
  } catch {
    return false;
  }
}

/** Opaque fire-and-forget request; the browser exposes neither status nor body. */
async function postOpaque(
  endpoint: string,
  body: string,
  signal?: AbortSignal,
): Promise<void> {
  await fetchWithTimeout(
    endpoint,
    { ...POST_INIT, mode: "no-cors", body },
    signal,
  );
}

/**
 * Send one answer to the spreadsheet.
 *
 * Success is only reported when the script confirms it with `{ ok: true }`.
 * If the readable request throws (CORS or network), the same payload is sent
 * once more as an opaque request so the answer is not lost, but the result is
 * reported as "failed" rather than claiming a delivery that could not be
 * confirmed. Retrying is safe: the script ignores a `responseId` it already
 * wrote.
 */
export async function submitGodparentResponse(
  payload: GodparentResponsePayload,
  options: { signal?: AbortSignal } = {},
): Promise<GodparentDeliveryStatus> {
  const endpoint = await resolveEndpoint();

  if (!endpoint) return "not-configured";

  const body = JSON.stringify(payload);

  try {
    return (await postReadable(endpoint, body, options.signal))
      ? "sent"
      : "failed";
  } catch {
    try {
      await postOpaque(endpoint, body, options.signal);
    } catch {
      // Best effort only; fall through and report the failure.
    }

    return "failed";
  }
}
