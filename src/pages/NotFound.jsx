import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { Button } from "@/components/ui/button";
import { uiStrings } from "@/data/products";

/**
 * Fallback route for unknown paths.
 * @returns {JSX.Element}
 */
export function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="border-b border-blueprint-border bg-blueprint-bg px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blueprint-cyan">
          404
        </p>
        <h1
          id="not-found-heading"
          className="mt-4 text-4xl font-bold text-blueprint-navy sm:text-5xl"
        >
          {uiStrings.pageNotFound}
        </h1>
        <p className="mt-4 text-base text-blueprint-muted">
          {uiStrings.pageNotFoundBody}
        </p>
        <Button asChild className="mt-8" variant="navy">
          <Link to="/">{uiStrings.backHome}</Link>
        </Button>
      </div>
    </section>
  );
}

NotFound.propTypes = {};
