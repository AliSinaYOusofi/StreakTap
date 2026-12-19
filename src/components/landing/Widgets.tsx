import { Column, Heading, Text } from "@once-ui-system/core";
import Image from "next/image";
import { landing } from "@/resources";
import { ScrollReveal } from "./ScrollReveal";

export const Widgets = () => {
  return (
    <Column fillWidth gap="64">
      <ScrollReveal translateY={8} horizontal="center">
        <Column
          gap="16"
          horizontal="center"
          maxWidth={40}
          style={{ textAlign: "center" }}
        >
          <Heading as="h2" wrap="balance" className="streaktap-display-m">
            {landing.widgets.heading}
          </Heading>
          <Text
            onBackground="neutral-weak"
            wrap="balance"
            variant="body-default-l"
            className="streaktap-body-copy"
            style={{ maxWidth: "32rem" }}
          >
            {landing.widgets.subline}
          </Text>
        </Column>
      </ScrollReveal>

      <div className="streaktap-widgets-stage">
        <div className="streaktap-widgets-glow" aria-hidden="true" />
        {landing.widgets.items.map((widget, index) => (
          <ScrollReveal
            key={widget.image}
            translateY={20}
            delay={index * 0.1}
            fillWidth={false}
            className={`streaktap-widgets-slot streaktap-widgets-slot--${index}`}
          >
            <div className="streaktap-widgets-frame">
              <Image
                src={widget.image}
                alt={widget.caption}
                width={1320}
                height={2868}
                sizes="(max-width: 768px) 74vw, 300px"
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Column>
  );
};
