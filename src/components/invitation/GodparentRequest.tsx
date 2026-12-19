"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import type { InvitationBaby, InvitationConfig } from "@/types/invitation";
import type { Recipient } from "@/types/recipient";
import { getGodparentRoleLabel } from "@/lib/recipients";
import {
  createResponseId,
  submitGodparentResponse,
  type GodparentDeliveryStatus,
  type GodparentResponsePayload,
  type GodparentResponseValue,
} from "@/lib/godparentResponse";
import { Sprig } from "@/components/ui/Botanical";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";
import { OrnamentDivider } from "@/components/ui/Ornament";

interface GodparentRequestProps {
  invitation: InvitationConfig;
  recipient: Recipient;
}

const silk = [0.22, 1, 0.36, 1] as const;

type DeliveryState = GodparentDeliveryStatus | "idle" | "sending";

const primaryActionClassName =
  "inline-flex items-center justify-center rounded-full border border-gold-deep/20 bg-gold px-6 py-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-[#2f332e] shadow-[0_16px_30px_-16px_rgba(168,135,74,0.7)] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-gold-deep hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2";

const secondaryActionClassName =
  "inline-flex items-center justify-center rounded-full border border-sage/30 bg-paper/60 px-6 py-3 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-sage-deep transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-sage/50 hover:bg-sage-soft/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/50 focus-visible:ring-offset-2";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("godparent-response-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("godparent-response-change", callback);
  };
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

  return (
    <div className="mt-5" aria-live="polite">
      <p
        className={
          state === "failed"
            ? "text-[0.72rem] leading-relaxed text-gold-deep"
            : "text-[0.72rem] leading-relaxed text-muted"
        }
      >
        {messages[state]}
      </p>

      {state === "failed" ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-sage-deep underline decoration-sage/40 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/50 focus-visible:ring-offset-2"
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
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4 py-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="godparent-response-title"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-full w-full max-w-md overflow-y-auto rounded-[1.75rem] border border-gold/25 bg-paper px-6 py-8 text-center shadow-[0_30px_80px_-40px_rgba(52,56,50,0.55)] sm:px-9"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-3 text-2xl leading-none text-sage/50 transition-colors hover:text-sage-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/50 focus-visible:ring-offset-2"
        >
          &times;
        </button>

        {answer === "accepted" ? (
          <>
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-sage-soft/70 text-sage-deep">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-8"
              >
                <path d="m4.5 12.5 4.5 4.5L19.5 6.5" />
              </svg>
            </span>

            <p
              id="godparent-response-title"
              className="mt-6 font-display text-2xl leading-tight text-ink text-balance"
            >
              Thank you for saying yes.
            </p>

            <p className="mt-3 text-[0.9rem] leading-relaxed text-sage-deep">
              You will be a wonderful {roleLabel} to {baby.firstName}. We are so
              grateful you will be celebrating with us.
            </p>
          </>
        ) : (
          <>
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-ivory-deep text-sage-deep/80">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-8"
              >
                <path d="M12 20s-7-4.4-7-9.2A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7 2.8C19 15.6 12 20 12 20Z" />
              </svg>
            </span>

            <p
              id="godparent-response-title"
              className="mt-6 font-display text-2xl leading-tight text-ink text-balance"
            >
              Thank you for considering it.
            </p>

            <p className="mt-3 text-[0.9rem] leading-relaxed text-sage-deep">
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

        <p className="mt-6 text-[0.62rem] uppercase tracking-[0.28em] text-muted">
          With love, {signature}
        </p>
      </div>
    </div>
  );
}

export function GodparentRequest({
  invitation,
  recipient,
}: GodparentRequestProps) {
  const { baby, closing, godparentInvitation } = invitation;
  const roleLabel = getGodparentRoleLabel(recipient.role);
  const contactEmail = godparentInvitation.response.contactEmail.trim();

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

  // Track response type for modal state
  const [responseType, setResponseType] =
    useState<GodparentResponseValue | null>(null);

  // Delivery status of the current answer to the family's spreadsheet
  const [delivery, setDelivery] = useState<DeliveryState>("idle");

  // Kept so a failed delivery can be retried with the same idempotency key
  const lastPayload = useRef<GodparentResponsePayload | null>(null);

  // When response is stored, buttons should be hidden and modal shown
  const showButtons = !hasStoredResponse && responseType === null;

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
      className="relative overflow-hidden border-y border-gold/15 bg-[linear-gradient(180deg,var(--color-ivory-deep)_0%,var(--color-ivory)_100%)] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-t-[15rem] border border-sage/15 sm:h-[40rem] sm:w-[34rem]" />
        <div className="absolute left-1/2 top-1/2 h-[31rem] w-[25rem] -translate-x-1/2 -translate-y-1/2 rounded-t-[14rem] border border-gold/10 sm:h-[37rem] sm:w-[31rem]" />
        <div className="absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage/10 blur-3xl" />
        <Sprig className="absolute -left-10 bottom-0 h-64 w-40 rotate-[22deg] text-sage/30 sm:left-4 sm:h-72 sm:w-44" />
        <Sprig
          mirrored
          className="absolute -right-10 top-0 h-64 w-40 -rotate-12 text-sage/25 sm:right-4 sm:h-72 sm:w-44"
        />
        <span className="absolute left-[18%] top-[24%] size-1 rounded-full bg-gold/40" />
        <span className="absolute bottom-[22%] right-[16%] size-1.5 rounded-full bg-sage/50" />
      </div>

      <Container className="relative">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 28, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: silk }}
        >
          <Monogram
            letters={baby.monogram}
            className="mx-auto size-14 text-xl"
          />

          <Eyebrow className="mt-7">{godparentInvitation.eyebrow}</Eyebrow>

          <h2
            id="special-request-title"
            className="mt-5 font-display text-[2.55rem] leading-[1.02] text-ink text-balance sm:text-5xl"
          >
            Dear {recipient.name},
          </h2>

          {recipient.personalizedMessage ? (
            <p className="mx-auto mt-6 max-w-lg rounded-2xl border border-sage/25 bg-sage-soft/45 px-5 py-4 font-display text-lg italic leading-relaxed text-sage-deep">
              {recipient.personalizedMessage}
            </p>
          ) : null}

          <p className="mx-auto mt-7 max-w-xl text-[0.95rem] leading-8 text-ink/75">
            {godparentInvitation.request}
          </p>

          <div className="relative mx-auto mt-9 max-w-xl overflow-hidden rounded-[2rem] border border-gold/25 bg-paper/80 px-6 py-8 shadow-soft sm:px-9 sm:py-10">
            <span
              aria-hidden="true"
              className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
            />

            <p className="font-display text-[2rem] leading-tight text-ink text-balance sm:text-4xl">
              Will you be my{" "}
              <span className="italic text-sage-deep">{roleLabel}</span>?
            </p>

            {showButtons ? (
              // Show interactive buttons only if no stored response
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={() => handleResponse("accepted")}
                  className={`gap-2 ${primaryActionClassName}`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-3.5"
                  >
                    <path d="m5 13 4 4L19 6" />
                  </svg>
                  Yes, I would be honored
                </button>

                <button
                  type="button"
                  onClick={() => handleResponse("declined")}
                  className={`gap-2 ${secondaryActionClassName}`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-3.5"
                  >
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                  Sorry, I cannot accept
                </button>
              </div>
            ) : responseType === null ? (
              // Show thank you message when a response is already stored
              <div>
                <p className="mt-4 text-[0.62rem] leading-relaxed text-sage-deep">
                  Thank you for considering this special role in{" "}
                  {baby.firstName}&apos;s life.
                </p>
                <p className="mt-2 text-[0.55rem] uppercase tracking-[0.3em] text-muted">
                  Your response has been recorded.
                </p>

                {delivery === "failed" ? (
                  <DeliveryNote state={delivery} onRetry={retryDelivery} />
                ) : null}
              </div>
            ) : null}

            {contactEmail ? (
              // Show mailto response options
              <div>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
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
                    {godparentInvitation.response.acceptLabel}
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
                    {godparentInvitation.response.declineLabel}
                  </a>
                </div>

                <p className="mt-4 text-[0.62rem] leading-relaxed text-muted">
                  {godparentInvitation.response.note}
                </p>
              </div>
            ) : null}
          </div>

          <OrnamentDivider className="my-8" />

          <p className="mx-auto max-w-lg font-display text-[1.2rem] italic leading-relaxed text-sage-deep sm:text-[1.35rem]">
            {godparentInvitation.closing}
          </p>

          <p className="mt-6 text-[0.55rem] uppercase tracking-[0.3em] text-muted">
            With love, {closing.signature}
          </p>
        </motion.div>
      </Container>

      {/*
        The dialog is portalled to <body> so the section's animated
        transform/filter cannot trap its fixed positioning.
      */}
      {responseType !== null
        ? createPortal(
            <ResponseDialog
              answer={responseType}
              baby={baby}
              recipient={recipient}
              roleLabel={roleLabel}
              signature={closing.signature}
              contactEmail={contactEmail}
              delivery={delivery}
              onRetry={retryDelivery}
              onClose={() => setResponseType(null)}
            />,
            document.body,
          )
        : null}
    </section>
  );
}
