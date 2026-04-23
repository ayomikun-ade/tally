import { ImageResponse } from "next/og";

export const alt = "Tally — Send invoices that get paid.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        background: "#141625",
        color: "white",
        padding: "80px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          background: "#7C5DFA",
          borderRadius: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 48,
        }}
      >
        <svg
          width="56"
          height="54"
          viewBox="0 0 65 62"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16.9714 0L32.5 31.0571L48.0286 0C58.1393 5.50951 65 16.2321 65 28.5571C65 46.5064 50.4493 61.0571 32.5 61.0571C14.5507 61.0571 0 46.5064 0 28.5571C0 16.2321 6.86068 5.50951 16.9714 0Z"
            fill="white"
          />
        </svg>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: "-3px",
          marginBottom: 72,
          lineHeight: 1,
        }}
      >
        Send invoices that get paid.
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 32,
          color: "#DFE3FA",
          marginBottom: 56,
        }}
      >
        Draft, track, and settle invoices without the spreadsheet chaos.
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 24,
          fontWeight: 700,
          color: "#7C5DFA",
          padding: "12px 24px",
          background: "rgba(124, 93, 250, 0.12)",
          borderRadius: 999,
        }}
      >
        tallyyy.vercel.app
      </div>
    </div>,
    size,
  );
}
