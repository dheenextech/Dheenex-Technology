import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Share card size for Open Graph and X (Twitter). */
export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Branded 1200×630 share image (made at build time): logo, page heading, a short line and the website address.
 * Used by the opengraph-image / twitter-image files of the service pages.
 */
export async function shareImage({ title, subtitle, accent = ["#2563eb", "#22d3ee"] }) {
  const logo = await readFile(join(process.cwd(), "public/dheenex-technology-logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#0b1a3d", color: "#fff", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", top: -160, right: -160, width: 560, height: 560, borderRadius: 9999, background: `linear-gradient(135deg, ${accent[0]}, ${accent[1]})`, opacity: 0.45 }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={370} height={69} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 960 }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#bfdbfe", maxWidth: 940 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div style={{ display: "flex", padding: "12px 28px", borderRadius: 16, background: "#facc15", color: "#0b1a3d", fontWeight: 800 }}>Get a free quote</div>
          <div style={{ color: "#93c5fd" }}>www.dheenex.com</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

/** Tailwind accent gradients of data/services.js as colours the image can use. */
export const ACCENT_COLOURS = {
  "web-development": ["#2563eb", "#06b6d4"],
  "digital-solutions": ["#7c3aed", "#d946ef"],
  "app-development": ["#059669", "#14b8a6"],
  "it-solutions": ["#f59e0b", "#f97316"],
};
