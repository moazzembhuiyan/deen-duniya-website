import { RhythmRail } from '@/components/ui/Ornament';
import {
  BookOpen,
  Droplets,
  Smile,
  Sparkles,
  Sun,
  CheckCircle2,
  Circle,
  ChevronRight,
  Moon,
  Sunrise,
  CloudSun,
  Sunset,
} from 'lucide-react';
import Image from 'next/image';

export type ScreenshotVariant = 'home' | 'prayer' | 'planner' | 'wellness' | 'learn' | 'reflect';

// NOTE: These are polished, on-brand placeholder screens built with real UI
// so the phone mockups never feel empty. When production screenshots are
// ready, drop PNGs into /public/screenshots/ (home.png, prayer.png,
// planner.png, wellness.png, learn.png, reflect.png) and swap the
// corresponding <Screen /> below for an <Image src="/screenshots/x.png" />.

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-4 text-[10px] font-sans font-semibold text-espresso/70">
      <span>9:41</span>
      <span className="tracking-wide">•••</span>
    </div>
  );
}

function ScreenShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#FBF7EF] to-[#F3E9D6] pt-8">
      {/* <StatusBar /> */}
      <div className="flex-1 px-5 pt-5 pb-6">{children}</div>
    </div>
  );
}

function HomeScreen() {
  return (
    <Image
      src="/images/homeScreen.png"
      alt="Home screen with prayer times and reminders"
      width={852}
      height={1846}
      sizes="320px"
      className="h-full w-full object-cover object-top"
    />
  );
}

function PrayerScreen() {
  return (
    <Image
      src="/images/deenScreen.png"
      alt="Deen screen with prayer tracker"
      width={851}
      height={1849}
      sizes="320px"
      className="h-full w-full object-cover object-top"
    />
  );
}

function PlannerScreen() {
  return (
    <Image
      src="/images/plannerScreen.png"
      alt="Planner screen with weekly to-do list"
      width={943}
      height={2048}
      sizes="320px"
      className="h-full w-full object-cover object-top"
    />
  );
}

function WellnessScreen() {
  return (
    <>
      {/* <p className="eyebrow">Wellness</p>
      <h3 className="mt-1 font-serif text-2xl text-espresso">How are you today?</h3>
      <div className="mt-4 flex justify-between rounded-xl card-surface grain-border p-3">
        {['😔', '😐', '🙂', '😊', '🤲'].map((emoji, i) => (
          <div
            key={i}
            className={`flex h-9 w-9 items-center justify-center rounded-full text-base ${
              i === 3 ? 'bg-sage/30 ring-1 ring-sage' : ''
            }`}
          >
            {emoji}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-espresso/[0.04] p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-sage" />
            <span className="text-xs font-sans font-semibold text-espresso">Water</span>
          </div>
          <span className="text-xs text-espresso-soft/70">5 / 8 cups</span>
        </div>
        <div className="mt-2 flex gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full ${i < 5 ? 'bg-sage' : 'bg-sage/20'}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-espresso/[0.04] p-3.5">
        <div className="flex items-center gap-2">
          <Smile className="h-4 w-4 text-taupe-dark" />
          <span className="text-xs font-sans font-semibold text-espresso">Mood this week</span>
        </div>
        <div className="mt-2 flex items-end gap-1.5">
          {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm bg-sage/50"
              style={{ height: `${h * 0.4}px` }}
            />
          ))}
        </div>
      </div> */}

      <Image
        src="/images/wellnessScreen.png"
        alt="Wellness screen with gratitude log"
        width={943}
        height={2048}
        sizes="320px"
        className="h-full w-full object-cover object-top"
      />
    </>
  );
}

function LearnScreen() {
  const topics = [
    { title: 'The Foundations of Wudu', tag: 'Purification' },
    { title: 'Understanding Salah, step by step', tag: 'Worship' },
    { title: 'An Introduction to Zakah', tag: 'Foundations' },
    { title: 'Fasting with Intention', tag: 'Ramadan' },
  ];
  return (
    <>
      {/* <p className="eyebrow">Learn</p>
      <h3 className="mt-1 font-serif text-2xl text-espresso">Continue learning</h3>
      <div className="mt-4 space-y-2.5">
        {topics.map((t) => (
          <div
            key={t.title}
            className="flex items-center justify-between rounded-xl card-surface grain-border px-3.5 py-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sand/60">
                <BookOpen className="h-3.5 w-3.5 text-espresso-soft" />
              </div>
              <div>
                <p className="text-xs font-body leading-snug text-espresso">{t.title}</p>
                <p className="text-[9px] uppercase tracking-wide2 text-taupe-dark">{t.tag}</p>
              </div>
            </div>
            <ChevronRight className="h-3.5 w-3.5 text-taupe/50" />
          </div>
        ))}
      </div> */}
      <Image
        src="/images/learnScreen.png"
        alt="Education Hub"
        width={900}
        height={1950}
        sizes="320px"
        className="h-full w-full object-cover object-top"
      />
    </>
  );
}

function ReflectScreen() {
  return (
    <Image
      src="/images/reflectScreen.png"
      alt="Wellness screen with today's affirmation"
      width={851}
      height={1848}
      sizes="320px"
      className="h-full w-full object-cover object-top"
    />
  );
}

const SCREENS: Record<ScreenshotVariant, () => React.ReactNode> = {
  home: HomeScreen,
  prayer: PrayerScreen,
  planner: PlannerScreen,
  wellness: WellnessScreen,
  learn: LearnScreen,
  reflect: ReflectScreen,
};

export default function AppScreenshot({ variant }: { variant: ScreenshotVariant }) {
  const Screen = SCREENS[variant];
  return <Screen />;
}
