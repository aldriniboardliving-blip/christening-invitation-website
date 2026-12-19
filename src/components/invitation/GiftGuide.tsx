"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { InvitationConfig } from "@/types/invitation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LeafMark, OrnamentDivider } from "@/components/ui/Ornament";

interface GiftCategory {
  title: string;
  description: string;
  items: readonly string[];
  /** Pre-sized photograph in `public/images/gift-guide/`. */
  image: string;
  imageAlt: string;
}

const giftCategories: readonly GiftCategory[] = [
  {
    title: "Baby Essentials",
    description: "Practical items for the baby's first days and weeks.",
    items: [
      "Diapers (various sizes)",
      "Baby wipes (unscented)",
      "Baby toilet set (brush, comb, nail clippers)",
      "Feeding essentials (bottles, burp cloths)",
    ],
    image: "/images/gift-guide/baby-essentials.jpg",
    imageAlt: "Everyday baby essentials such as diapers, wipes and feeding items",
  },
  {
    title: "Baby Clothing",
    description: "Comfortable clothing for the baby now and in the future.",
    items: [
      "Onesies (cotton, easy-dress style)",
      "Socks and mittens (to keep baby warm)",
      "Soft baby pants or leggings",
      "Clothing in larger sizes for future use",
    ],
    image: "/images/gift-guide/baby-clothing.jpg",
    imageAlt: "Soft cotton baby clothing folded and ready to wear",
  },
  {
    title: "Baby Care",
    description: "Items for the baby's daily care and comfort.",
    items: [
      "Soft baby towels",
      "Blankets (receiving blankets, swaddle blankets)",
      "Baby bath essentials",
      "Gentle baby-care products (fragrance-free)",
    ],
    image: "/images/gift-guide/baby-care.jpg",
    imageAlt: "Baby towels, blankets and gentle bath products",
  },
  {
    title: "Books and Keepsakes",
    description:
      "Meaningful items to cherish and remember this special milestone.",
    items: [
      "Baby storybooks",
      "Personalized keepsakes",
      "Memory books for first years",
      "Christening mementos and frames",
    ],
    image: "/images/gift-guide/books-and-keepsakes.jpg",
    imageAlt: "Storybooks, journals and keepsake boxes",
  },
  {
    title: "Other Thoughtful Gifts",
    description:
      "Practical items that support the baby's growth and everyday needs.",
    items: [
      "Baby carrier or wrap",
      "Sterilizer or bottle warmer",
      "Travel system (car seat + stroller)",
      "Educational toys for later stages",
    ],
    image: "/images/gift-guide/other-thoughtful-gifts.jpg",
    imageAlt: "A baby car seat, diaper bag and travel essentials",
  },
];

const silk = [0.22, 1, 0.36, 1] as const;

interface GiftGuideProps {
  invitation: InvitationConfig;
}

export function GiftGuide({ invitation }: GiftGuideProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const { baby } = invitation;

  return (
    <section
      id="gift-guide-section"
      aria-labelledby="gift-guide-title"
      className="relative bg-[color:var(--color-ivory)] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="wash-gold absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-[34rem] w-[28rem] -translate-x-1/2 rounded-t-[15rem] border border-gold/15 sm:h-[40rem] sm:w-[34rem]" />
        <div className="absolute left-1/2 top-1/2 h-[31rem] w-[25rem] -translate-x-1/2 -translate-y-1/2 rounded-t-[14rem] border border-gold/10 sm:h-[37rem] sm:w-[31rem]" />
        <div className="absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
        <LeafMark className="absolute -left-10 bottom-0 h-64 w-40 rotate-[22deg] text-gold/30 sm:left-4 sm:h-72 sm:w-44" />
        <LeafMark
          mirrored
          className="absolute -right-10 top-0 h-64 w-40 -rotate-12 text-gold/25 sm:right-4 sm:h-72 sm:w-44"
        />
      </div>

      <Container className="relative">
        <motion.div
          className="mx-auto max-w-5xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.9, ease: silk }}
        >
          <Eyebrow className="mb-2">A Little Gift Guide</Eyebrow>

          <h2
            id="gift-guide-title"
            className="mt-4 font-display text-[2.8rem] leading-[1.1] text-ink text-balance sm:text-4xl"
          >
            A Little Gift Guide
          </h2>

          <OrnamentDivider className="my-8" />

          {/* Optional gift note */}
          <div className="mx-auto mb-10 max-w-2xl">
            <p className="text-[0.85rem] leading-relaxed text-ink/75">
              Your presence at {baby.firstName}&apos;s christening is already the
              greatest gift to our family. Please know that bringing a gift is
              absolutely not required. We created this little gift guide only as
              a helpful reference for anyone who wishes to give something, so
              that the items our little one receives can be useful and enjoyed
              as he grows. Your love, prayers, and presence mean more to us than
              anything.
            </p>
            <p className="mt-3 text-[0.65rem] uppercase tracking-[0.25em] text-muted">
              Please don&apos;t feel any pressure to bring a gift. We are simply
              grateful to celebrate this beautiful milestone with you.
            </p>
          </div>

          {/* Gift categories */}
          <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {giftCategories.map((category) => (
              <article
                key={category.title}
                className="group overflow-hidden rounded-2xl border border-gold/20 bg-paper/80 p-5 shadow-soft transition-[border-color,background-color] duration-300 hover:border-gold/45 hover:bg-gold-soft/35"
              >
                <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-ivory-deep">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <h3 className="mb-2 font-display text-[1.25rem] leading-[1.3] text-ink text-balance">
                  {category.title}
                </h3>

                <p className="mb-3 text-[0.72rem] leading-relaxed text-muted">
                  {category.description}
                </p>

                <ul className="space-y-1 text-[0.72rem] leading-relaxed text-ink/75">
                  {category.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="text-gold">
                        &bull;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Monetary gift */}
          <article className="mt-6 rounded-2xl border border-gold/25 bg-paper/80 p-6 shadow-soft sm:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-9">
              <a
                href="/images/Monetary.jpeg"
                target="_blank"
                rel="noreferrer"
                aria-label="Open the monetary gift QR code in a new tab"
                className="shrink-0 rounded-2xl border border-gold/30 bg-white p-3 shadow-soft transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
              >
                <Image
                  src="/images/Monetary.jpeg"
                  alt="InstaPay QR code for sending a monetary gift"
                  width={476}
                  height={500}
                  className="block size-40 object-contain sm:size-48"
                />
              </a>

              <div className="text-center sm:text-left">
                <h3 className="font-display text-[1.45rem] leading-tight text-ink">
                  A Monetary Gift
                </h3>

                <p className="mt-3 text-[0.78rem] leading-relaxed text-ink/75">
                  If you would rather give a monetary gift, you can scan this
                  InstaPay QR code with your bank or e-wallet app. On a desktop,
                  tap the code to open it full size.
                </p>

                <p className="mt-3 text-[0.62rem] uppercase tracking-[0.22em] text-muted">
                  Entirely optional — your presence is already a gift.
                </p>
              </div>
            </div>
          </article>

          <p className="mt-10 text-center text-[0.6rem] uppercase tracking-[0.3em] text-muted">
            Your presence is already a precious gift.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
