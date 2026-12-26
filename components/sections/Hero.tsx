import NextLink from "next/link";
import { Button, Card, Heading, IconTile, Text } from "@adit_firdaus/may-ui";
import { IoArrowForward, IoCameraOutline, IoMailOutline } from "react-icons/io5";
import { siteContent } from "@/config/content";
import { featuredPhotos, gallerySrcSet } from "@/config/gallery";
import { LiveLock } from "@/components/home/LiveLock";
import { LiquidFrame } from "@/components/motion/LiquidFrame";
import { ScrollHint } from "@/components/home/ScrollHint";

export function Hero() {
  const { hero } = siteContent;
  const plate = featuredPhotos[0];

  return (
    <section className="mrps-hero" data-bot="hero">
      <div className="mrps-container mrps-hero__copy">
        <Heading level={1} className="mrps-display mrps-rise mrps-rise--1">
          Mani Ratan Singh
        </Heading>

        <Text variant="title-3" tone="secondary" className="mrps-hero__bio mrps-rise mrps-rise--2">
          <span className="mrps-hero__bio-full">{hero.supportingText}</span>
          <span className="mrps-hero__bio-short">{hero.supportingTextShort}</span>
        </Text>

        <NextLink href="/about" className="mrps-hero__more mrps-rise mrps-rise--2">
          More about me
          <IoArrowForward aria-hidden />
        </NextLink>

        <div className="mrps-hero__actions mrps-rise mrps-rise--3">
          <Button asChild size="lg" pill trailingIcon={<IoArrowForward aria-hidden />}>
            <NextLink href="/work">See my work</NextLink>
          </Button>
          <Button
            asChild
            size="lg"
            pill
            variant="gray"
            leadingIcon={<IoMailOutline aria-hidden />}
          >
            <NextLink href="/connect">Contact me</NextLink>
          </Button>
        </div>

        <ScrollHint />
      </div>

      <div className="mrps-container mrps-container--wide mrps-hero__visual mrps-rise mrps-rise--4">
        <LiquidFrame>
          <Card padding="none" className="mrps-hero__plate">
            <div className="mrps-hero__plate-stage">
              <NextLink
                href="/gallery"
                className="mrps-hero__plate-media"
                aria-label={`Open photos — ${plate.title}`}
              >
                <img
                  src={plate.src}
                  srcSet={gallerySrcSet(plate.src)}
                  sizes="(max-width: 900px) 100vw, 1100px"
                  width={plate.width}
                  height={plate.height}
                  alt={plate.alt}
                  decoding="async"
                />
              </NextLink>
              <LiveLock />
            </div>

            <div className="mrps-hero__plate-bar">
              <div className="mrps-wrap-row">
                <IconTile size="sm">
                  <IoCameraOutline aria-hidden />
                </IconTile>
                <div className="mrps-stack-fluid" style={{ gap: 0 }}>
                  <Text variant="footnote" weight="semibold">
                    {plate.title}
                  </Text>
                  <Text variant="caption-1" tone="secondary">
                    {plate.location} · {plate.year}
                  </Text>
                </div>
              </div>

              <Button
                asChild
                variant="plain"
                size="sm"
                pill
                trailingIcon={<IoArrowForward aria-hidden />}
              >
                <NextLink href="/gallery">See all photos</NextLink>
              </Button>
            </div>
          </Card>
        </LiquidFrame>
      </div>
    </section>
  );
}
