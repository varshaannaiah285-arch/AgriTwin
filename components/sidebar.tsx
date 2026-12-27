"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  MapPin,
  Box,
  Sparkles,
  Droplets,
  Layers,
  Store,
  Mic,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sprout,
  SunMedium,
  Shield,
  Bell,
  Compass,
  HeartPulse,
  FlaskConical,
  MessageSquare,
  Carrot,
  X,
} from "lucide-react";
import { useTranslation } from "@/lib/i18n";

export type NavTab =
  | "overview"
  | "fields"
  | "twin3d"
  | "health"
  | "cropPlanner"
  | "vegetables"
  | "market"
  | "climate"
  | "soil"
  | "soilNutrition"
  | "irrigation"
  | "voice-agronomist"
  | "advisor"
  | "alerts"
  | "yield"
  | "research"
  | "security"
  | "settings";

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  alertCount: number;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({
  activeTab,
  onSelectTab,
  alertCount,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  // All 18 implemented AgriTwin AI modules grouped by workflow
  const navSections = [
    {
      heading: "Overview & Land",
      items: [
        { id: "overview" as NavTab, label: "Dashboard", icon: LayoutDashboard },
        { id: "fields" as NavTab, label: "My Farm", icon: MapPin },
        { id: "twin3d" as NavTab, label: "Digital Twin – 3D Land", icon: Box },
      ],
    },
    {
      heading: "Agronomic AI",
      items: [
        { id: "health" as NavTab, label: "AI Crop Health", icon: Sparkles },
        { id: "cropPlanner" as NavTab, label: "Crop Planner", icon: Compass },
        { id: "vegetables" as NavTab, label: "Vegetables & Horticulture", icon: Carrot },
        { id: "market" as NavTab, label: "Market Intelligence & Prices", icon: Store },
        { id: "climate" as NavTab, label: "Weather Intelligence", icon: SunMedium },
        { id: "soil" as NavTab, label: "Soil Analysis", icon: Layers },
        { id: "soilNutrition" as NavTab, label: "Soil & Nutrition", icon: HeartPulse },
        { id: "irrigation" as NavTab, label: "Irrigation Management", icon: Droplets },
      ],
    },
    {
      heading: "Intelligence & Tools",
      items: [
        { id: "voice-agronomist" as NavTab, label: "AI Farmer Assistant", icon: Mic },
        { id: "advisor" as NavTab, label: "AI Agronomist Chat", icon: MessageSquare },
        { id: "alerts" as NavTab, label: "Alerts & Warnings", icon: Bell },
        { id: "yield" as NavTab, label: "Reports & Analytics", icon: FileText },
        { id: "research" as NavTab, label: "Research & Validation", icon: FlaskConical },
        { id: "security" as NavTab, label: "Security Center", icon: Shield },
        { id: "settings" as NavTab, label: "Settings", icon: Settings },
      ],
    },
  ];

  const handleSelect = (tab: NavTab) => {
    onSelectTab(tab);
    onCloseMobile?.();
  };

  const renderContent = (collapsed: boolean, isMobileDrawer: boolean) => (
    <>
      <div className="flex-1 min-h-0 flex flex-col">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-1.5 py-2 mb-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#173D2B] text-[#A3E635] shadow-sm">
              <Sprout className="size-5 text-[#A3E635]" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-base font-black tracking-tight text-[#173D2B] truncate">
                    AgriTwin AI
                  </h2>
                  <span className="size-2 shrink-0 rounded-full bg-[#31D17C] animate-pulse" />
                </div>
                <p className="text-[0.62rem] text-[#68756A] font-bold uppercase tracking-wider truncate">
                  {t("Agricultural Intelligence")}
                </p>
              </div>
            )}
          </div>

          {isMobileDrawer ? (
            <button
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="flex size-8 items-center justify-center rounded-xl bg-white hover:bg-[#F2EDE2] text-[#68756A] hover:text-[#173D2B] border border-[#E5E1D6] transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>
          ) : (
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
              className="flex size-7 shrink-0 items-center justify-center rounded-xl bg-white hover:bg-[#F2EDE2] text-[#68756A] hover:text-[#173D2B] border border-[#E5E1D6] transition-colors cursor-pointer shadow-2xs"
            >
              {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
            </button>
          )}
        </div>

        {/* Scrollable Navigation Sections */}
        <nav className="flex-1 overflow-y-auto pr-1 space-y-4">
          {navSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              {!collapsed && (
                <div className="px-2.5 py-1 text-[0.65rem] font-black uppercase tracking-wider text-[#68756A]">
                  {t(section.heading)}
                </div>
              )}
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const showBadge = (item.id === "alerts" || item.id === "health") && alertCount > 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    title={collapsed ? t(item.label) : undefined}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-2xl font-bold transition-all cursor-pointer relative group ${
                      isActive
                        ? "bg-[#E4EBDD] text-[#173D2B] border border-[#A9B99B]/60 shadow-xs"
                        : "text-[#68756A] hover:bg-[#F2EDE2] hover:text-[#173D2B]"
                    }`}
                  >
                    <div className={`flex items-center gap-3 min-w-0 ${collapsed ? "mx-auto" : ""}`}>
                      <Icon
                        className={`size-4 shrink-0 transition-colors ${
                          isActive ? "text-[#173D2B]" : "text-[#68756A] group-hover:text-[#173D2B]"
                        }`}
                      />
                      {!collapsed && (
                        <span className="truncate">{t(item.label)}</span>
                      )}
                    </div>

                    {!collapsed && showBadge && item.id === "alerts" && (
                      <span className="px-2 py-0.5 rounded-full text-[0.65rem] font-black bg-[#173D2B] text-white shrink-0">
                        {alertCount}
                      </span>
                    )}

                    {/* Active Left Indicator Pip */}
                    {isActive && (
                      <span className="absolute left-1 top-2 bottom-2 w-1 rounded-full bg-[#173D2B]" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer System Status */}
      <div className="pt-3 mt-2 border-t border-[#E5E1D6] text-[0.7rem] text-[#68756A] shrink-0">
        {!collapsed ? (
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#173D2B] animate-pulse" />
              <span className="font-bold text-[#173D2B]">Twin Telemetry</span>
            </div>
            <span className="font-mono text-[#173D2B] text-[0.65rem] font-black bg-[#E4EBDD] px-2 py-0.5 rounded-md border border-[#A9B99B]/40">
              ONLINE
            </span>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="size-2 rounded-full bg-[#173D2B]" />
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`shrink-0 h-full border-r border-[#E5E1D6] bg-[#F8F4EB] text-[#20352A] flex-col justify-between p-3.5 transition-all duration-300 hidden md:flex z-30 select-none ${
          isCollapsed ? "w-20" : "w-68"
        }`}
      >
        {renderContent(isCollapsed, false)}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full border-r border-[#E5E1D6] bg-[#F8F4EB] text-[#20352A] flex flex-col justify-between p-3.5 shadow-xl select-none">
            {renderContent(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
