import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const avatar = await readFile(join(process.cwd(), "public/avatar.jpeg"));
const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 64,
        padding: 80,
        background: "#fbf7f2",
        color: "#1c1917",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img only */}
      <img
        src={avatarSrc}
        width={360}
        height={360}
        style={{ borderRadius: 48 }}
        alt=""
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#b5371b", marginTop: 12 }}>
          {`${profile.role} @ ${profile.company}`}
        </div>
        <div style={{ fontSize: 30, color: "#6b625b", marginTop: 28 }}>
          {"<50 ms credit decisions · +20% sales lift"}
        </div>
      </div>
    </div>,
    size,
  );
}
