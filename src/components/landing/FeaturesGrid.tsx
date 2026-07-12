import { Column, Heading, Text } from "@once-ui-system/core";
import { landing } from "@/resources";
import { ScrollReveal } from "./ScrollReveal";

const List = ({
  label,
  items,
  filled,
}: {
  label: string;
  items: string[];
  filled: boolean;
}) => (
  <>
    <div className="streaktap-features-head">
      <Text
        onBackground={filled ? "neutral-strong" : "neutral-weak"}
        className="streaktap-eyebrow"
      >
        {label}
      </Text>
      <Text onBackground="neutral-weak" className="streaktap-eyebrow">
        {String(items.length).padStart(2, "0")}
      </Text>
    </div>
    <ul className="streaktap-features-list">
      {items.map((item) => (
        <li key={item} className="streaktap-features-row">
          <span
            className={`streaktap-features-dot${filled ? " streaktap-features-dot--filled" : ""}`}
            aria-hidden="true"
          />
          <Text
            variant="body-default-m"
            onBackground={filled ? "neutral-strong" : "neutral-weak"}
            className="streaktap-body-copy"
          >
            {item}
          </Text>
        </li>
      ))}
    </ul>
  </>
);

export const FeaturesGrid = () => {
  return (
    <Column fillWidth gap="64">
      <ScrollReveal translateY={8}>
        <Heading as="h2" wrap="balance" className="streaktap-display">
          What it does. And what it doesn't.
        </Heading>
      </ScrollReveal>
      <div className="streaktap-features">
        <ScrollReveal translateY={12}>
          <div className="streaktap-features-card">
            <List label="Does" items={landing.features.does} filled />
          </div>
        </ScrollReveal>
        <ScrollReveal translateY={12} delay={0.08}>
          <div className="streaktap-features-plain">
            <List label="Doesn't" items={landing.features.doesnt} filled={false} />
          </div>
        </ScrollReveal>
      </div>
    </Column>
  );
};
