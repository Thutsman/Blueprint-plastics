import PropTypes from "prop-types";

/**
 * Shared section heading.
 * @param {{ title: string, subtitle?: string, align?: 'left' | 'center', headingId?: string }} props
 * @returns {JSX.Element}
 */
export function SectionHeader({ title, subtitle, align = "left", headingId }) {
  const alignment =
    align === "center"
      ? "mx-auto max-w-3xl text-center"
      : "max-w-3xl";

  return (
    <div className={`space-y-3 ${alignment}`}>
      <h2
        id={headingId}
        className="text-3xl font-bold tracking-tight text-blueprint-navy sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="text-base text-blueprint-muted sm:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(["left", "center"]),
  headingId: PropTypes.string,
};
