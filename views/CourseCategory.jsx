import JsonLd, { webPageLd } from "@/components/common/JsonLd";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Faq from "@/components/common/Faq";
import { Page, Hero, TextLink, Section, Cards } from "@/components/common/Landing";
import { categories } from "@/data/categories";
import { getProgram } from "@/data/programs";

export default function CourseCategory({ id }) {
  const category = categories[id];
  const courses = category.courses.map(getProgram).filter(Boolean);
  const other = Object.values(categories).filter((c) => c !== category);

  return (
    <Page>
      <JsonLd data={webPageLd("CollectionPage", category.path, category.h1)} />
      <div>
        <Breadcrumbs items={[["Courses", "/courses"], [category.name, category.path]]} />
        <Hero title={category.h1} intro={category.intro} />
      </div>
      <Section id="courses" title={`${category.name} programs`}>
        {courses.length ? (
          <Cards
            items={courses.map((c) => ({
              title: c.title,
              href: `/courses/${c.slug}`,
              meta: [c.overview?.duration, c.comingSoon && "Coming soon"].filter(Boolean).join(" · "),
              text: c.summary,
            }))}
          />
        ) : (
          <p>No courses are open in this category yet. <TextLink href="/courses">See all courses</TextLink>.</p>
        )}
      </Section>
      <Faq items={category.faqs} />
      <p className="text-neutral-700">
        Also see {other.map((c) => <TextLink key={c.path} href={c.path}>{c.name} courses</TextLink>)},{" "}
        <TextLink href="/courses">the full catalog</TextLink> and{" "}
        <TextLink href="/solutions/business-ai-programs">training for your whole team</TextLink>.
      </p>
    </Page>
  );
}
