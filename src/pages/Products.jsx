import { PageHero } from "@/components/shared/PageHero";
import { ProductCard } from "@/components/shared/ProductCard";
import {
  productCategories,
  productsPageIntro,
  sectionTitles,
  uiStrings,
} from "@/data/products";

/** @returns {JSX.Element} */
export function Products() {
  const breadcrumbs = [
    { label: uiStrings.breadcrumbHome, href: "/" },
    { label: sectionTitles.productsOverview },
  ];

  return (
    <>
      <PageHero title={sectionTitles.productsOverview} breadcrumbs={breadcrumbs} />
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
        <p className="max-w-3xl text-base text-blueprint-muted">{productsPageIntro}</p>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((category) => (
            <ProductCard key={category.id} category={category} size="large" />
          ))}
        </div>
      </div>
    </>
  );
}
