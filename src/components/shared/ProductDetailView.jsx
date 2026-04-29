import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/shared/PageHero";
import { SpecsTable } from "@/components/shared/SpecsTable";
import { ProductVariantCard } from "@/components/shared/ProductVariantCard";
import { NotFound } from "@/pages/NotFound";
import {
  productCategories,
  productDetails,
  uiStrings,
} from "@/data/products";
import { getLucideIcon } from "@/lib/icons";

/**
 * Unified product detail layout for category routes under `/products/*`.
 * @param {{ slug: string }} props
 * @returns {JSX.Element}
 */
export function ProductDetailView({ slug }) {
  const category = productCategories.find((c) => c.slug === slug);
  const detail = productDetails[slug];

  if (!category || !detail) {
    return <NotFound />;
  }

  const Icon = getLucideIcon(category.iconName);

  const breadcrumbs = [
    { label: uiStrings.breadcrumbHome, href: "/" },
    { label: uiStrings.productsNav, href: "/products" },
    { label: detail.title, href: undefined },
  ];

  const variantsHeadingId = `variants-heading-${slug}`;

  return (
    <>
      <PageHero
        title={detail.title}
        breadcrumbs={breadcrumbs}
        icon={<Icon className="h-14 w-14" />}
      />
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        {detail.specs.length > 0 ? (
          <SpecsTable
            rows={detail.specs}
            title={uiStrings.specificationsTitle}
          />
        ) : null}

        <section aria-labelledby={variantsHeadingId}>
          <h2 id={variantsHeadingId} className="sr-only">
            {uiStrings.productVariantsAria(detail.title)}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {detail.variants.map((variant) => (
              <ProductVariantCard
                key={variant.title}
                title={variant.title}
                description={variant.description}
              />
            ))}
          </div>
        </section>

        {detail.contactCta ? (
          <div className="flex justify-center border-t border-blueprint-border pt-10">
            <Link
              className="text-base font-semibold text-blueprint-cyan underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
              to={detail.contactCta.link}
            >
              {detail.contactCta.text}
            </Link>
          </div>
        ) : null}
      </div>
    </>
  );
}

ProductDetailView.propTypes = {
  slug: PropTypes.string.isRequired,
};
