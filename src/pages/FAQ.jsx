import { PageHero } from "@/components/shared/PageHero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems, uiStrings } from "@/data/products";

/** @returns {JSX.Element} */
export function FAQ() {
  const breadcrumbs = [
    { label: uiStrings.breadcrumbHome, href: "/" },
    { label: uiStrings.aboutFaq },
  ];

  return (
    <>
      <PageHero title={uiStrings.faqPageTitle} breadcrumbs={breadcrumbs} />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, index) => (
            <AccordionItem key={item.q} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base text-blueprint-navy">
                {item.q}
              </AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}
