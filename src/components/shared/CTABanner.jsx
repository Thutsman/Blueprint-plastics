import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

/**
 * Full-width CTA ribbon.
 * @param {{ headline: string, subtext: string, href: string, buttonLabel: string }} props
 * @returns {JSX.Element}
 */
export function CTABanner({ headline, subtext, href, buttonLabel }) {
  return (
    <section
      aria-label="Call to action"
      className="bg-blueprint-cyan py-14 text-blueprint-navy"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold sm:text-3xl">{headline}</h2>
          <p className="text-base text-blueprint-navy/90 sm:text-lg">{subtext}</p>
        </div>
        <Button asChild variant="navy" size="lg" className="min-w-[12rem]">
          <Link to={href}>{buttonLabel}</Link>
        </Button>
      </div>
    </section>
  );
}

CTABanner.propTypes = {
  headline: PropTypes.string.isRequired,
  subtext: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  buttonLabel: PropTypes.string.isRequired,
};
