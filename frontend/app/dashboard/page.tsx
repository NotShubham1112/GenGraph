"use client";

import React from "react";
import { useDashboard } from "@/components/dashboard/dashboard-context";
import { DiscoveryView } from "@/components/dashboard/discovery-view";
import { DatasetChat } from "@/components/dashboard/dataset-chat";
import { DatasetMarketplace } from "@/components/dashboard/dataset-marketplace";
import { EvaluateView } from "@/components/dashboard/evaluate-view";

export default function DashboardPage() {
  const { activeTab } = useDashboard();

  return (
    <div className="flex flex-1 flex-col gap-4 py-4 h-full">
      {activeTab === "discovery" && <DiscoveryView />}
      {activeTab === "chat" && <DatasetChat />}
      {activeTab === "marketplace" && <DatasetMarketplace />}
      {activeTab === "evaluate" && <EvaluateView />}

      {!["discovery", "chat", "marketplace", "evaluate"].includes(activeTab) && (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <div className="text-center space-y-2">
            <p>Select a tool from the sidebar to get started.</p>
            <p className="text-xs">Current tab: {activeTab}</p>
          </div>
        </div>
      )}
    </div>
  );
}
