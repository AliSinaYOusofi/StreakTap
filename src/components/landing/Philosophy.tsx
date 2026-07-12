import { Column, Heading, Text } from "@once-ui-system/core";
import { landing } from "@/resources";
import { ScrollReveal } from "./ScrollReveal";

export const Philosophy = () => {
  return (
    <Column fillWidth gap="64">
      <ScrollReveal translateY={8}>
        <Heading as="h2" wrap="balance" className="streaktap-display-m">
          Built on four principles.
        </Heading>
      </ScrollReveal>

      <Column fillWidth className="streaktap-principles">
        {landing.principles.map((line, index) => {
          const [lead, trade] = line.split(" over ");
          return (
            <ScrollReveal key={line} translateY={10} delay={index * 0.08}>
              <div className="streaktap-principle">
                <Text onBackground="neutral-weak" className="streaktap-eyebrow">
                  {String(index + 1).padStart(2, "0")}
                </Text>
                <Heading
                  as="p"
                  onBackground="neutral-strong"
                  className="streaktap-principle-text"
                >
                  {lead}
                  <span className="streaktap-principle-trade"> over {trade}</span>
                </Heading>
              </div>
            </ScrollReveal>
          );
        })}
      </Column>

      <ScrollReveal translateY={8}>
        <Text
          onBackground="neutral-weak"
          variant="body-default-l"
          className="streaktap-body-copy"
          style={{ maxWidth: "720px" }}
        >
          {landing.principlesClosing}
        </Text>
      </ScrollReveal>
    </Column>
  );
};
