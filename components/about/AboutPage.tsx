"use client";

import NextLink from "next/link";
import {
  Button,
  Card,
  Descriptions,
  DescriptionItem,
  Heading,
  Text,
} from "@adit_firdaus/may-ui";
import { IoArrowForward, IoMailOutline } from "react-icons/io5";
import { siteContent } from "@/config/content";
import { Reveal } from "@/components/motion/Reveal";

export function AboutPage() {
  const { about } = siteContent;

  return (
    <section className="mrps-page">
      <div className="mrps-container">
        <div className="mrps-page-head">
          <div className="mrps-page-head__title">
            <Heading level={1} className="mrps-page-title">
              About me
            </Heading>
            <Text variant="body" tone="secondary" className="mrps-lead">
              A few simple words about me.
            </Text>
          </div>
        </div>

        <div className="mrps-about-grid">
          <Reveal className="mrps-aside-stack">
            <Card padding="sm" className="mrps-portrait-frame">
              <img
                className="mrps-portrait-img"
                src="/author-640.webp"
                alt="Mani Ratan Pratap Singh"
                width={640}
                height={640}
                decoding="async"
              />
            </Card>

            <Descriptions header="Quick facts">
              <DescriptionItem label="Name" value="Mani Ratan Pratap Singh" />
              <DescriptionItem label="Lives in" value="Ayodhya, Uttar Pradesh, India" />
              <DescriptionItem label="Likes" value="Computers, gadgets, photos" />
              <DescriptionItem label="Email" value="email@mrps.in" />
            </Descriptions>
          </Reveal>

          <Reveal className="mrps-about__copy" delay={80}>
            {about.storyParagraphs.map((paragraph, index) => (
              <Text key={index} variant="body" tone="secondary" className="mrps-measure">
                {paragraph}
              </Text>
            ))}

            <div className="mrps-wrap-row">
              <Button asChild pill leadingIcon={<IoMailOutline aria-hidden />}>
                <NextLink href="/connect">Contact me</NextLink>
              </Button>
              <Button
                asChild
                pill
                variant="gray"
                trailingIcon={<IoArrowForward aria-hidden />}
              >
                <NextLink href="/work">See my work</NextLink>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
