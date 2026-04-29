import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/**
 * @typedef {{ label: string, href?: string }} Breadcrumb
 */

/**
 * Hero banner for inner pages.
 * @param {{
 *  title: string,
 *  subtitle?: string,
 *  breadcrumbs?: Breadcrumb[],
 *  icon?: import("react").ReactNode,
 *  className?: string,
 * }} props
 * @returns {JSX.Element}
 */
export function PageHero({ title, subtitle, breadcrumbs, icon, className }) {
  return (
    <header
      className={`border-b border-blueprint-border bg-blueprint-navy ${className ?? ""}`}
    >
      <div className="mx-auto flex min-h-[300px] max-w-7xl flex-col justify-center px-4 py-12 text-white sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-blueprint-cyan/90">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumbs.map((crumb, idx) => (
                <li key={`${crumb.label}-${idx}`} className="flex items-center gap-2">
                  {idx > 0 && (
                    <ChevronRight className="h-3 w-3 text-white/70" aria-hidden />
                  )}
                  {crumb.href ? (
                    <Link
                      className="underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
                      to={crumb.href}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="flex items-start gap-4">
          {icon ? (
            <div className="mt-1 text-blueprint-cyan" aria-hidden>
              {icon}
            </div>
          ) : null}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
            {subtitle ? (
              <p className="max-w-2xl text-sm text-slate-200 sm:text-base">{subtitle}</p>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

PageHero.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  breadcrumbs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string,
    }),
  ),
  icon: PropTypes.node,
  className: PropTypes.string,
};
