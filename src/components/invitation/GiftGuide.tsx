"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Baby,
  BookOpen,
  Droplets,
  Gift,
  QrCode,
  Shirt,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { InvitationConfig } from "@/types/invitation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAmbience } from "@/components/ui/Ambience";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface GiftCategory {
  title: string;
  description: string;
  items: readonly string[];
  /** Pre-sized photograph in `public/images/gift-guide/`. */
  image: string;
  imageAlt: string;
  icon: LucideIcon;
}

const giftCategories: readonly GiftCategory[] = [
  {
    title: "Baby Essentials",
    description: "Practical items for the baby's first days and weeks.",
    items: [
      "Diapers (Huggies or Hey Tiger, size XL to XXL)",
      "Baby wipes (unscented)",
      "Baby dry wipes (unscented)",
      "Feeding essentials (baby bottles 3 months+, burp cloths, baby bottle soap)",
      "Laundry essentials (baby-safe detergent, baby fabric wash, dryer balls)",
    ],
    image: "/images/gift-guide/baby-essentials.jpg",
    imageAlt: "Everyday baby essentials such as diapers, wipes and feeding items",
    icon: Baby,
  },
  {
    title: "Baby Clothing",
    description: "Comfortable clothing for the baby now and in the future.",
    items: [
      "Onesies 12-18 months (cotton, easy-dress style)",
      "Socks (to keep baby warm)",
      "Soft baby pants and shorts",
      "Clothing 12-18 months for future growth",
    ],
    image: "/images/gift-guide/baby-clothing.jpg",
    imageAlt: "Soft cotton baby clothing folded and ready to wear",
    icon: Shirt,
  },
  {
    title: "Baby Care",
    description: "Items for the baby's daily care and comfort.",
    items: [
      "Soft baby towels",
      "Blankets",
      "Baby bath essentials (Moosegear hair and body wash)",
    ],
    image: "/images/gift-guide/baby-care.jpg",
    imageAlt: "Baby towels, blankets and gentle bath products",
    icon: Droplets,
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
    icon: BookOpen,
  },
  {
    title: "Other Thoughtful Gifts",
    description:
      "Practical items that support the baby's growth and everyday needs.",
    items: [
      "Baby carrier or wrap",
      "Travel system (car seat)",
      "Educational toys for later stages",
      "High chair or booster seat",
    ],
    image: "/images/gift-guide/other-thoughtful-gifts.jpg",
    imageAlt: "A baby car seat, diaper bag and travel essentials",
    icon: Gift,
  },
];

interface GiftGuideProps {
  invitation: InvitationConfig;
}

export function GiftGuide({ invitation }: GiftGuideProps) {
  const { baby } = invitation;

  return (
    <section
      id="gift-guide-section"
      aria-labelledby="gift-guide-title"
      className="relative scroll-mt-8 overflow-hidden bg-[linear-gradient(180deg,var(--color-ivory)_0%,#ffffff_46%,var(--color-ivory-deep)_100%)] py-24 sm:py-28 lg:py-32"
    >
      <SectionAmbience variant="blue" />

      <Container className="relative">
        <SectionHeading
          id="gift-guide-title"
          monogram={baby.monogram}
          eyebrow="With grateful hearts"
          title="A Little Gift Guide"
          description="Your presence at our little one's christening is already the greatest gift to our family."
        />

        <Reveal delay={0.08} className="mx-auto mt-8 max-w-2xl text-center">
          <div className="glass-card rounded-[1.75rem] px-6 py-6 sm:px-9 sm:py-7">
            <p className="text-[0.9rem] leading-7 text-muted">
              Please know that bringing a gift is absolutely not required. We
              created this little guide only as a helpful reference for anyone
              who wishes to give something, so that the items{" "}
              {baby.firstName} receives can be useful and enjoyed as he grows.
              Your love, prayers, and presence mean more to us than anything.
            </p>
            <p className="mt-4 text-[0.62rem] font-medium uppercase tracking-[0.26em] text-gold-deep">
              Please don&apos;t feel any pressure to bring a gift — we are simply
              grateful to celebrate this beautiful milestone with you.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 text-left sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {giftCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Reveal
                key={category.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <article className="glass-card group flex h-full flex-col overflow-hidden rounded-[2rem] transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative m-2.5 mb-0 aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-ivory-deep">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#072434]/45 via-transparent to-transparent"
                    />
                    <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full border border-white/35 bg-white/20 text-white shadow-soft backdrop-blur-md">
                      <Icon aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.7} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-[1.45rem] leading-[1.2] text-ink text-balance">
                      {category.title}
                    </h3>

                    <p className="mt-2 text-[0.86rem] leading-6 text-muted">
                      {category.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-sage/15 pt-5 text-[0.86rem] leading-6 text-ink/80">
                      {category.items.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-br from-sage to-gold shadow-[0_0_8px_rgba(62,198,201,0.55)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={0.08} className="h-full">
            <article className="glass-card relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 wash-luminous opacity-70"
              />
              <div className="relative flex flex-1 flex-col">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/25 bg-paper/80 px-3.5 py-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.26em] text-gold-deep shadow-soft backdrop-blur-md">
                  <QrCode aria-hidden="true" className="size-3.5" />
                  Monetary Gift
                </span>

                <h3 className="mt-5 font-display text-[1.9rem] leading-[1.12] text-ink text-balance">
                  A Monetary Gift
                </h3>

                <p className="mt-3 text-[0.88rem] leading-7 text-muted">
                  If you would rather give a monetary gift, you can scan this
                  InstaPay QR code with your bank or e-wallet app. On a desktop,
                  tap the code to open it full size.
                </p>

                <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <a
                    href="/images/Monetary.jpeg"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open the monetary gift QR code in a new tab"
                    className="group/qr relative block shrink-0 rounded-[1.5rem] border border-sage/25 bg-white p-2.5 shadow-lift transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.02]"
                  >
                    <Image
                      src="/images/Monetary.jpeg"
                      alt="InstaPay QR code for sending a monetary gift"
                      width={476}
                      height={500}
                      className="block size-36 rounded-[1.1rem] object-contain sm:size-40"
                    />
                    <span className="absolute inset-x-3 bottom-3 rounded-full bg-ink/75 py-1.5 text-center text-[0.48rem] font-medium uppercase tracking-[0.22em] text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/qr:opacity-100">
                      Tap to enlarge
                    </span>
                  </a>

                  <div className="flex-1">
                    <p className="inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-sage-deep">
                      <Sparkles aria-hidden="true" className="size-3.5 text-gold" />
                      Scan to give
                    </p>
                    <p className="mt-2 text-[0.8rem] leading-6 text-muted">
                      Entirely optional — your presence is already a gift.
                    </p>
                  </div>
                </div>

                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="mt-auto flex justify-end pt-6 text-gold/40"
                >
                  <Sparkles className="size-5" strokeWidth={1.4} />
                </motion.div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 text-center text-[0.62rem] font-medium uppercase tracking-[0.3em] text-muted">
            Your presence is already a precious gift.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
