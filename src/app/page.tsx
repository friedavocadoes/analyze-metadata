"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [ipDatax, setIpDatax] = useState<any>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    let canvasFingerprint = "";

    if (ctx) {
      ctx.textBaseline = "top";
      ctx.font = "14px Arial";
      ctx.fillText("Browser Privacy Test", 2, 2);

      canvasFingerprint = btoa(canvas.toDataURL()).slice(0, 100);
    }

    const glCanvas = document.createElement("canvas");
    const gl = glCanvas.getContext("webgl");

    let webglVendor = "";
    let webglRenderer = "";

    if (gl) {
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");

      if (debugInfo) {
        webglVendor = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);

        webglRenderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      }
    }

    setData({
      userAgent: navigator.userAgent,
      language: navigator.language,
      languages: navigator.languages,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screenWidth: screen.width,
      screenHeight: screen.height,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      platform: navigator.platform,
      cpuCores: navigator.hardwareConcurrency,
      memory: (navigator as any).deviceMemory,
      touchSupport: "ontouchstart" in window,
      cookiesEnabled: navigator.cookieEnabled,
      canvasFingerprint,
      webglVendor,
      webglRenderer,
    });
  }, []);

  useEffect(() => {
    (async () => {
      const ipRes = await fetch("/api/ip");
      const ipData = await ipRes.json();

      setIpDatax(ipData);
    })();
  }, []);

  return (
    <main style={{ padding: 40 }}>
      <h1>Browser Privacy Test Lab</h1>

      <pre>{JSON.stringify(data, null, 2)}</pre>
      <pre>{JSON.stringify(ipDatax, null, 2)}</pre>
    </main>
  );
}
