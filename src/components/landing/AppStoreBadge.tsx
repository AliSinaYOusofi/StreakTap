"use client";

import { useTheme } from "@once-ui-system/core";
import { FaApple } from "react-icons/fa";
import { appStoreUrl } from "@/resources";

type AppStoreBadgeProps = {
  theme?: "light" | "dark";
  href?: string;
};

export const AppStoreBadge = ({
  theme,
  href = appStoreUrl,
}: AppStoreBadgeProps) => {
  // Apple's badge is designed as either all-black (on light surfaces) or
  // all-white (on dark surfaces) — it must flip with the site's actual
  // resolved theme, not just default to light, or it disappears in dark mode.
  const { resolvedTheme } = useTheme();
  const isDark = (theme ?? resolvedTheme) === "dark";
  const bg = isDark ? "#FFFFFF" : "#000000";
  const fg = isDark ? "#000000" : "#FFFFFF";

  return (
    <a
      href={href}
      aria-label="Download on the App Store"
      target="_blank"
      rel="noopener noreferrer"
      className="streaktap-tap"
      style={{
        alignItems: "center",
        gap: "10px",
        padding: "10px 18px",
        height: "52px",
        background: bg,
        color: fg,
        borderRadius: "10px",
        textDecoration: "none",
        fontFamily: "var(--font-body), -apple-system, system-ui, sans-serif",
      }}
    >
      <FaApple
        aria-hidden="true"
        size={28}
        color={fg}
        // Apple's glyph sits optically low in its bounding box; nudge up so it
        // centers against the two-line text block like the official badge.
        style={{ marginTop: "-3px", flexShrink: 0 }}
      />
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <span style={{ fontSize: "10px", opacity: 0.85 }}>Download on the</span>
        <span style={{ fontSize: "19px", fontWeight: 600, marginTop: "2px" }}>
          App Store
        </span>
      </span>
    </a>
  );
};
