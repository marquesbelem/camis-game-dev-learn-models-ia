"use client";

import React, { useState } from "react";
import { HeaderHUD } from "@/components/HeaderHUD";
import { AppTab, BottomNav } from "@/components/BottomNav";
import { CodexView } from "@/components/CodexView";
import { SimulatorView } from "@/components/SimulatorView";
import { CommunityView } from "@/components/CommunityView";
import { FooterSignature } from "@/components/FooterSignature";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<AppTab>("models");

  return (
    <div className="flex min-h-screen flex-col">
      <HeaderHUD />

      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-3 pt-5 sm:px-6">
        {activeTab === "models" && <CodexView mode="models" />}
        {activeTab === "concepts" && <CodexView mode="concepts" />}
        {activeTab === "simulator" && <SimulatorView />}
        {activeTab === "community" && <CommunityView />}
      </main>

      <FooterSignature onNavigate={setActiveTab} />
    </div>
  );
}
