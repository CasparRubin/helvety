import { ImageResponse } from "next/og";

import { COMPANY } from "@/lib/config";

export const alt = `${COMPANY.shortName} - ${COMPANY.description}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#fafafa",
        color: "#171717",
        padding: "72px 84px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        borderTop: "10px solid #dc2626",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "8px",
              backgroundColor: "#dc2626",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            H
          </div>
          <span
            style={{
              fontSize: "34px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {COMPANY.shortName}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "20px",
            color: "#525252",
            border: "1px solid #e5e5e5",
            borderRadius: "999px",
            padding: "8px 20px",
            backgroundColor: "#ffffff",
          }}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "999px",
              backgroundColor: "#dc2626",
            }}
          />
          <span>{`Made in ${COMPANY.country}`}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "960px",
        }}
      >
        <div
          style={{
            fontSize: "54px",
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
          }}
        >
          Open-source software, engineered in Switzerland.
        </div>
        <div
          style={{
            fontSize: "26px",
            color: "#525252",
            lineHeight: 1.4,
          }}
        >
          {`${COMPANY.description}.`}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #e5e5e5",
          paddingTop: "24px",
          fontSize: "20px",
          color: "#525252",
        }}
      >
        <span>{COMPANY.valuesTagline}</span>
        <span>helvety.com</span>
      </div>
    </div>,
    size
  );
}
