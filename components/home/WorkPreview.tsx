"use client";

import NextLink from "next/link";
import { Button, Heading, IconTile, List, ListRow, Text } from "@adit_firdaus/may-ui";
import {
  IoArrowForward,
  IoCodeSlashOutline,
  IoColorPaletteOutline,
  IoHardwareChipOutline,
  IoHeartOutline,
  IoSparklesOutline,
} from "react-icons/io5";
import { projects, type ProjectItem } from "@/config/projects";
import { Reveal } from "@/components/motion/Reveal";
import { tapFeedback } from "@/lib/haptics";

const CATEGORY_ICON: Record<ProjectItem["category"], React.ReactNode> = {
  "Web & Design": <IoColorPaletteOutline aria-hidden />,
  "Embedded Systems": <IoHardwareChipOutline aria-hidden />,
  "Community & Health": <IoHeartOutline aria-hidden />,
  "Open Source": <IoCodeSlashOutline aria-hidden />,
  "Applied AI": <IoSparklesOutline aria-hidden />,
};

/** Home stays short: four featured projects as one simple list. */
export function WorkPreview() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section className="mrps-section" data-bot="work">
      <div className="mrps-container">
        <div className="mrps-section-head mrps-section-head--split">
          <div>
            <Heading level={2} className="mrps-section-title">
              My work
            </Heading>
            <Text
              variant="body"
              tone="secondary"
              className="mrps-lead"
              style={{ marginTop: "var(--may-space-2)" }}
            >
              Four recent projects from my GitHub. Tap one to read more.
            </Text>
          </div>
          <div className="mrps-section-head__actions">
            <Button
              asChild
              variant="plain"
              pill
              trailingIcon={<IoArrowForward aria-hidden />}
            >
              <NextLink href="/work">See all work</NextLink>
            </Button>
          </div>
        </div>

        <Reveal>
          <List className="mrps-work-list">
            {featured.map((project) => (
              <ListRow
                key={project.id}
                asChild
                leading={<IconTile size="md">{CATEGORY_ICON[project.category]}</IconTile>}
                title={project.title}
                subtitle={project.subtitle}
              >
                <NextLink href={`/work?project=${project.id}`} onClick={() => tapFeedback(6)} />
              </ListRow>
            ))}
          </List>
        </Reveal>
      </div>
    </section>
  );
}
