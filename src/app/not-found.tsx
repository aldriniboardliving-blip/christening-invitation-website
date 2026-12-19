import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { invitation } from "@/config/invitation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Monogram } from "@/components/ui/Monogram";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { SectionAmbience } from "@/components/ui/Ambience";

export const metadata: Metadata = {
  title: `Invitation not found | ${invitation.baby.fullName}`,
  description:
    "The personalized invitation link could not be found. Open the general invitation instead.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh items-center overflow-hidden bg-ivory py-20">
      <SectionAmbience variant="duo" />

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <div className="cover-rise cover-rise-1">
            <Monogram
              letters={invitation.baby.monogram}
              className="mx-auto size-14 text-xl"
            />
          </div>

          <div className="cover-rise cover-rise-1">
            <Eyebrow className="mt-7">Invitation not found</Eyebrow>
          </div>

          <h1 className="cover-rise cover-rise-2 mt-5 font-display text-[clamp(2.7rem,7vw,4rem)] leading-[1.02] tracking-[-0.02em] text-ink text-balance">
            This link has <span className="text-gradient italic">wandered off</span>{" "}
            the path.
          </h1>

          <p className="cover-rise cover-rise-2 mx-auto mt-7 max-w-lg text-[0.92rem] leading-7 text-muted">
            The personalized invitation you are looking for may be incomplete,
            or the link may have changed. The general invitation is still here
            for you.
          </p>

          <div className="cover-rise cover-rise-2">
            <OrnamentDivider className="my-8" />
          </div>

          <div className="cover-rise cover-rise-3">
            <Link href="/invitation/" className="btn btn-primary btn-lg group">
              <ArrowLeft
                aria-hidden="true"
                className="relative size-4 transition-transform duration-300 group-hover:-translate-x-1"
                strokeWidth={1.8}
              />
              <span className="relative">Open the general invitation</span>
            </Link>
          </div>

          <p className="cover-rise cover-rise-3 mt-7 text-[0.58rem] font-medium uppercase tracking-[0.3em] text-muted">
            If you believe this is a mistake, please reach out to the family.
          </p>
        </div>
      </Container>
    </main>
  );
}
