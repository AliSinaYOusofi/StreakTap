import { Column, Heading, Meta, Text } from "@once-ui-system/core";
import { baseURL } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: "Terms of Use — StreakTap",
    description: "Terms and conditions for the StreakTap iOS habit tracking app.",
    baseURL,
    path: "/terms",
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

export default function Terms() {
  return (
    <Column fillWidth horizontal="center" paddingX="24" paddingY="80">
      <Column gap="48" className="streaktap-prose" fillWidth>

        <Column gap="16">
          <Heading as="h1" className="streaktap-display-m" onBackground="neutral-strong">
            Terms of Use
          </Heading>
          <P>Last updated December 19, 2026</P>
          <P>
            These terms apply to StreakTap for iPhone, provided by Ali Sina Yousofi.
            By using StreakTap, you agree to these terms. The{" "}
            <a href="/privacy" style={{ color: "inherit" }}>Privacy Policy</a>{" "}
            explains how StreakTap handles your data.
          </P>
        </Column>

        <Section title="Free tracking">
          <P>
            The free plan includes five tracking slots. Each slot lets you check in
            on one habit. Paused or archived habits can still hold a slot. After
            replacing a habit, you must wait 30 days before another replacement.
          </P>
          <P>
            Some existing users kept extra slots when the limit was introduced.
            Confirming a replacement brings you down to five slots. You permanently
            give up any extra slots you release.
          </P>
        </Section>

        <Section title="StreakTap Premium">
          <P>
            Premium includes unlimited habit tracking, Home Screen widget check-ins,
            detailed reports, Year in Review insights, reminder suggestions, and
            milestone sharing. Monthly, yearly, and Lifetime purchases unlock the
            same Premium features.
          </P>
          <P>
            The app shows the available options and local prices before you buy.
            Apple charges your Apple Account when you confirm a purchase. Purchases
            are subject to the{" "}
            <a href="https://www.apple.com/legal/internet-services/itunes/" style={{ color: "inherit" }}>
              Apple Media Services Terms and Conditions
            </a>{" "}
            for your country or region.
          </P>
        </Section>

        <Section title="Subscription renewals and cancellation">
          <P>
            Monthly and yearly subscriptions renew automatically for the same period
            until canceled. Apple may charge your account within 24 hours before the
            next period begins. To avoid another charge, cancel at least 24 hours
            before the current period ends.
          </P>
          <P>
            On your iPhone, open Settings, tap your name, then select Subscriptions
            and StreakTap to manage or cancel your subscription. Deleting the app
            does not cancel it. See{" "}
            <a href="https://support.apple.com/en-us/118428" style={{ color: "inherit" }}>
              Apple’s cancellation instructions
            </a>.
          </P>
          <P>
            After cancellation, Premium continues through the paid period. When it
            ends, the free plan applies unless you own Lifetime. You can still read
            your check-in history. Only habits with a tracking slot accept new check-ins.
          </P>
        </Section>

        <Section title="Lifetime access">
          <P>
            Lifetime is a one-time purchase that unlocks Premium without a recurring
            charge or a scheduled expiration date. Buying Lifetime does not cancel
            an existing subscription. Cancel it separately in your Apple Account
            settings to stop future renewals.
          </P>
        </Section>

        <Section title="Restoring purchases and requesting refunds">
          <P>
            To restore an active subscription or Lifetime purchase, sign in to the
            App Store with the Apple Account used for the purchase. Open the Premium
            screen in StreakTap and tap Restore purchases. Restoring Premium restores
            access to features. Your habit history comes from your device, iCloud,
            or a backup you import.
          </P>
          <P>
            Apple handles refund requests. Eligibility depends on your purchase,
            region, and applicable law. You can{" "}
            <a href="https://support.apple.com/en-us/118223" style={{ color: "inherit" }}>
              request a refund through Apple
            </a>. A refund or revocation may end access to the corresponding purchase.
          </P>
        </Section>

        <Section title="Your data and connectivity">
          <P>
            Keep your device secure and back up any data you want to keep. Habit
            tracking works offline. Purchases, restores, iCloud sync, and some Premium
            access checks require an internet connection. StreakTap uses RevenueCat
            to verify subscriptions and Apple’s StoreKit to verify Lifetime access.
            Your carrier’s data charges may apply.
          </P>
        </Section>

        <Section title="Use and availability">
          <P>
            You retain your rights to the content you create. StreakTap and its
            trademarks, code, and design belong to Ali Sina Yousofi or their respective
            owners. Except as permitted by law or the applicable license, you may
            not copy, modify, reverse engineer, or redistribute the app.
          </P>
          <P>
            StreakTap may change, require an update, or become unavailable. We
            cannot guarantee uninterrupted operation or compatibility with future
            versions of iOS. To the extent permitted by law, the app is provided as
            is and we are not liable for losses resulting from reliance on the app.
            These terms do not limit any consumer rights that apply by law.
          </P>
        </Section>

        <Section title="Changes and contact">
          <P>
            We’ll post changes to these terms here and update the date above. For
            questions about these terms or help with Premium, email{" "}
            <a href="mailto:senayousofiali@gmail.com" style={{ color: "inherit" }}>
              senayousofiali@gmail.com
            </a>.
          </P>
        </Section>
      </Column>
    </Column>
  );
}
