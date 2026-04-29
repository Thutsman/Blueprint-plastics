import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  company,
  hero,
  trustStats,
  productCategories,
  whyChooseUs,
  bottomCta,
  sectionTitles,
} from "@/data/products";
import { getLucideIcon } from "@/lib/icons";
import { ProductCard } from "@/components/shared/ProductCard";
import { SectionHeader } from "@/components/shared/SectionHeader.jsx";
import { CTABanner } from "@/components/shared/CTABanner.jsx";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/** @returns {JSX.Element} */
export function Home() {
  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="home-hero-heading"
        className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-blueprint-navy to-[#0D1B35]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
        >
          <svg
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <motion.path
                  d="M40 0H0v40"
                  fill="none"
                  stroke="#00B4D8"
                  initial={{ strokeOpacity: 0.2 }}
                  animate={{ strokeOpacity: 0.4 }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-16 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8 lg:py-24">
          <motion.div
            className="max-w-xl space-y-6 text-white"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-blueprint-cyan"
            >
              {company.tagline}
            </motion.p>
            <motion.h1
              id="home-hero-heading"
              variants={fadeUp}
              className="text-4xl font-bold tracking-tight sm:text-5xl"
            >
              {hero.headline}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              {hero.subheadline}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
              <Button asChild variant="cyan" size="lg">
                <Link to="/products">{hero.ctaPrimary}</Link>
              </Button>
              <Button asChild variant="whiteOutline" size="lg">
                <Link to="/contact">{hero.ctaSecondary}</Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="relative mx-auto aspect-[4/3] w-full max-w-xl lg:mx-0"
          >
            <img
              src="/assets/hero-business-highlight.png"
              alt="Abstract representation of plastic manufacturing and packaging"
              className="h-full w-full rounded-lg object-cover shadow-lg"
              loading="eager"
            />
          </motion.div>
        </div>
      </section>

      {/* Trust bar */}
      <section
        aria-label="Blueprint at a glance"
        className="border-b border-blueprint-border bg-white py-12"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:px-8">
          {trustStats.map((stat, index) => (
            <motion.article
              key={`${stat.primary}-${stat.secondary}-${stat.caption}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`flex flex-col items-center gap-2 text-center lg:border-l lg:border-blueprint-border lg:pl-10 ${
                index === 0 ? "lg:border-l-0 lg:pl-0" : ""
              }`}
            >
              <div className="text-3xl font-bold tracking-tight text-blueprint-navy sm:text-4xl">
                <span>{stat.primary}</span>
                {stat.secondary ? (
                  <span className="font-semibold"> {stat.secondary}</span>
                ) : null}
              </div>
              <p className="max-w-xs text-sm leading-snug text-blueprint-muted">
                {stat.caption}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section
        aria-labelledby="product-range-heading"
        className="bg-blueprint-bg py-20"
      >
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeader
            headingId="product-range-heading"
            title={sectionTitles.productRange}
            align="center"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((category) => (
              <ProductCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section
        aria-labelledby="why-heading"
        className="border-y border-blueprint-border bg-white py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <SectionHeader
            headingId="why-heading"
            title={whyChooseUs.title}
            align="left"
          />
          <ul className="space-y-5">
            {whyChooseUs.features.map((feature) => {
              const Icon = getLucideIcon(feature.icon);
              return (
                <li key={feature.text} className="flex gap-4">
                  <Icon
                    className="mt-0.5 h-6 w-6 shrink-0 text-blueprint-cyan"
                    aria-hidden
                  />
                  <p className="text-sm leading-relaxed text-blueprint-slate sm:text-base">
                    {feature.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTABanner
        headline={bottomCta.headline}
        subtext={bottomCta.subtext}
        href="/contact"
        buttonLabel={bottomCta.button}
      />
    </>
  );
}
