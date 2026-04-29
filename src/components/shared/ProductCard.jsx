import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { getLucideIcon } from "@/lib/icons";
import { uiStrings } from "@/data/products";

/**
 * Category card for grids (home + products overview).
 * @param {{ category: import('@/data/products.js').ProductCategory, size?: 'default' | 'large' }} props
 * @returns {JSX.Element}
 */
export function ProductCard({ category, size = "default" }) {
  const Icon = getLucideIcon(category.iconName);
  const titleClass =
    size === "large" ? "text-xl font-bold text-blueprint-navy" : "text-lg font-bold text-blueprint-navy";

  const imageSrc = category.imageSrc;
  const imageAlt = category.imageAlt || category.name;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      <Card className="group h-full border-blueprint-border transition-shadow duration-200 hover:border-blueprint-cyan hover:shadow-lg">
        <CardContent className="flex h-full flex-col gap-4 p-6">
          {imageSrc ? (
            <div className="relative overflow-hidden rounded-md border border-blueprint-border bg-blueprint-bg/60">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-full w-full object-cover opacity-90"
                loading="lazy"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blueprint-navy/80 via-blueprint-navy/20 to-transparent"
              />
              <div className="absolute left-4 top-4">
                <Icon
                  className="h-10 w-10 text-blueprint-cyan drop-shadow-sm"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </div>
            </div>
          ) : (
            <Icon
              className="h-12 w-12 text-blueprint-cyan"
              strokeWidth={1.5}
              aria-hidden
            />
          )}
          <div className="space-y-2">
            <h3 className={titleClass}>{category.name}</h3>
            <p className="text-sm leading-relaxed text-blueprint-muted">
              {size === "large" ? category.fullDescription : category.shortDescription}
            </p>
          </div>
          <Link
            className="mt-auto inline-flex items-center text-sm font-semibold text-blueprint-cyan underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
            to={category.path}
          >
            {uiStrings.viewProducts}
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}

ProductCard.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.string.isRequired,
    path: PropTypes.string.isRequired,
    iconName: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    shortDescription: PropTypes.string.isRequired,
    fullDescription: PropTypes.string.isRequired,
    imageSrc: PropTypes.string,
    imageAlt: PropTypes.string,
  }).isRequired,
  size: PropTypes.oneOf(["default", "large"]),
};
