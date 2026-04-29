import { PageHero } from "@/components/shared/PageHero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  aboutContent,
  milestones,
  uiStrings,
} from "@/data/products";

/** @returns {JSX.Element} */
export function About() {
  const breadcrumbs = [
    { label: uiStrings.breadcrumbHome, href: "/" },
    { label: uiStrings.aboutPageTitle },
  ];

  return (
    <>
      <PageHero title={uiStrings.aboutPageTitle} breadcrumbs={breadcrumbs} />
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blueprint-navy">
              {aboutContent.storyTitle}
            </h2>
            <p className="text-base leading-relaxed text-blueprint-slate sm:text-lg">
              {aboutContent.story}
            </p>
          </div>
          <Card className="border-blueprint-border">
            <CardHeader>
              <CardTitle className="text-blueprint-navy">{aboutContent.keyFactsTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {aboutContent.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 border-b border-blueprint-border pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-blueprint-muted">
                    {fact.label}
                  </span>
                  <span className="text-sm font-semibold text-blueprint-navy">
                    {fact.value}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <section aria-labelledby="milestones-heading">
          <SectionHeader
            headingId="milestones-heading"
            title={aboutContent.milestonesTitle}
            subtitle={aboutContent.milestonesSubtitle}
            align="center"
          />
          <ol className="relative mx-auto mt-12 max-w-3xl space-y-8 border-l-2 border-blueprint-border pl-8">
            {milestones.map((m) => (
              <li key={m.title} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[11px] top-2 h-3 w-3 rounded-full border-2 border-white bg-blueprint-cyan"
                />
                <p className="text-xs font-bold uppercase tracking-wide text-blueprint-cyan">
                  {m.year}
                </p>
                <h3 className="text-lg font-semibold text-blueprint-navy">{m.title}</h3>
                <p className="mt-2 text-sm text-blueprint-muted">{m.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="values-heading">
          <SectionHeader
            headingId="values-heading"
            title={aboutContent.valuesTitle}
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {aboutContent.values.map((item) => (
              <Card key={item.title} className="border-blueprint-border">
                <CardHeader>
                  <CardTitle className="text-blueprint-navy">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-blueprint-muted">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
