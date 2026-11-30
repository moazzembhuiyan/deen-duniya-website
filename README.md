# Deen in Dunya — Marketing Website

A responsive marketing website for **Deen in Dunya**, an Islamic lifestyle and wellness app. It introduces the app, showcases its features and screens, and provides support and legal information.

## Features

- Responsive landing page with app feature and lifestyle sections
- Animated app screenshot showcase and download calls to action
- Support page with frequently asked questions
- Privacy policy, terms, and account deletion pages
- Waitlist form UI, ready to connect to a signup service

## Tech stack

- [Next.js](https://nextjs.org/) App Router
- React and TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons

## Getting started

### Requirements

- Node.js and npm

### Install and run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run the configured lint command |

> The project uses `next/font/google`; building may require an internet connection to fetch font files.

## Configuration

### App Store and Google Play

Update the store URLs in [`lib/constants.ts`](./lib/constants.ts) when the app is published:

```ts
export const APP_STORE_URL = "#";
export const GOOGLE_PLAY_URL = "#";
```

The download buttons use these shared constants.

### Support contact

Change `SUPPORT_EMAIL` in `lib/constants.ts` to update the support address.

### App screenshots

The screenshot showcase includes designed placeholder screens in [`components/screenshots/AppScreenshot.tsx`](./components/screenshots/AppScreenshot.tsx), as well as images from `public/images/`.

To use production screenshots, add portrait images under `public/screenshots/` and update the corresponding screen components. For the best fit in the phone mockups, use a consistent aspect ratio close to **9:19.5** (for example, **1080 × 2340 px**).

### Waitlist

The waitlist form posts `{ "email": "..." }` to `POST /waitlists` on the API set by `API_BASE_URL` in `lib/constants.ts`. While a store URL is still `#`, its download button opens a "Coming soon" modal with the same form.

## Routes

| Route | Description |
| --- | --- |
| `/` | Main marketing website |
| `/support` | Support information and FAQ |
| `/privacy-policy` | Privacy policy |
| `/terms` | Terms and conditions |
| `/delete-account` | Account and data deletion information |

## Project structure

```text
app/                    App routes, layout, and global styles
components/
  audience/             Audience section
  download/             Download buttons and final CTA
  features/             Feature cards and grid
  footer/               Site footer
  hero/                 Landing page hero
  lifestyle/            Intro and lifestyle sections
  navbar/               Navigation and mobile menu
  screenshots/          App screen components and showcase
  support/              FAQ components
  ui/                   Shared UI components
  waitlist/             Waitlist form
lib/                    Shared constants
public/                 Logo and image assets
```

## Before launch

- Replace the placeholder App Store and Google Play URLs.
- Connect the waitlist form to a real signup service.
- Review the privacy policy and terms with qualified legal counsel, especially any marked placeholders.
- Verify support and social links.
