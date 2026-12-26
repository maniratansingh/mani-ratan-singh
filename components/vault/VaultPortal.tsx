"use client";

import { Card, EmptyState, Heading, Text } from "@adit_firdaus/may-ui";
import { IoLockOpenOutline } from "react-icons/io5";
import { Reveal } from "@/components/motion/Reveal";

/**
 * The vault opens directly now. The private link list is still encrypted
 * with the owner passcode, so until access is switched on this page shows a
 * calm placeholder instead of a password wall.
 */
export function VaultPortal() {
  return (
    <section className="mrps-page">
      <div className="mrps-container">
        <div className="mrps-page-head">
          <div className="mrps-page-head__title">
            <Heading level={1} className="mrps-page-title">
              Vault
            </Heading>
            <Text variant="body" tone="secondary" className="mrps-lead">
              Private links and services.
            </Text>
          </div>
        </div>

        <Reveal>
          <Card variant="elevated" padding="lg" className="mrps-vault-open">
          <EmptyState
            glyph={<IoLockOpenOutline aria-hidden />}
            title="The vault is open"
            description="Private links will appear here soon. Access control will be added later."
            />
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
