"use client";

import * as React from "react";
import NextLink from "next/link";
import {
  Breadcrumb,
  Button,
  Card,
  Heading,
  IconTile,
  List,
  ListRow,
  Stack,
  Text,
  toast,
} from "@adit_firdaus/may-ui";
import {
  IoCheckmark,
  IoCopyOutline,
  IoDownloadOutline,
  IoLogoGithub,
  IoLogoInstagram,
  IoMailOutline,
  IoTerminalOutline,
} from "react-icons/io5";
import { siteContent } from "@/config/content";
import { Reveal } from "@/components/motion/Reveal";
import { copyText } from "@/lib/clipboard";
import { saveContactCard } from "@/lib/contact-card";
import { tapFeedback } from "@/lib/haptics";

const SOCIALS = [
  {
    name: "GitHub",
    subtitle: "Code and hardware projects",
    href: "https://github.com/maniratansingh",
    external: true,
    icon: <IoLogoGithub aria-hidden />,
  },
  {
    name: "Instagram",
    subtitle: "Photos and everyday notes",
    href: "https://www.instagram.com/maniratanpratapsingh/",
    external: true,
    icon: <IoLogoInstagram aria-hidden />,
  },
  {
    name: "mrps.in",
    subtitle: "My other website",
    href: "https://mrps.in",
    external: true,
    icon: <IoTerminalOutline aria-hidden />,
  },
];

export function ConnectSection({ standalone = false }: { standalone?: boolean }) {
  const { connect } = siteContent;
  const [copied, setCopied] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const copyTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (copyTimeout.current) clearTimeout(copyTimeout.current);
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
    };
  }, []);

  const copyEmail = async () => {
    tapFeedback(8);
    const ok = await copyText(connect.email);
    if (!ok) {
      window.location.href = `mailto:${connect.email}`;
      return;
    }
    setCopied(true);
    toast.success("Email copied");
    window.dispatchEvent(
      new CustomEvent("mrps:bot", { detail: { message: "Email copied!" } }),
    );
    if (copyTimeout.current) clearTimeout(copyTimeout.current);
    copyTimeout.current = setTimeout(() => setCopied(false), 2200);
  };

  const saveContact = () => {
    tapFeedback(12);
    try {
      saveContactCard();
      setSaved(true);
      toast.success("Contact card saved");
      window.dispatchEvent(
        new CustomEvent("mrps:bot", { detail: { message: "Contact saved!" } }),
      );
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
      saveTimeout.current = setTimeout(() => setSaved(false), 2400);
    } catch {
      toast.danger("Could not save the contact card");
    }
  };

  const emailActions = (
    <>
      <Button asChild size="lg" pill leadingIcon={<IoMailOutline aria-hidden />}>
        <a href={`mailto:${connect.email}`}>Email me</a>
      </Button>
      <Button
        size="lg"
        pill
        variant="gray"
        onClick={copyEmail}
        data-copied={copied ? "true" : undefined}
        leadingIcon={copied ? <IoCheckmark aria-hidden /> : <IoCopyOutline aria-hidden />}
      >
        {copied ? "Copied" : "Copy email"}
      </Button>
      <Button
        size="lg"
        pill
        variant="gray"
        onClick={saveContact}
        data-copied={saved ? "true" : undefined}
        leadingIcon={saved ? <IoCheckmark aria-hidden /> : <IoDownloadOutline aria-hidden />}
      >
        {saved ? "Saved" : "Save contact"}
      </Button>
    </>
  );

  if (!standalone) {
    return (
      <section className="mrps-section" data-bot="contact">
        <div className="mrps-container">
          <Reveal>
            <div className="mrps-cta">
            <Heading level={2} className="mrps-cta__title">
              Say hello
            </Heading>
            <Text variant="body" tone="secondary" className="mrps-cta__text">
              You can email me any time. I usually reply within a day.
            </Text>
            <a href={`mailto:${connect.email}`} className="mrps-cta__email">
              {connect.email}
            </a>
              <div className="mrps-cta__actions">{emailActions}</div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="mrps-page">
      <div className="mrps-container">
        <div className="mrps-page-head">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className="mrps-page-head__title">
            <Heading level={1} className="mrps-page-title">
              Contact
            </Heading>
            <Text variant="body" tone="secondary" className="mrps-lead">
              The easiest way to reach me is by email. I usually reply within a day.
            </Text>
          </div>
        </div>

        <Stack gap={6}>
          <Reveal>
            <Card variant="elevated" padding="lg">
            <div className="mrps-connect-card">
              <Stack gap={2}>
                <Text variant="footnote" tone="secondary" weight="semibold">
                  Email
                </Text>
                <Text variant="title-2" className="mrps-email">
                  {connect.email}
                </Text>
              </Stack>
                <div className="mrps-wrap-row">{emailActions}</div>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={80}>
            <List header="Find me online">
            {SOCIALS.map((social) =>
              social.external ? (
                <ListRow
                  key={social.name}
                  asChild
                  leading={<IconTile size="md">{social.icon}</IconTile>}
                  title={social.name}
                  subtitle={social.subtitle}
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer" />
                </ListRow>
              ) : (
                <ListRow
                  key={social.name}
                  asChild
                  leading={<IconTile size="md">{social.icon}</IconTile>}
                  title={social.name}
                  subtitle={social.subtitle}
                >
                  <NextLink href={social.href} />
                </ListRow>
              ),
            )}
            </List>
          </Reveal>
        </Stack>
      </div>
    </section>
  );
}
