"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, Check, Copy, ExternalLink, ShieldCheck } from "lucide-react";
import type { InvitationConfig } from "@/types/invitation";
import type { Recipient } from "@/types/recipient";
import { getGodparentRoleLabel } from "@/lib/recipients";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { SectionAmbience } from "@/components/ui/Ambience";
import { Reveal } from "@/components/ui/Reveal";

export interface RecipientLink {
  recipient: Recipient;
  url: string;
}

interface LinksManagerProps {
  invitation: InvitationConfig;
  links: readonly RecipientLink[];
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path below.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function LinksManager({ invitation, links }: LinksManagerProps) {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!copiedSlug && !status) return;

    const timer = window.setTimeout(() => {
      setCopiedSlug(null);
      setStatus("");
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [copiedSlug, status]);

  async function handleCopyLink(recipient: Recipient, url: string) {
    const copied = await copyToClipboard(url);
    setCopiedSlug(copied ? recipient.slug : null);
    setStatus(
      copied
        ? `Invitation link for ${recipient.name} copied.`
        : "Could not copy automatically. Select the URL and copy it manually.",
    );
  }

  async function handleCopyAll() {
    const text = links
      .map(
        ({ recipient, url }) =>
          `${getGodparentRoleLabel(recipient.role)} ${recipient.name}\n${url}`,
      )
      .join("\n\n");

    const copied = await copyToClipboard(text);
    setCopiedSlug(null);
    setStatus(
      copied
        ? `All ${links.length} personalized links copied.`
        : "Could not copy automatically. Open each invitation and copy its URL.",
    );
  }

  return (
    <main className="relative min-h-svh overflow-hidden bg-ivory py-14 sm:py-20">
      <SectionAmbience variant="aqua" waves={false} />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Monogram
            letters={invitation.baby.monogram}
            className="mx-auto size-14 text-xl"
          />

          <Eyebrow className="mt-7">Owner tools</Eyebrow>

          <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.02em] text-ink text-balance">
            Godparent <span className="text-gradient italic">invitation links</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[0.92rem] leading-7 text-muted">
            Copy a personalized link, scan its QR code, or share the whole set.
            This page is available in development only and is not published in
            production.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopyAll}
              className="btn btn-primary group"
            >
              <Copy
                aria-hidden="true"
                className="relative size-3.5"
                strokeWidth={1.8}
              />
              <span className="relative">Copy all links</span>
            </button>

            <Link href="/invitation/" className="btn btn-secondary group">
              <ArrowLeft
                aria-hidden="true"
                className="relative size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                strokeWidth={1.8}
              />
              <span className="relative">General invitation</span>
            </Link>
          </div>

          <p
            role="status"
            aria-live="polite"
            className={cn(
              "mt-4 min-h-5 text-[0.72rem] font-medium leading-relaxed text-sage-deep transition-opacity duration-300",
              status ? "opacity-100" : "opacity-0",
            )}
          >
            {status || "Copy status"}
          </p>
        </Reveal>

        <OrnamentDivider className="my-10 sm:my-12" />

        <div className="grid gap-6 sm:grid-cols-2">
          {links.map(({ recipient, url }, index) => {
            const roleLabel = getGodparentRoleLabel(recipient.role);
            const copied = copiedSlug === recipient.slug;

            return (
              <Reveal key={recipient.id} delay={(index % 2) * 0.07}>
                <article className="glass-card relative h-full overflow-hidden rounded-[1.9rem] p-6 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[0.56rem] font-semibold uppercase tracking-[0.28em] text-gold-deep">
                        {roleLabel}
                      </p>
                      <h2 className="mt-2 font-display text-[1.7rem] leading-tight text-ink">
                        {recipient.name}
                      </h2>
                      {recipient.personalizedMessage ? (
                        <p className="mt-2 line-clamp-2 font-display text-sm italic leading-relaxed text-sage-deep">
                          {recipient.personalizedMessage}
                        </p>
                      ) : null}
                    </div>

                    <div className="shrink-0 rounded-[1.3rem] border border-sage/25 bg-white p-2 shadow-soft">
                      <QRCodeSVG
                        value={url}
                        size={104}
                        level="M"
                        marginSize={2}
                        bgColor="#FFFFFF"
                        fgColor="#0F2C3A"
                        title={`QR code for ${recipient.name}'s invitation`}
                      />
                    </div>
                  </div>

                  <p className="mt-4 break-all rounded-xl border border-ink/10 bg-ivory-deep/60 px-3 py-2 font-mono text-[0.68rem] leading-relaxed text-muted">
                    {url}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(recipient, url)}
                      aria-label={`Copy invitation link for ${recipient.name}`}
                      className={cn(
                        "btn btn-sm",
                        copied
                          ? "border-sage/45 bg-sage-soft/70 text-sage-deep shadow-none"
                          : "btn-primary",
                      )}
                    >
                      {copied ? (
                        <Check
                          aria-hidden="true"
                          className="relative size-3.5"
                          strokeWidth={2}
                        />
                      ) : (
                        <Copy
                          aria-hidden="true"
                          className="relative size-3.5"
                          strokeWidth={1.8}
                        />
                      )}
                      <span className="relative">
                        {copied ? "Copied" : "Copy link"}
                      </span>
                    </button>

                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm group"
                    >
                      <span className="relative">Open</span>
                      <ExternalLink
                        aria-hidden="true"
                        className="relative size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.8}
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="glass-card mx-auto mt-12 max-w-2xl rounded-[1.75rem] px-6 py-6 text-center sm:px-8">
            <p className="inline-flex items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-gold-deep">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Privacy note
            </p>
            <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">
              This is a static website. Recipient names and slugs are embedded
              in the exported files, so anyone with access to the site can
              inspect them. Readable slugs are convenient, not secret. For
              stronger privacy, use a server-side lookup with opaque tokens.
            </p>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
