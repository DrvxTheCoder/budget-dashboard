"use client";

import React, { useState } from "react";
import { Wallet, Clock, TrendingUp, Calendar } from "lucide-react";
import {
  KPICard,
  Navigation,
  OverviewView,
  ProgrammesView,
  DetailsView,
  CertificationsView,
} from "@/components";
import type { ViewType } from "@/components";
import {
  getTotalBudget,
  getTotalHeures,
  formatCurrency,
  formatMillions,
} from "@/lib/data";

export default function Dashboard() {
  const [selectedView, setSelectedView] = useState<ViewType>("overview");

  const totalBudget = getTotalBudget();
  const totalHeures = getTotalHeures();
  const coutParHeure = Math.round(totalBudget / totalHeures);

  const renderView = () => {
    switch (selectedView) {
      case "overview":
        return <OverviewView />;
      case "programmes":
        return <ProgrammesView />;
      case "details":
        return <DetailsView />;
      case "certifications":
        return <CertificationsView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            📊 Budget Prévisionnel Pédagogique
          </h1>
          <p className="text-slate-600">
            Tableau de bord analytique des dépenses par programme
          </p>
        </header>

        {/* Navigation */}
        <Navigation selectedView={selectedView} onViewChange={setSelectedView} />

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <KPICard
            title="Budget Total"
            value={formatMillions(totalBudget)}
            subtitle="FCFA"
            icon={<Wallet size={20} />}
          />
          <KPICard
            title="Programmes"
            value="5"
            subtitle="Licences, Masters, Certif."
            icon={<TrendingUp size={20} />}
            color="text-blue-600"
          />
          <KPICard
            title="Plus gros poste"
            value="Masters IA"
            subtitle="44% du budget"
            icon={<TrendingUp size={20} />}
            color="text-purple-600"
          />
          <KPICard
            title="Sessions"
            value="4"
            subtitle="Oct, Jan, Fév, Mai"
            icon={<Calendar size={20} />}
            color="text-green-600"
          />
        </div>

        {/* Main Content */}
        <main>{renderView()}</main>

        {/* Footer */}
        <footer className="mt-8 text-center text-slate-400 text-sm border-t border-slate-200 pt-6">
          <p>Budget Prévisionnel Pédagogique • Total: {formatCurrency(totalBudget)}</p>
          <p className="mt-1">
            {totalHeures.toLocaleString("fr-FR")} heures • Coût moyen:{" "}
            {formatCurrency(coutParHeure)}/heure
          </p>
        </footer>
      </div>
    </div>
  );
}
