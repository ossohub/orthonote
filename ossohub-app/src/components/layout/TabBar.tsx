"use client";

import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { NavTone } from "@/lib/navigation";

export type TabItem = {
  id: string;
  label: ReactNode;
  disabled?: boolean;
};

const SELECTED: Record<NavTone, string> = {
  cyan: "border-[#38D5E0]/50 bg-[#38D5E0]/15 text-[#7FE7EE]",
  bone: "border-[#EADFC8]/40 bg-[#EADFC8]/10 text-[#EADFC8]",
  sky: "border-[#60A5FA]/45 bg-[#60A5FA]/10 text-[#93C5FD]",
  green: "border-[#10B981]/50 bg-[#10B981]/15 text-[#6EE7B7]",
  red: "border-[#EF4444]/45 bg-[#EF4444]/10 text-[#FCA5A5]",
};

const IDLE = "border-[var(--line)] text-[#A3B1C6] hover:border-white/20 hover:text-white";

export function tabElementIds(baseId: string, tabId: string) {
  return {
    tabId: `${baseId}-tab-${tabId}`,
    panelId: `${baseId}-panel-${tabId}`,
  };
}

export function TabBar({
  tabs,
  value,
  onValueChange,
  label,
  tone = "cyan",
  id,
  className,
}: {
  tabs: TabItem[];
  value: string;
  onValueChange: (id: string) => void;
  /** Nome acessível do tablist. */
  label: string;
  tone?: NavTone;
  id?: string;
  className?: string;
}) {
  const autoId = useId();
  const baseId = id ?? autoId;
  const listRef = useRef<HTMLDivElement>(null);

  const enabled = tabs.filter((tab) => !tab.disabled);

  const move = (event: KeyboardEvent<HTMLButtonElement>, currentId: string) => {
    const index = enabled.findIndex((tab) => tab.id === currentId);
    if (index < 0) return;
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % enabled.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + enabled.length) % enabled.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = enabled.length - 1;
    else return;
    event.preventDefault();
    const target = enabled[next];
    if (!target) return;
    onValueChange(target.id);
    const ids = tabElementIds(baseId, target.id);
    const button = listRef.current?.querySelector<HTMLButtonElement>(`#${CSS.escape(ids.tabId)}`);
    button?.focus();
    button?.scrollIntoView({ inline: "nearest", block: "nearest" });
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      aria-orientation="horizontal"
      className={cn(
        "flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {tabs.map((tab) => {
        const selected = tab.id === value;
        const ids = tabElementIds(baseId, tab.id);
        return (
          <button
            key={tab.id}
            id={ids.tabId}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={ids.panelId}
            tabIndex={selected ? 0 : -1}
            disabled={tab.disabled}
            onClick={() => onValueChange(tab.id)}
            onKeyDown={(event) => move(event, tab.id)}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D5E0]",
              "disabled:cursor-not-allowed disabled:opacity-40",
              selected ? SELECTED[tone] : IDLE,
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({
  baseId,
  tabId,
  active,
  children,
  className,
}: {
  baseId: string;
  tabId: string;
  active: boolean;
  children: ReactNode;
  className?: string;
}) {
  const ids = tabElementIds(baseId, tabId);
  return (
    <div
      role="tabpanel"
      id={ids.panelId}
      aria-labelledby={ids.tabId}
      hidden={!active}
      tabIndex={0}
      className={cn("min-w-0 focus-visible:outline-none", className)}
    >
      {children}
    </div>
  );
}
