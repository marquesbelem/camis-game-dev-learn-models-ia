"use client";

import React from "react";

export function GameStageBackground() {
  return (
    <div aria-hidden="true" className="camis-stage-bg">
      <div
        className="camis-orb -top-32 -left-24 h-[420px] w-[420px]"
        style={{ backgroundColor: "var(--tier-secondary)" }}
      />
      <div
        className="camis-orb -right-24 -bottom-28 h-[380px] w-[380px]"
        style={{ backgroundColor: "var(--tier-tertiary)" }}
      />
      <div
        className="camis-orb top-[38%] left-[52%] h-[320px] w-[320px]"
        style={{ backgroundColor: "var(--accent)" }}
      />
      <div className="camis-grid-horizon" />
    </div>
  );
}
