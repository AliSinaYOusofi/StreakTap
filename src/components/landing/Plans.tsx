import { Column, Grid, Heading, Text } from "@once-ui-system/core";
import { FiCheck, FiMinus } from "react-icons/fi";
import { landing } from "@/resources";
import { ScrollReveal } from "./ScrollReveal";
import styles from "./Plans.module.scss";

function Availability({ value }: { value: string | boolean }) {
  if (typeof value === "string") return value;
  return value ? (
    <FiCheck role="img" aria-label="Included" />
  ) : (
    <FiMinus role="img" aria-label="Not included" className={styles.minus} />
  );
}

export const Plans = () => (
  <Grid fillWidth columns="2" gap="64" m={{ columns: 1, gap: "40" }}>
    <ScrollReveal translateY={8}>
      <Column gap="24">
        <Text onBackground="neutral-weak" className="streaktap-eyebrow">
          Plans
        </Text>
        <Heading as="h2" wrap="balance" className="streaktap-display-m">
          {landing.plans.heading}
        </Heading>
        <Text variant="body-default-l" onBackground="neutral-weak" className="streaktap-body-copy">
          Subscribe monthly or yearly, or{" "}
          <Text weight="strong" onBackground="neutral-strong">pay once for Lifetime</Text>.
          Every option unlocks the same Premium features.
        </Text>
        <Text variant="body-default-s" onBackground="neutral-weak">
          See local prices in the app. Subscriptions renew until canceled.
        </Text>
      </Column>
    </ScrollReveal>
    <ScrollReveal translateY={12} delay={0.08}>
      <table className={styles.table} aria-label="Free and Premium features">
        <thead>
          <tr>
            <th scope="col">Feature</th>
            <th scope="col">Free</th>
            <th scope="col">Premium</th>
          </tr>
        </thead>
        <tbody>
          {landing.plans.features.map(({ name, free, premium }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td><Availability value={free} /></td>
              <td><Availability value={premium} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollReveal>
  </Grid>
);
