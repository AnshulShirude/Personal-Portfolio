import { getPosts } from "@/app/utils/utils";
import { Column, Text, Grid } from "@/once-ui/components";
import { ProjectCard } from "@/components";

interface ProjectsProps {
  range?: [number, number?];
  showHeader?: boolean;
  excludeWorkExperience?: boolean;
}

export function Projects({
  range,
  showHeader = true,
  excludeWorkExperience = false,
}: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "work", "projects"]);

  // Filter out work experience projects if requested
  if (excludeWorkExperience) {
    allProjects = allProjects.filter(
      (project) => project.metadata.tag !== "Work Experience"
    );
  }

  const getDateValue = (dateStr: string) => {
    // Always keep ongoing ("present") items at the top, tie-breaking by start date
    if (dateStr.includes("present")) {
      const presentBase = Number.MAX_SAFE_INTEGER / 2;
      if (dateStr.includes("-present")) {
        const startDate = dateStr.replace("-present", "");
        if (startDate.includes("-")) {
          const [year, month] = startDate.split("-");
          return presentBase + new Date(`${year}-${month}-01`).getTime();
        }
      }
      return presentBase + Date.now();
    }

    if (dateStr.includes("/")) {
      const [startDate, endDate] = dateStr.split("/");

      if (endDate.includes("-")) {
        const [endYear, endMonth] = endDate.split("-");
        return new Date(`${endYear}-${endMonth}-01`).getTime();
      }

      const [startYear, startMonth] = startDate.split("-");
      return new Date(`${startYear}-${endDate}-01`).getTime();
    }

    return new Date(dateStr).getTime();
  };

  const sortedProjects = allProjects.sort((a, b) => {
    return (
      getDateValue(b.metadata.publishedAt) -
      getDateValue(a.metadata.publishedAt)
    );
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {showHeader && <Text variant="display-strong-m">Projects</Text>}
      <Grid columns="2" mobileColumns="1" fillWidth gap="12">
        {displayedProjects.map((post, index) => (
          <ProjectCard
            priority={index < 2}
            key={post.slug}
            href={`projects/${post.slug}`}
            images={post.metadata.images}
            title={post.metadata.title}
            description={post.metadata.summary}
            // previewPoints={post.metadata.preview || []}
            // links={post.metadata.links || []}
            content={post.content}
            tag={post.metadata.tag}
            tech={post.metadata.tech}
            publishedAt={post.metadata.publishedAt}
          />
        ))}
      </Grid>
    </Column>
  );
}
