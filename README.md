<div align="center">

<img src="public/images/icon_light.png" alt="StreakTap icon" width="96" />

# StreakTap

**One tap. Every day. That's it.**

A minimalist iOS habit tracker with one job: help you show up every day, without distractions.
No accounts, no ads, no noise.

[**Download on the App Store**](https://apps.apple.com/app/streaktap/id6769443048) · [**streak-tap.vercel.app**](https://streak-tap.vercel.app/)

![Platform](https://img.shields.io/badge/platform-iOS-black)
![Price](https://img.shields.io/badge/price-free-black)
![Accounts](https://img.shields.io/badge/accounts-none-black)
![Your data](https://img.shields.io/badge/data-on--device-black)

</div>

---

## The app

<p align="center">
  <img src="public/images/hero-phone.png" alt="StreakTap home screen — habit cards with streak counts and a year of daily dots" width="260" />
</p>

Every habit is a card. Did the thing today? Tap it. The dot fills, the streak grows.
That's the whole interaction — days become weeks, weeks become months.

## A year, at a glance

See every habit's whole year in one screen — switch between a month view and a dot view.

<p align="center">
  <img src="public/images/a-habits-full-year-view-by-month.png" alt="Month view — a full year, grouped by month" width="240" />
  &nbsp;&nbsp;
  <img src="public/images/habits-full-year-dot-view.png" alt="Dot view — one dot per day, all year" width="240" />
</p>

## On your home screen. Not just in the app.

Add a StreakTap widget and see today's habits without opening anything.

<p align="center">
  <img src="public/images/widget-1.png" alt="Small widget — today's streaks at a glance" width="220" />
  &nbsp;&nbsp;
  <img src="public/images/widget-2.png" alt="Medium widget — multiple habits in one view" width="220" />
  &nbsp;&nbsp;
  <img src="public/images/widget-3.png" alt="Large widget — full list with streak counts" width="220" />
</p>

## What it does — and refuses to do

| ✓ StreakTap does | ✗ StreakTap doesn't |
| --- | --- |
| Track daily habits with a single tap | Send push notifications you don't want |
| Show current and best streaks | Sell or share your data |
| Work offline — your data stays on your device | Ask you to sign up for an account |
| Support daily, weekly, and "X times per week" habits | Show ads |
| Let you skip a day without breaking the streak (when you mean to) | Add streak-shaming or guilt mechanics |
| Reorder with a long-press and drag | Try to be a social network |

## How it works

1. **Add a habit.** Name it. Pick a color if you want. Done.
2. **Tap once a day.** When you do the thing, tap the card. That's the whole interaction.
3. **Watch the streak grow.** Days become weeks. Weeks become months. No charts, no badges, no nudging.

## Principles

> Simplicity over features. Speed over flexibility. Clarity over customization. Function over decoration.

StreakTap exists because most habit trackers try to do too much. We picked the smallest
possible thing that works — a daily tap — and refused to add anything that gets in its way.

## FAQ

- **Is it free?** Yes.
- **Where is my data stored?** On your device. There is no account and no cloud sync.
- **Can I export my data?** Yes, from the settings screen.
- **What if I miss a day?** Mark it as a planned skip to protect your streak. If you just miss it, the streak resets — we don't punish you about it.
- **Do you send notifications?** Only if you ask for them. Off by default.
- **Does it work on Android?** Not yet. iOS only.

---

## This repository

This repo contains the [StreakTap landing page](https://streak-tap.vercel.app/) — built with [Next.js](https://nextjs.org) and [Once UI](https://once-ui.com), based on the [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template.

```bash
npm install   # install dependencies
npm run dev   # start the dev server
npm run build # production build
```

Site content lives in `src/resources/content.tsx`; custom styles in `src/resources/custom.css`.

## License

The site template is distributed under the CC BY-NC 4.0 License — see `LICENSE.txt`.
StreakTap app screenshots and branding are © StreakTap.

<div align="center">

[**Download StreakTap on the App Store →**](https://apps.apple.com/app/streaktap/id6769443048)

</div>
