"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";
import { ui, type Lang } from "@/content/ui";
import { site } from "@/content/home";

export function CopyEmail({ lang, variant }: { lang: Lang; variant: "button" | "link" }) {
  const t = ui[lang];
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const done = () => {
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  const fallback = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = site.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    } catch {
      /* ignore */
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      done();
    } catch {
      fallback();
    }
  };

  const size = variant === "button" ? 20 : 16;
  const icon = copied ? <CheckIcon size={size} /> : <CopyIcon size={size} />;

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={copy}
        aria-label={t.copyLabel}
        className="cursor-pointer break-words border-0 bg-transparent py-2.5 text-left text-inherit hover:underline"
      >
        {site.email}
        <span className="ml-2 inline-flex align-middle text-fog">{icon}</span>
        <span className="sr-only" role="status">{copied ? t.copied : ""}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={t.copyLabel}
      className="inline-flex max-w-full cursor-pointer flex-wrap items-center gap-3 rounded-lg border-0 bg-white px-4 py-3.5 text-left font-semibold text-ink sm:px-[26px]"
    >
      <span className="min-w-0 wrap-anywhere">{site.email}</span>
      <span className="inline-flex items-center">{icon}</span>
      <span className="sr-only" role="status">{copied ? t.copied : ""}</span>
    </button>
  );
}
