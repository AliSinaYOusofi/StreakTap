import { Home, Person, Social } from "@/types";

const person: Person = {
  firstName: "StreakTap",
  lastName: "",
  name: "StreakTap",
  role: "iOS habit tracker",
  avatar: "/favicon.svg",
  email: "hello@streaktap.app",
  location: "Etc/UTC",
  languages: [],
};

const social: Social = [
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/og.png",
  label: "Home",
  title: "StreakTap — One tap. Every day.",
  description:
    "Track up to five habits for free on iPhone. Build streaks with a tap, or upgrade to Premium for unlimited habits, widget check-ins, and reports.",
  headline: <>One tap. Every day. That's it.</>,
  featured: {
    display: false,
    title: <></>,
    href: "/",
  },
  subline: (
    <>
      StreakTap is a habit tracker with one job: help you show up every day,
      without distractions.
    </>
  ),
};

/**
 * App Store URL — search for `apps.apple.com/app/streaktap` to update.
 */
const appStoreUrl = "https://apps.apple.com/app/streaktap/id6769443048";

const landing = {
  tagline: "The simplest way to build a habit.",
  eyebrow: "For iOS",
  appStoreUrl,
  downloadNote: "Free to start. No ads. No account required.",
  heroImage: "/images/today.png",

  widgets: {
    heading: "Habits on your Home Screen.",
    subline:
      "See today’s habits and your weekly progress at a glance. With Premium, you can check in right from a widget.",
    items: [
      {
        image: "/images/daily-widgets.png",
        caption: "Dark Home Screen widgets showing today’s habits and a bedtime streak",
      },
      {
        image: "/images/home-screen-widgets.png",
        caption: "Weekly check-ins and individual habit streaks on the Home Screen",
      },
      {
        image: "/images/light-widgets.png",
        caption: "Light Home Screen widgets showing a daily checklist and a four-month streak grid",
      },
    ],
  },

  yearView: {
    heading: "A year, at a glance.",
    subline:
      "See your whole year in one grid, or compare your check-ins month by month.",
    items: [
      {
        image: "/images/year-calendar.png",
        label: "Year calendar",
        caption: "Year calendar showing daily check-ins, missed days, and grace days",
      },
      {
        image: "/images/year-by-month.png",
        label: "Month by month",
        caption: "Twelve monthly grids with purple tiles marking days you checked in",
      },
    ],
  },

  steps: [
    {
      number: "01",
      title: "Add a habit.",
      body: "Name it. Pick a color if you want. Done.",
    },
    {
      number: "02",
      title: "Tap once a day.",
      body: "When you do the thing, tap the card. That's the whole interaction.",
    },
    {
      number: "03",
      title: "Watch the streak grow.",
      body: "See your streak grow with each check-in. Look back at a week, a month, or a whole year.",
    },
  ],

  features: {
    does: [
      "Tracks daily habits with a single tap",
      "Shows current and best streaks",
      "Lets you check in offline",
      "Supports daily, weekly, and \"X times per week\" habits",
      "Lets you skip a day without breaking the streak (when you mean to)",
      "Reorders with a long-press and drag",
    ],
    doesnt: [
      "Send you push notifications you don't want",
      "Sell your habit data",
      "Ask you to sign up for an account",
      "Show ads",
      "Add streak-shaming or guilt mechanics",
      "Try to be a social network",
    ],
  },

  principles: [
    "Simplicity over features.",
    "Speed over flexibility.",
    "Clarity over customization.",
    "Function over decoration.",
  ],
  principlesClosing:
    "StreakTap exists because most habit trackers try to do too much. We picked the smallest possible thing that works — a daily tap — and refused to add anything that gets in its way.",

  plans: {
    heading: "Start free. Upgrade when you’re ready.",
    features: [
      { name: "Habits you can track", free: "Up to 5", premium: "Unlimited" },
      { name: "Streak tracking", free: true, premium: true },
      { name: "Home Screen widget check-ins", free: false, premium: true },
      { name: "Detailed habit reports", free: false, premium: true },
      { name: "Year in Review insights", free: false, premium: true },
      { name: "Reminder suggestions", free: false, premium: true },
      { name: "Milestone sharing", free: false, premium: true },
    ],
  },

  faq: [
    {
      q: "Is StreakTap free?",
      a: "Yes. Track up to five habits and see your streaks for free. You don’t need a subscription or a StreakTap account.",
    },
    {
      q: "What does Premium include?",
      a: "Track unlimited habits, check in from Home Screen widgets, and explore detailed reports and Year in Review insights. You also get reminder suggestions and shareable milestone cards.",
    },
    {
      q: "Can I pay once instead of subscribing?",
      a: "Yes. Choose Lifetime in the app to unlock all Premium features with one purchase. If you already subscribe, cancel that subscription separately in your Apple Account settings to stop renewals.",
    },
    {
      q: "What happens if I cancel my subscription?",
      a: "You keep Premium until the end of the paid period. Then you return to the free plan unless you own Lifetime. To cancel on iPhone, open Settings, tap your name, then Subscriptions and StreakTap.",
    },
    {
      q: "Will I lose my habit history if Premium ends?",
      a: "No. You can still read your check-in history for every habit. On the free plan, you can keep checking in on habits that have a tracking slot.",
    },
    {
      q: "Can I change which habits I track for free?",
      a: "Yes. Each free slot holds one habit, even if you pause or archive it. After you replace a habit, you can make another replacement in 30 days.",
    },
    {
      q: "How do I restore Premium?",
      a: "Sign in to the App Store with the Apple Account you used to buy Premium. Open the Premium screen in StreakTap and tap Restore purchases.",
    },
    { q: "Does it work on Android?", a: "Not yet. iOS only." },
    {
      q: "Where is my data stored?",
      a: "Your habits are stored on your device and sync automatically through your personal iCloud when available.",
    },
    { q: "Can I export my data?", a: "Yes, from the settings screen." },
    {
      q: "What if I miss a day?",
      a: "For daily habits, each streak gets one grace day. Check in the next scheduled day to keep it going. You can also mark a planned skip before the day ends.",
    },
    {
      q: "Do you send notifications?",
      a: "Only if you ask for them. Off by default.",
    },
  ],
};

export { person, social, home, landing, appStoreUrl };
