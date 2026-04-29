import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { Facebook, Linkedin } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  company,
  contactInfo,
  productCategories,
  uiStrings,
} from "@/data/products";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: uiStrings.productsNav, href: "/products" },
  { label: "About", href: "/about" },
  { label: uiStrings.aboutFaq, href: "/faq" },
  { label: uiStrings.contact, href: "/contact" },
];

/**
 * Footer with quick links, categories, and brand.
 * @returns {JSX.Element}
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-blueprint-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div>
              <span className="text-lg font-bold text-white">{company.shortName}</span>
              <span className="ml-1 text-sm font-normal text-blueprint-cyan">
                Plastics &amp; Packaging
              </span>
            </div>
            <p className="max-w-sm text-sm text-slate-300">
              {company.footerBlurb}
            </p>
            <div className="flex items-center gap-3" aria-label={uiStrings.followUs}>
              <a
                href="https://www.linkedin.com/"
                className="rounded-md p-2 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="h-5 w-5" aria-hidden />
              </a>
              <a
                href="https://www.facebook.com/"
                className="rounded-md p-2 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
              >
                <Facebook className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              {uiStrings.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    className="text-slate-200 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
                    to={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              {uiStrings.productCategoriesFooter}
            </h3>
            <ul className="space-y-2 text-sm">
              {productCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    className="text-slate-200 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
                    to={category.path}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              {uiStrings.contact}
            </h3>
            <p className="text-slate-200">{contactInfo.phone}</p>
            <p>
              <a
                className="text-blueprint-cyan underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
                href={`mailto:${contactInfo.email}`}
              >
                {contactInfo.email}
              </a>
            </p>
            <p className="text-slate-300">{contactInfo.addressLine}</p>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">{uiStrings.copyright(year)}</p>
          <span className="inline-flex w-fit rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blueprint-cyan">
            {uiStrings.proudlySouthAfrican}
          </span>
        </div>
      </div>
    </footer>
  );
}

Footer.propTypes = {};
