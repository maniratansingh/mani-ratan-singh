"use client";

import * as React from "react";
import {
  Card,
  CardTitle,
  Heading,
  IconTile,
  Stack,
  Text,
} from "@adit_firdaus/may-ui";
import {
  IoArrowForward,
  IoCodeSlashOutline,
  IoColorPaletteOutline,
  IoHardwareChipOutline,
  IoHeartOutline,
  IoSparklesOutline,
} from "react-icons/io5";
import { projects, type ProjectItem } from "@/config/projects";
import { ProjectModal } from "@/components/work/ProjectModal";
import { Reveal } from "@/components/motion/Reveal";
import { tapFeedback } from "@/lib/haptics";

const CATEGORY_ICON: Record<ProjectItem["category"], React.ReactNode> = {
  "Web & Design": <IoColorPaletteOutline aria-hidden />,
  "Embedded Systems": <IoHardwareChipOutline aria-hidden />,
  "Community & Health": <IoHeartOutline aria-hidden />,
  "Open Source": <IoCodeSlashOutline aria-hidden />,
  "Applied AI": <IoSparklesOutline aria-hidden />,
};

export function WorkShowcase() {
  const [selected, setSelected] = React.useState<ProjectItem | null>(null);

  const selectProject = React.useCallback((project: ProjectItem | null) => {
    setSelected(project);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (project) url.searchParams.set("project", project.id);
      else url.searchParams.delete("project");
      window.history.replaceState(null, "", url.toString());
    }
  }, []);

  React.useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("project");
    if (!id) return;
    const match = projects.find((project) => project.id === id);
    if (match) setSelected(match);
  }, []);

  return (
    <section className="mrps-page">
      <div className="mrps-container">
        <div className="mrps-page-head">
          <div className="mrps-page-head__title">
            <Heading level={1} className="mrps-page-title">
              My work
            </Heading>
            <Text variant="body" tone="secondary" className="mrps-lead">
              Things I have made for fun and for people — {projects.length} projects from my GitHub. Tap one to read more.
            </Text>
          </div>
        </div>

        <div className="mrps-card-grid">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={(index % 3) * 70}
              className="mrps-reveal-cell"
            >
              <Card
                variant="elevated"
                padding="md"
                interactive
                onClick={() => {
                  tapFeedback(6);
                  selectProject(project);
                }}
                className="mrps-project-card"
              >
              <Stack direction="row" align="center" justify="between">
                <IconTile size="md">{CATEGORY_ICON[project.category]}</IconTile>
                <Text variant="footnote" tone="tertiary">
                  {project.year}
                </Text>
              </Stack>

              <Stack gap={1}>
                <CardTitle as="h3">{project.title}</CardTitle>
                <Text variant="subheadline" tone="secondary">
                  {project.subtitle}
                </Text>
              </Stack>

                <div className="mrps-project-card__foot">
                  <Text variant="footnote" tone="tertiary">
                    {project.category}
                  </Text>
                  <span className="mrps-more-link">
                    Read more
                    <IoArrowForward aria-hidden />
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <ProjectModal project={selected} onClose={() => selectProject(null)} />
      </div>
    </section>
  );
}
