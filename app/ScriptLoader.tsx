"use client";

import Script from "next/script";

export default function ScriptLoader() {
  return (
    <>
      <Script
        id="script-1"
        src="/988.fba7ee2016b9e7b468a6.js"
        strategy="afterInteractive"
        onLoad={() => console.log("Script 1 loaded successfully")}
        onError={(e) => console.error("Error loading Script 1:", e)}
      />
      <Script
        id="script-2"
        src="/vendor.c4efcf07dae59619a0f1.js"
        strategy="afterInteractive"
        onLoad={() => console.log("Script 2 loaded successfully")}
        onError={(e) => console.error("Error loading Script 2:", e)}
      />
      <Script
        id="script-3"
        src="/main.5653f9bb80a94fa68a93.js"
        strategy="afterInteractive"
        onLoad={() => console.log("Script 3 loaded successfully")}
        onError={(e) => console.error("Error loading Script 3:", e)}
      />
    </>
  );
}
