"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import WaitlistForm from "@/components/waitlist/WaitlistForm";

export default function ComingSoonModal({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    // showModal() gives us the focus trap, Escape to close and the top layer.
    if (!ref.current?.open) ref.current?.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Portalled to <body> so parent styles (CTA link overrides, text colour) don't leak in.
  return createPortal(
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // A click on the dialog element itself means the backdrop was clicked.
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-line bg-ivory p-0 text-left shadow-lift backdrop:bg-espresso/50 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-7 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-espresso-soft transition-colors hover:bg-espresso/[0.06] hover:text-espresso"
        >
          <X className="h-4 w-4" />
        </button>
        <p className="eyebrow">Coming soon</p>
        <h2 id={titleId} className="mt-3 pr-8 font-serif text-3xl text-espresso">
          The app is on its way.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-espresso-soft">
          Leave your email to join the waitlist and we&apos;ll let you know when
          Deen in Dunya is ready to download.
        </p>
        <WaitlistForm className="mt-5" />
      </div>
    </dialog>,
    document.body,
  );
}
