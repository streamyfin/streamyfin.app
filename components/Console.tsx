"use client";

import { useEffect } from "react";

let shown = false;

export default function Console() {
  useEffect(() => {
    if (shown) return;
    shown = true;

    console.log(
      "%cstreamyfin.\n" +
      "%cFREE, OPEN SOURCE, ALWAYS.\n\n" +
      "%cBuffering    0%  ░░░░░░░░░░░░░░░░░░░░\n" +
      "Paywalls      0  ░░░░░░░░░░░░░░░░░░░░\n" +
      "%cCommunity  100%  ████████████████████\n\n" +
      "%cCuriosity is a good starting point!\n" +
      "https://github.com/streamyfin/streamyfin/blob/develop/CONTRIBUTING.md",
      "color:#9334e9;font-size:36px;font-weight:bold;",
      "font-size:10px;letter-spacing:2px;",
      "font-family:monospace;font-size:12px;",
      "color:#9334e9;font-family:monospace;font-size:12px;",
      "font-size:12px;"
    );
  }, []);

  return null;
}
