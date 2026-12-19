import { Column, Heading, RevealFx, Row, SmartLink, Text } from "@once-ui-system/core";
import Image from "next/image";
import { home, landing } from "@/resources";
import { AppStoreBadge } from "./AppStoreBadge";

export const Hero = () => {
  return (
    <Column fillWidth horizontal="center" paddingTop="80" className="streaktap-hero">
      <div className="streaktap-hero-dots" aria-hidden="true" />

      <Column
        fillWidth
        horizontal="center"
        gap="24"
        style={{ position: "relative", textAlign: "center" }}
      >
        <RevealFx translateY="4" speed="fast" horizontal="center">
          <span className="streaktap-hero-badge">
            <span className="streaktap-hero-badge-dot" aria-hidden="true" />
            <Text onBackground="neutral-weak" className="streaktap-eyebrow">
              {landing.eyebrow}
            </Text>
          </span>
        </RevealFx>

        <RevealFx translateY="8" delay={0.05} horizontal="center">
          <Heading
            as="h1"
            wrap="balance"
            className="streaktap-display"
            onBackground="neutral-strong"
            style={{ maxWidth: "16ch" }}
          >
            {home.headline}
          </Heading>
        </RevealFx>

        <RevealFx translateY="8" delay={0.15} horizontal="center">
          <Text
            onBackground="neutral-weak"
            wrap="balance"
            variant="body-default-xl"
            className="streaktap-body-copy"
            style={{ maxWidth: "34rem" }}
          >
            {home.subline}
          </Text>
        </RevealFx>

        <RevealFx translateY="8" delay={0.25} horizontal="center" paddingTop="16">
          <Column gap="16" horizontal="center">
            <Row gap="24" vertical="center" horizontal="center" wrap>
              <AppStoreBadge />
              <SmartLink href="#how-it-works" className="streaktap-tap">
                <Text variant="body-default-m" onBackground="neutral-weak">
                  See how it works ↓
                </Text>
              </SmartLink>
            </Row>
            <Text onBackground="neutral-weak" variant="body-default-s">
              {landing.downloadNote}
            </Text>
          </Column>
        </RevealFx>
      </Column>

      <RevealFx translateY="16" delay={0.35} horizontal="center">
        <div className="streaktap-hero-phone">
          <div className="streaktap-hero-glow" aria-hidden="true" />
          <Image
            src={landing.heroImage}
            alt="StreakTap Today screen with a reading streak and a water tracking goal"
            width={1320}
            height={2868}
            priority
            sizes="(max-width: 640px) 84vw, 400px"
          />
        </div>
      </RevealFx>
    </Column>
  );
};
