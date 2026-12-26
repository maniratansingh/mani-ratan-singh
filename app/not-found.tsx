"use client";

import NextLink from "next/link";
import { Button, EmptyState } from "@adit_firdaus/may-ui";
import { IoHomeOutline } from "react-icons/io5";

export default function NotFound() {
  return (
    <section className="mrps-page">
      <div className="mrps-container" style={{ paddingBlock: "clamp(3rem, 10vw, 7rem)" }}>
        <EmptyState
          title="Page not found"
          description="The page you are looking for does not exist."
          action={
            <Button asChild pill leadingIcon={<IoHomeOutline aria-hidden />}>
              <NextLink href="/">Go home</NextLink>
            </Button>
          }
        />
      </div>
    </section>
  );
}
