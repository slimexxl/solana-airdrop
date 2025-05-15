import type { Metadata } from "next";
import "./globals.css";
import ScriptLoader from "./ScriptLoader";

export const metadata: Metadata = {
  title: "Solana Airdrop",
  description: "Solana Airdrop distributor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <ScriptLoader />
      </body>
    </html>
  );
}
