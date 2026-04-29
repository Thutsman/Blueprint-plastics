import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

/**
 * Individual product variant card for detail pages.
 * @param {{ title: string, description: string }} props
 * @returns {JSX.Element}
 */
export function ProductVariantCard({ title, description }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full border-blueprint-border">
        <CardContent className="space-y-2 p-6">
          <h3 className="text-lg font-semibold text-blueprint-navy">{title}</h3>
          <p className="text-sm leading-relaxed text-blueprint-muted">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

ProductVariantCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};
