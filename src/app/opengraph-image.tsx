import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const runtime = "edge";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fraunces = await fetch(
    "https://fonts.gstatic.com/s/fraunces/v31/6a80OKrKriMiZAtPBcPUuA.ttf",
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF8F4",
          padding: "80px",
        }}
      >
        <div
          style={{
            width: 80,
            height: 4,
            backgroundColor: "#5E8D7C",
            marginBottom: 48,
            borderRadius: 2,
          }}
        />
        <div
          style={{
            fontFamily: "Fraunces",
            fontSize: 96,
            fontWeight: 400,
            color: "#1C2321",
            letterSpacing: "-0.02em",
          }}
        >
          {SITE_NAME}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 32,
            color: "#55625D",
            textAlign: "center",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          {SITE_TAGLINE}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Fraunces",
          data: fraunces,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
