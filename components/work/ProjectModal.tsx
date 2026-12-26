"use client";

import * as React from "react";
import {
  Button,
  IconTile,
  List,
  ListRow,
  Sheet,
  Tag,
  Text,
} from "@adit_firdaus/may-ui";
import { IoCheckmark, IoCloseOutline, IoLogoGithub, IoOpenOutline } from "react-icons/io5";
import type { ProjectItem } from "@/config/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/** Adaptive May UI Sheet: rises from the bottom on phones, centred dialog on desktop. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  React.useEffect(() => {
    if (!project) return;
    window.dispatchEvent(
      new CustomEvent("mrps:bot", {
        detail: { id: "project", sticky: true, message: "Nice project!" },
      }),
    );
    return () => {
      window.dispatchEvent(new CustomEvent("mrps:bot", { detail: { id: "project", clear: true } }));
    };
  }, [project]);

  return (
    <Sheet
      open={project !== null}
      onClose={onClose}
      size="lg"
      title={project?.title}
      description={project?.subtitle}
      footer={
        project ? (
          <div className="mrps-sheet-actions">
            {project.link ? (
              <Button asChild leadingIcon={<IoOpenOutline aria-hidden />}>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  Open project
                </a>
              </Button>
            ) : null}
            {project.github ? (
              <Button asChild variant="gray" leadingIcon={<IoLogoGithub aria-hidden />}>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  View code
                </a>
              </Button>
            ) : null}
            <Button variant="gray" leadingIcon={<IoCloseOutline aria-hidden />} onClick={onClose}>
              Close
            </Button>
          </div>
        ) : undefined
      }
    >
      {project ? (
        <div className="mrps-stack-fluid">
          <Text variant="body" tone="secondary">
            {project.description}
          </Text>

          <List header="Good things about this project">
            {project.highlights.map((highlight) => (
              <ListRow
                key={highlight}
                leading={
                  <IconTile size="sm">
                    <IoCheckmark aria-hidden />
                  </IconTile>
                }
                title={highlight}
                chevron={false}
              />
            ))}
          </List>

          <div className="mrps-stack-fluid">
            <Text variant="footnote" tone="secondary" weight="semibold">
              Made using
            </Text>
            <div className="mrps-wrap-row">
              {project.technologies.map((tech) => (
                <Tag key={tech} size="sm" tone="neutral">
                  {tech}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </Sheet>
  );
}
