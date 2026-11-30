# Deen in Dunya — Marketing Website

A premium, minimal marketing site for **Deen in Dunya**, an Islamic lifestyle
and wellness app. Built with Next.js 15 (App Router), TypeScript, Tailwind
CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

> **Note:** `next/font/google` fetches font files from Google Fonts at build
> time, so `npm run build` requires an internet connection. This is normal —
> it will build cleanly on your machine or in CI as long as
> `fonts.googleapis.com` is reachable.

## Where to update things

### App Store / Google Play links
Edit `lib/constants.ts`:

```ts
export const APP_STORE_URL = "#";   // replace with your App Store URL
export const GOOGLE_PLAY_URL = "#"; // replace with your Google Play URL
```

These constants are used everywhere the download buttons appear (hero,
navbar, final CTA), so you only need to update them in one place.

### Support email
Also in `lib/constants.ts` — `SUPPORT_EMAIL`.

### App screenshots
Screens live in `public/images/` (`homeScreen.png`, `deenScreen.png`,
`plannerScreen.png`, `wellnessScreen.png`, `learnScreen.png`,
`reflectScreen.png`) and are mapped in
`components/screenshots/AppScreenshot.tsx`. Use portrait images of about
9:19.5. Everything in `public/` is publicly downloadable, so never add
screenshots that show real personal data.

### Waitlist form
`components/waitlist/WaitlistForm.tsx` posts `{ "email": "..." }` to
`POST /waitlists` on the API set by `API_BASE_URL` in `lib/constants.ts`.
While a store URL is still `#`, its download button opens a "Coming soon"
modal with the same form.

### Legal content
`app/privacy-policy/page.tsx` and `app/terms/page.tsx` contain
professional starting drafts. Sections with company-specific or
jurisdiction-specific requirements are marked with:

```
[Placeholder — to be reviewed and finalised by our legal team]
```

Please have these reviewed by a lawyer before launch.

## Routes

| Route              | Purpose                          |
| ------------------- | --------------------------------- |
| `/`                 | Main marketing site               |
| `/support`          | Support + FAQ                     |
| `/privacy-policy`   | Privacy Policy                    |
| `/terms`            | Terms & Conditions                |
| `/delete-account`   | Account / data deletion request   |

## Project structure

```
app/                  Routes (page.tsx per route)
components/
  navbar/              Navbar, mobile menu
  hero/                Hero section, floating cards
  features/            Feature grid + cards
  screenshots/          App screenshots, showcase section
  lifestyle/           Intro + lifestyle editorial sections
  audience/            "Who it's for" section
  download/            Download buttons, Final CTA
  waitlist/            Waitlist form
  footer/              Footer
  support/             FAQ accordion
  ui/                  Shared primitives (Button, Container, Logo, PhoneFrame, ornaments, legal layout)
lib/                  Shared constants
public/               Static assets (logo, screenshots, images)
```
