import { Column, Heading, Row, Text } from "@once-ui-system/core";
import Image from "next/image";
import { landing } from "@/resources";
import { ScrollReveal } from "./ScrollReveal";

export const YearView = () => {
  return (
    <Column fillWidth className="streaktap-yearview">
      <div className="streaktap-yearview-dots" aria-hidden="true" />

      <Column
        fillWidth
        horizontal="center"
        gap="16"
        style={{ position: "relative", textAlign: "center" }}
      >
        <ScrollReveal translateY={8} horizontal="center">
          <Heading as="h2" wrap="balance" className="streaktap-display-m">
            {landing.yearView.heading}
          </Heading>
        </ScrollReveal>
        <ScrollReveal translateY={8} delay={0.08} horizontal="center">
          <Text
            onBackground="neutral-weak"
            wrap="balance"
            variant="body-default-l"
            className="streaktap-body-copy"
            style={{ maxWidth: "32rem" }}
          >
            {landing.yearView.subline}
          </Text>
        </ScrollReveal>
      </Column>

      <Row
        fillWidth
        horizontal="center"
        vertical="start"
        gap="64"
        paddingTop="64"
        s={{ direction: "column", vertical: "center", gap: "48" }}
      >
        {landing.yearView.items.map((item, index) => (
          <ScrollReveal
            key={item.image}
            translateY={16}
            delay={index * 0.1}
            fillWidth={false}
            horizontal="center"
            className={
              index % 2 === 1 ? "streaktap-yearview-figure--offset" : undefined
            }
            style={{ flex: "0 0 auto" }}
          >
            <Column gap="24" horizontal="center" style={{ flex: "0 0 auto" }}>
              <span className="streaktap-yearview-label">
                <Text onBackground="neutral-weak" className="streaktap-eyebrow">
                  {item.label}
                </Text>
              </span>
              <div
                className={`streaktap-yearview-phone streaktap-yearview-phone--${
                  index % 2 === 0 ? "left" : "right"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.caption}
                  width={1320}
                  height={2868}
                  sizes="(max-width: 640px) 74vw, 280px"
                />
              </div>
            </Column>
          </ScrollReveal>
        ))}
      </Row>
    </Column>
  );
};
