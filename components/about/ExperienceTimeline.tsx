import { db } from "@/lib/db";
import { experiences as experiencesSchema } from "@/lib/schema";
import HtmlParser from "@/components/HtmlParser";
import ExperienceTimelineClient, {
  type TimelineItem,
} from "@/components/about/ExperienceTimelineClient";

function formatDate(dateStr: string | null) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default async function ExperienceTimeline() {
  let experiences: (typeof experiencesSchema.$inferSelect)[] = [];
  try {
    experiences = await db
      .select()
      .from(experiencesSchema)
      .orderBy(experiencesSchema.displayOrder);
  } catch {
    return null;
  }

  if (!experiences || experiences.length === 0) {
    return null;
  }

  const items: TimelineItem[] = experiences.map((exp) => {
    const startDateStr = formatDate(exp.startDate);
    const endDateStr = exp.isCurrent ? "Present" : formatDate(exp.endDate);
    return {
      id: exp.id,
      companyName: exp.companyName,
      position: exp.position,
      logoUrl: exp.logoUrl,
      dateRange: `${startDateStr} — ${endDateStr}`,
      isCurrent: Boolean(exp.isCurrent),
      descriptionNode: exp.description ? (
        <HtmlParser
          html={exp.description}
          className="prose prose-sm prose-gray dark:prose-invert max-w-none text-text-secondary mt-3 [&_p]:leading-relaxed [&_ul]:my-2 [&_li]:my-0.5 [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-accent transition-colors"
        />
      ) : null,
    };
  });

  return <ExperienceTimelineClient items={items} />;
}
