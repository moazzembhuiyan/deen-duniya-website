import Image from 'next/image';

export type ScreenshotVariant = 'home' | 'prayer' | 'planner' | 'wellness' | 'learn' | 'reflect';

// To change a screen, replace its file in /public/images/ (portrait, about 9:19.5)
// and update the width and height below if the new image has different dimensions.
const SCREENS: Record<
  ScreenshotVariant,
  { src: string; alt: string; width: number; height: number }
> = {
  home: {
    src: '/images/homeScreen.png',
    alt: 'Home screen with prayer times and reminders',
    width: 852,
    height: 1846,
  },
  prayer: {
    src: '/images/deenScreen.png',
    alt: 'Deen screen with prayer tracker',
    width: 851,
    height: 1849,
  },
  planner: {
    src: '/images/plannerScreen.png',
    alt: 'Planner screen with weekly to-do list',
    width: 943,
    height: 2048,
  },
  wellness: {
    src: '/images/wellnessScreen.png',
    alt: 'Wellness screen with gratitude log',
    width: 943,
    height: 2048,
  },
  learn: {
    src: '/images/learnScreen.png',
    alt: 'Education Hub screen',
    width: 900,
    height: 1950,
  },
  reflect: {
    src: '/images/reflectScreen.png',
    alt: "Wellness screen with today's affirmation",
    width: 851,
    height: 1848,
  },
};

export default function AppScreenshot({ variant }: { variant: ScreenshotVariant }) {
  return (
    <Image {...SCREENS[variant]} sizes="320px" className="h-full w-full object-cover object-top" />
  );
}
