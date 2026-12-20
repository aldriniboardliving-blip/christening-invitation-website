"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Check, Heart, X } from "lucide-react";
import type { InvitationBaby, InvitationConfig } from "@/types/invitation";
import type { Recipient } from "@/types/recipient";
import { getGodparentRoleLabel } from "@/lib/recipients";
import { silk } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  createResponseId,
  submitGodparentResponse,
  type GodparentDeliveryStatus,
  type GodparentResponsePayload,
  type GodparentResponseValue,
} from "@/lib/godparentResponse";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAmbience } from "@/components/ui/Ambience";

interface GodparentRequestProps {
  invitation: InvitationConfig;
  recipient: Recipient;
}

type DeliveryState = GodparentDeliveryStatus | "idle" | "sending";

const primaryActionClassName = "btn btn-primary";
const secondaryActionClassName = "btn btn-secondary";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("godparent-response-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("godparent-response-change", callback);
  };
}

function subscribeNoop() {
  return () => {};
}

function buildResponseMailto(
  email: string,
  recipient: Recipient,
  babyName: string,
  roleLabel: string,
  response: GodparentResponseValue,
): string {
  const subject = `Godparent response from ${recipient.name}`;
  const body =
    response === "accepted"
      ? `Dear family,\n\nYes, I would be honored to be a ${roleLabel} to ${babyName}.\n\nWith love,\n${recipient.name}`
      : `Dear family,\n\nThank you for thinking of me. I am sorry, but I cannot accept the role of ${roleLabel} to ${babyName}.\n\nWith love,\n${recipient.name}`;

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Small status line under the confirmation card. */
function DeliveryNote({
  state,
  onRetry,
}: {
  state: DeliveryState;
  onRetry: () => void;
}) {
  if (state === "idle") return null;

  const messages: Record<Exclude<DeliveryState, "idle">, string> = {
    sending: "Saving your answer for the family\u2026",
    sent: "Your answer has been sent to the family.",
    failed:
      "We could not reach the family\u2019s response sheet. Your answer is still saved on this device.",
    "not-configured":
      "Your answer is saved on this device. The family will confirm with you directly.",
  };

  const failed = state === "failed";

  return (
    <div className="mt-5" aria-live="polite">
      <p
        className={cn(
          "mx-auto max-w-sm rounded-2xl border px-4 py-2.5 text-[0.78rem] leading-relaxed",
          failed
            ? "border-gold/30 bg-gold-soft/55 text-gold-deep"
            : "border-sage/30 bg-sage-soft/50 text-sage-deep",
        )}
      >
        {messages[state]}
      </p>

      {failed ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-gold-deep underline decoration-gold/40 underline-offset-4 transition-colors hover:text-ink"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}

interface ResponseDialogProps {
  answer: GodparentResponseValue;
  baby: InvitationBaby;
  recipient: Recipient;
  roleLabel: string;
  signature: string;
  contactEmail: string;
  delivery: DeliveryState;
  onRetry: () => void;
  onClose: () => void;
}

function ResponseDialog({
  answer,
  baby,
  recipient,
  roleLabel,
  signature,
  contactEmail,
  delivery,
  onRetry,
  onClose,
}: ResponseDialogProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const accepted = answer === "accepted";

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-abyss/55 px-4 py-8 backdrop-blur-md"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: silk }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="godparent-response-title"
        onClick={(event) => event.stopPropagation()}
        initial={{ opacity: 0, y: 26, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.5, ease: silk }}
        className="glass-card relative max-h-full w-full max-w-md overflow-y-auto rounded-[2rem] bg-paper px-6 py-9 text-center shadow-lift sm:px-9"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-sage/25 bg-paper/80 text-muted transition-all duration-300 hover:rotate-90 hover:border-sage/50 hover:text-ink"
        >
          <X aria-hidden="true" className="size-4" strokeWidth={1.8} />
        </button>

        <span
          aria-hidden="true"
          className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
        />

        {accepted ? (
          <>
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-[linear-gradient(135deg,#3EC6C9_0%,#2F80ED_100%)] text-white shadow-[0_18px_34px_-16px_rgba(47,128,237,0.75)]">
              <Check aria-hidden="true" className="size-8" strokeWidth={1.8} />
            </span>

            <p
              id="godparent-response-title"
              className="mt-6 font-display text-[2rem] leading-tight text-ink text-balance"
            >
              Thank you for saying yes.
            </p>

            <p className="mt-3 text-[0.92rem] leading-7 text-sage-deep">
              You will be a wonderful {roleLabel} to {baby.firstName}. We are so
              grateful you will be celebrating with us.
            </p>
          </>
        ) : (
          <>
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-sage-soft/75 text-sage-deep">
              <Heart aria-hidden="true" className="size-7" strokeWidth={1.6} />
            </span>

            <p
              id="godparent-response-title"
              className="mt-6 font-display text-[2rem] leading-tight text-ink text-balance"
            >
              Thank you for considering it.
            </p>

            <p className="mt-3 text-[0.92rem] leading-7 text-sage-deep">
              We completely understand, and we are still so glad you are part of{" "}
              {baby.firstName}&apos;s life.
            </p>
          </>
        )}

        <DeliveryNote state={delivery} onRetry={onRetry} />

        {contactEmail ? (
          <a
            href={buildResponseMailto(
              contactEmail,
              recipient,
              baby.firstName,
              roleLabel,
              answer,
            )}
            className={`mt-6 ${primaryActionClassName}`}
          >
            Send Email Response
          </a>
        ) : null}

        <p className="mt-7 text-[0.6rem] font-medium uppercase tracking-[0.28em] text-muted">
          With love, {signature}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function GodparentRequest({
  invitation,
  recipient,
}: GodparentRequestProps) {
  const { baby, closing, godparentInvitation } = invitation;
  const roleLabel = getGodparentRoleLabel(recipient.role);
  const contactEmail = godparentInvitation.response.contactEmail.trim();

  // Render the portal only after hydration so server and client markup match.
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  // Check localStorage for previous response safely with useSyncExternalStore
  const getSnapshot = useCallback(() => {
    try {
      return (
        window.localStorage.getItem(`godparent-response-${recipient.id}`) !==
        null
      );
    } catch {
      return false;
    }
  }, [recipient.id]);

  const hasStoredResponse = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => false,
  );

  // Answer currently shown in the confirmation dialog (null = closed)
  const [responseType, setResponseType] =
    useState<GodparentResponseValue | null>(null);

  // Delivery status of the current answer to the family's spreadsheet
  const [delivery, setDelivery] = useState<DeliveryState>("idle");

  // Kept so a failed delivery can be retried with the same idempotency key
  const lastPayload = useRef<GodparentResponsePayload | null>(null);

  const dialogOpen = responseType !== null;
  const showButtons = !hasStoredResponse && !dialogOpen;

  const closeDialog = useCallback(() => setResponseType(null), []);

  // Handle button click - store locally, then send to the spreadsheet
  const handleResponse = (value: GodparentResponseValue) => {
    setResponseType(value);
    setDelivery("sending");

    try {
      window.localStorage.setItem(`godparent-response-${recipient.id}`, value);
      window.dispatchEvent(new Event("godparent-response-change"));
    } catch {
      // Ignore write errors (e.g. quota or private mode); delivery still runs
    }

    const payload: GodparentResponsePayload = {
      responseId: createResponseId(),
      recipientId: recipient.id,
      name: recipient.name,
      role: roleLabel,
      response: value,
      babyName: baby.fullName,
      invitationUrl: window.location.href,
      respondedAt: new Date().toISOString(),
    };

    lastPayload.current = payload;

    void submitGodparentResponse(payload).then(setDelivery);
  };

  const retryDelivery = () => {
    const payload = lastPayload.current;

    if (!payload) return;

    setDelivery("sending");
    void submitGodparentResponse(payload).then(setDelivery);
  };

  return (
    <section
      id="special-request"
      aria-labelledby="special-request-title"
      className="relative overflow-hidden border-y border-white/60 bg-[linear-gradient(180deg,var(--color-ivory)_0%,var(--color-ivory-deep)_100%)] py-20 sm:py-28 lg:py-32"
    >
      <SectionAmbience variant="duo" />

      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Monogram
            letters={baby.monogram}
            className="mx-auto size-14 text-xl"
          />

          <Eyebrow className="mt-7">{godparentInvitation.eyebrow}</Eyebrow>

          <h2
            id="special-request-title"
            className="mt-5 font-display text-[clamp(2.4rem,6vw,3.25rem)] leading-[1.02] tracking-[-0.02em] text-ink text-balance"
          >
            Dear {recipient.name},
          </h2>

          {recipient.personalizedMessage ? (
            <p className="glass-card mx-auto mt-6 max-w-lg rounded-[1.6rem] px-6 py-4 font-display text-lg italic leading-relaxed text-sage-deep">
              {recipient.personalizedMessage}
            </p>
          ) : null}

          <p className="mx-auto mt-7 max-w-xl text-[0.95rem] leading-8 text-muted">
            {godparentInvitation.request}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass-card relative mx-auto mt-10 max-w-xl overflow-hidden rounded-[2rem] px-6 py-9 sm:px-10 sm:py-11">
            <span
              aria-hidden="true"
              className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-sage/18 blur-3xl"
            />

            {hasStoredResponse && !dialogOpen ? null : (
              <p className="relative text-center font-display text-[2.1rem] leading-[1.08] text-ink text-balance sm:text-[2.55rem]">
                Will you be my{" "}
                <span className="text-gradient italic">{roleLabel}</span>?
              </p>
            )}

            {showButtons ? (
              // Show interactive buttons only if no stored response
              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleResponse("accepted")}
                  className={primaryActionClassName}
                >
                  <Check
                    aria-hidden="true"
                    className="relative size-3.5"
                    strokeWidth={2}
                  />
                  <span className="relative">Yes, I would be honored</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleResponse("declined")}
                  className={secondaryActionClassName}
                >
                  <X
                    aria-hidden="true"
                    className="relative size-3.5"
                    strokeWidth={1.8}
                  />
                  <span className="relative">Sorry, I cannot accept</span>
                </button>
              </div>
            ) : !dialogOpen && hasStoredResponse ? (
              // Show thank you message when a response is already stored
              <div className="relative mt-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-sage-soft/55 px-4 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-sage-deep">
                  <Check aria-hidden="true" className="size-3.5" />
                  Response recorded
                </p>
                <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">
                  Thank you for considering this special role in{" "}
                  {baby.firstName}&apos;s life. Your response has been saved.
                </p>

                {delivery === "failed" ? (
                  <DeliveryNote state={delivery} onRetry={retryDelivery} />
                ) : null}
              </div>
            ) : null}

            {contactEmail ? (
              // Show mailto response options
              <div className="relative">
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={buildResponseMailto(
                      contactEmail,
                      recipient,
                      baby.firstName,
                      roleLabel,
                      "accepted",
                    )}
                    className={primaryActionClassName}
                  >
                    <span className="relative">
                      {godparentInvitation.response.acceptLabel}
                    </span>
                  </a>
                  <a
                    href={buildResponseMailto(
                      contactEmail,
                      recipient,
                      baby.firstName,
                      roleLabel,
                      "declined",
                    )}
                    className={secondaryActionClassName}
                  >
                    <span className="relative">
                      {godparentInvitation.response.declineLabel}
                    </span>
                  </a>
                </div>

                <p className="mt-4 text-[0.74rem] leading-relaxed text-muted">
                  {godparentInvitation.response.note}
                </p>
              </div>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mx-auto mt-8 max-w-xl text-center">
            <OrnamentDivider className="my-8" />

            <p className="mx-auto max-w-lg font-display text-[1.3rem] italic leading-relaxed text-sage-deep sm:text-[1.45rem]">
              {godparentInvitation.closing}
            </p>

            <p className="mt-6 text-[0.58rem] font-medium uppercase tracking-[0.3em] text-muted">
              With love, {closing.signature}
            </p>
          </div>
        </Reveal>
      </Container>

      {/*
        The dialog is portalled to <body> so the section's animated
        transform/filter cannot trap its fixed positioning.
      */}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {responseType !== null ? (
                <ResponseDialog
                  key="godparent-response-dialog"
                  answer={responseType}
                  baby={baby}
                  recipient={recipient}
                  roleLabel={roleLabel}
                  signature={closing.signature}
                  contactEmail={contactEmail}
                  delivery={delivery}
                  onRetry={retryDelivery}
                  onClose={closeDialog}
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </section>
  );
}
