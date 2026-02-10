"use client";

import React from "react";
import { BarChart3, GraduationCap, ClipboardList, Award } from "lucide-react";

type ViewType = "overview" | "programmes" | "details" | "certifications";

interface NavigationProps {
  selectedView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const navItems: { key: ViewType; label: string; icon: React.ReactNode }[] = [
  { key: "overview", label: "Vue Globale", icon: <BarChart3 size={18} /> },
  { key: "programmes", label: "Programmes", icon: <GraduationCap size={18} /> },
  { key: "details", label: "Détails", icon: <ClipboardList size={18} /> },
  { key: "certifications", label: "Certifications", icon: <Award size={18} /> },
];

export const Navigation: React.FC<NavigationProps> = ({
  selectedView,
  onViewChange,
}) => {
  return (
    <nav className="flex gap-2 mb-6 flex-wrap">
      {navItems.map((item) => (
        <button
          key={item.key}
          onClick={() => onViewChange(item.key)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            selectedView === item.key
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          {item.icon}
          {item.label}
        </button>
      ))}
    </nav>
  );
};

export type { ViewType };
