import { Column, Heading, Meta, Text } from "@once-ui-system/core";
import { baseURL } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: "Privacy Policy — StreakTap",
    description: "Privacy policy for the StreakTap iOS habit tracking app.",
    baseURL,
    path: "/privacy",
  });
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Column gap="12">
    <Heading as="h2" variant="heading-strong-l" onBackground="neutral-strong">
      {title}
    </Heading>
    {children}
  </Column>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <Text as="p" variant="body-default-m" onBackground="neutral-weak" style={{ lineHeight: 1.7 }}>
    {children}
  </Text>
);

export default function Privacy() {
  return (
    <Column fillWidth horizontal="center" paddingX="24" paddingY="80">
      <Column gap="48" className="streaktap-prose" fillWidth>

        <Column gap="16">
          <Heading as="h1" className="streaktap-display-m" onBackground="neutral-strong">
            Privacy Policy
          </Heading>
          <P>Last updated December 19, 2026</P>
          <P>
            Ali Sina Yousofi provides StreakTap for iPhone. You can track habits for free
            without creating a StreakTap account. Premium is available through a monthly
            or yearly subscription or a one-time Lifetime purchase.
          </P>
        </Column>

        <Section title="Your habits and iCloud">
          <P>
            StreakTap stores your habits, schedules, reminders, check-ins, notes, and
            tracking slots on your device. It uses these records to calculate streaks,
            show reports, and suggest reminder days.
          </P>
          <P>
            When iCloud is available, StreakTap automatically syncs habit data and
            tracking slots through your personal iCloud account. You can manage iCloud
            access and storage in your device settings. StreakTap does not upload your
            habit history to our servers or send it to RevenueCat.
          </P>
          <P>
            Widgets and local notifications can display habit details on your screen.
            You control which widgets to add and whether to allow notifications. If you
            export a backup or share a milestone card, the app or person you choose
            receives that copy.
          </P>
        </Section>

        <Section title="Purchases and Premium access">
          <P>
            Apple processes App Store payments. StreakTap uses Apple’s StoreKit to
            verify Lifetime purchases and stores purchase status on your device so
            Premium can work offline. We do not receive your payment card details.
            Read{" "}
            <a href="https://www.apple.com/legal/privacy/en-ww/" style={{ color: "inherit" }}>
              Apple’s Privacy Policy
            </a>{" "}
            for details about the App Store and iCloud.
          </P>
          <P>
            StreakTap uses RevenueCat to show subscription options, verify and restore
            subscriptions, and understand purchase trends. The app may contact RevenueCat
            to check access even if you haven’t made a purchase.
          </P>
          <P>
            RevenueCat processes a randomly generated app user ID, purchase history,
            transaction identifiers, subscription status, and technical details such as
            app and operating system versions. It may infer your country from your IP
            address. See{" "}
            <a href="https://www.revenuecat.com/privacy" style={{ color: "inherit" }}>
              RevenueCat’s Privacy Policy
            </a>{" "}
            and its{" "}
            <a
              href="https://www.revenuecat.com/docs/platform-resources/apple-platform-resources/apple-app-privacy"
              style={{ color: "inherit" }}
            >
              App Store privacy disclosures
            </a>.
          </P>
        </Section>

        <Section title="Support and sharing">
          <P>
            If you email us, we use your email address and the information you send to
            respond and troubleshoot your request. Please leave out any private habit
            details you don’t want to share.
          </P>
          <P>
            We don’t sell your data or use it for advertising. We may disclose
            information when required by law or when necessary to investigate fraud
            or protect people’s rights and safety.
          </P>
        </Section>

        <Section title="Retention and deletion">
          <P>
            You can permanently delete habits in the app. Deletions sync through
            iCloud when connected. Deleting the app removes its local habit database,
            but copies in iCloud and exported files may remain. Manage those copies
            separately in iCloud settings or wherever you saved them.
          </P>
          <P>
            Deleting the app does not cancel a subscription or erase purchase records.
            Apple and RevenueCat may retain transaction information to verify and
            restore purchases, prevent fraud, and meet legal obligations. We retain
            support correspondence as needed to handle your request and meet legal
            obligations.
          </P>
        </Section>

        <Section title="Children’s privacy">
          <P>
            StreakTap is not directed to children under 13. We do not knowingly collect
            personal information from children under 13. If you believe a child has
            shared personal information with us, please contact us so we can investigate
            and delete it.
          </P>
        </Section>

        <Section title="Changes and contact">
          <P>
            We’ll post changes to this policy here and update the date above. For
            questions or requests to access, correct, or delete information we hold,
            email{" "}
            <a href="mailto:senayousofiali@gmail.com" style={{ color: "inherit" }}>
              senayousofiali@gmail.com
            </a>.
          </P>
        </Section>
      </Column>
    </Column>
  );
}
