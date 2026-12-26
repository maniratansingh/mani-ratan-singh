"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "@adit_firdaus/may-ui";
import { CommandPalette, type CommandGroup } from "@adit_firdaus/may-ui/desktop";
import {
  IoCodeSlashOutline,
  IoGridOutline,
  IoHomeOutline,
  IoImagesOutline,
  IoLockClosedOutline,
  IoLogoGithub,
  IoLogoInstagram,
  IoMailOutline,
  IoMoonOutline,
  IoPersonOutline,
  IoSunnyOutline,
  IoTerminalOutline,
} from "react-icons/io5";
import { projects } from "@/config/projects";
import { galleryPhotos } from "@/config/gallery";
import { siteConfig } from "@/config/site";
import { useThemeMode } from "@/components/providers/AppProviders";

interface SiteSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Keyboard-only shortcut surface (⌘K / Ctrl-K). No visible button on the page. */
export function SiteSearch({ open, onOpenChange }: SiteSearchProps) {
  const router = useRouter();
  const { setMode } = useThemeMode();

  const groups = React.useMemo<CommandGroup[]>(() => {
    const go = (href: string) => {
      onOpenChange(false);
      router.push(href);
    };

    const openExternal = (url: string) => {
      onOpenChange(false);
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const copyEmail = () => {
      onOpenChange(false);
      const email = siteConfig.links.email.replace(/^mailto:/, "");
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard
          .writeText(email)
          .then(() => toast.success("Email copied"))
          .catch(() => toast.danger("Could not copy email"));
      } else {
        toast.danger("Clipboard is unavailable");
      }
    };

    const chooseTheme = (mode: "light" | "dark") => {
      setMode(mode);
      onOpenChange(false);
      toast(`Switched to ${mode} mode`);
    };

    return [
      {
        id: "pages",
        heading: "Pages",
        items: [
          { id: "nav-home", label: "Home", hint: "Welcome", icon: <IoHomeOutline aria-hidden />, onSelect: () => go("/") },
          { id: "nav-work", label: "Work", hint: "Projects", icon: <IoGridOutline aria-hidden />, onSelect: () => go("/work") },
          { id: "nav-photos", label: "Photos", hint: "Photography", icon: <IoImagesOutline aria-hidden />, onSelect: () => go("/gallery") },
          { id: "nav-about", label: "About", hint: "A short introduction", icon: <IoPersonOutline aria-hidden />, onSelect: () => go("/about") },
          { id: "nav-contact", label: "Contact", hint: "Email me", icon: <IoMailOutline aria-hidden />, onSelect: () => go("/connect") },
          { id: "nav-vault", label: "Vault", hint: "Private links", icon: <IoLockClosedOutline aria-hidden />, onSelect: () => go("/vault") },
        ],
      },
      {
        id: "projects",
        heading: "Projects",
        items: projects.map((project) => ({
          id: `project-${project.id}`,
          label: project.title,
          hint: `${project.category} · ${project.year}`,
          keywords: project.technologies,
          icon: <IoCodeSlashOutline aria-hidden />,
          onSelect: () => go(`/work?project=${project.id}`),
        })),
      },
      {
        id: "photos",
        heading: "Photos",
        items: galleryPhotos.map((photo) => ({
          id: `photo-${photo.id}`,
          label: photo.title,
          hint: photo.categoryLabel,
          keywords: [photo.categoryLabel, "Photography"],
          icon: <IoImagesOutline aria-hidden />,
          onSelect: () => go(`/gallery?photo=${photo.id}`),
        })),
      },
      {
        id: "actions",
        heading: "Actions",
        items: [
          { id: "theme-light", label: "Switch to Light Mode", icon: <IoSunnyOutline aria-hidden />, onSelect: () => chooseTheme("light") },
          { id: "theme-dark", label: "Switch to Dark Mode", icon: <IoMoonOutline aria-hidden />, onSelect: () => chooseTheme("dark") },
          { id: "copy-email", label: "Copy Email Address", icon: <IoMailOutline aria-hidden />, onSelect: copyEmail },
          { id: "open-mrps", label: "Open mrps.in", hint: "My other website", icon: <IoTerminalOutline aria-hidden />, onSelect: () => openExternal("https://mrps.in") },
          { id: "open-github", label: "Open GitHub", icon: <IoLogoGithub aria-hidden />, onSelect: () => openExternal("https://github.com/maniratansingh") },
          { id: "open-instagram", label: "Open Instagram", icon: <IoLogoInstagram aria-hidden />, onSelect: () => openExternal("https://www.instagram.com/maniratanpratapsingh/") },
        ],
      },
    ];
  }, [onOpenChange, router, setMode]);

  return (
    <CommandPalette
      open={open}
      onOpenChange={onOpenChange}
      groups={groups}
      label="Search"
      placeholder="Search pages, projects and photos…"
    />
  );
}
