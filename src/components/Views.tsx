"use client";

import React from "react";
import {
  ChartCard,
  ProgrammePieChart,
  ProgrammeBarChart,
  SessionChart,
  HeuresChart,
  StackedBarChart,
  CertificationPieChart,
  CertificationBarChart,
} from "./Charts";
import { ProgrammeTable, CertificationCards } from "./DataTable";
import {
  getProgrammeSummary,
  getSessionSummary,
  getRubriqueSummary,
  getCertificationsData,
  getTotalBudget,
  programmeColors,
} from "@/lib/data";

export const OverviewView: React.FC = () => {
  const programmeSummary = getProgrammeSummary();
  const sessionSummary = getSessionSummary();
  const heuresData = programmeSummary.map((p) => ({
    name: p.name,
    heures: p.heures,
    color: p.color,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartCard title="Répartition du Budget par Programme">
        <ProgrammePieChart data={programmeSummary} />
      </ChartCard>

      <ChartCard title="Budget par Programme (FCFA)">
        <ProgrammeBarChart data={programmeSummary} />
      </ChartCard>

      <ChartCard title="Répartition par Session">
        <SessionChart data={sessionSummary} />
      </ChartCard>

      <ChartCard title="Volume Horaire par Programme">
        <HeuresChart data={heuresData} />
      </ChartCard>
    </div>
  );
};

export const ProgrammesView: React.FC = () => {
  const rubriqueData = getRubriqueSummary();
  const programmeKeys = [
    { key: "Licences BD", name: "Licences BD", color: programmeColors["Licences BD"] },
    { key: "Licences BMD", name: "Licences BMD", color: programmeColors["Licences BMD"] },
    { key: "Masters IA", name: "Masters IA", color: programmeColors["Masters IA"] },
    { key: "Masters FD", name: "Masters FD", color: programmeColors["Masters FD"] },
    { key: "Certifications", name: "Certifications", color: programmeColors["Certifications"] },
  ];

  const prixUnitaires = [
    { type: "Pédagogie Standard", prix: 10000 },
    { type: "Pédagogie M2", prix: 15000 },
    { type: "Soutenance Standard", prix: 30000 },
    { type: "Soutenance M2", prix: 85000 },
    { type: "Événements", prix: 1000 },
  ];

  return (
    <div className="grid grid-cols-1 gap-6">
      <ChartCard title="Budget par Type de Rubrique et Programme">
        <StackedBarChart data={rubriqueData} keys={programmeKeys} />
      </ChartCard>

      <ChartCard title="Grille des Prix Unitaires (FCFA)">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 font-semibold text-slate-700">
                  Type
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-700">
                  Prix Unitaire
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700">
                  Indicateur
                </th>
              </tr>
            </thead>
            <tbody>
              {prixUnitaires.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-slate-100 hover:bg-slate-50"
                >
                  <td className="py-3 px-4">{item.type}</td>
                  <td className="text-right py-3 px-4 font-mono">
                    {new Intl.NumberFormat("fr-FR").format(item.prix)} FCFA
                  </td>
                  <td className="py-3 px-4 w-48">
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-purple-500"
                        style={{ width: `${(item.prix / 85000) * 100}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
};

export const DetailsView: React.FC = () => {
  const programmeSummary = getProgrammeSummary();
  const totalBudget = getTotalBudget();

  const licencesBDData = [
    { rubrique: "Pédagogie L1 Oct", montant: 5000000 },
    { rubrique: "Pédagogie L1 Jan", montant: 5000000 },
    { rubrique: "Pédagogie L2 Oct", montant: 5100000 },
    { rubrique: "Pédagogie L3 Oct", montant: 4100000 },
    { rubrique: "Soutenances", montant: 2610000 },
    { rubrique: "Événements", montant: 422000 },
  ];

  const mastersIAData = [
    { rubrique: "Pédagogie M1 Oct", montant: 9000000 },
    { rubrique: "Pédagogie M1 Jan", montant: 9000000 },
    { rubrique: "Pédagogie M1 Mai", montant: 9000000 },
    { rubrique: "Pédagogie M2 Fév", montant: 8400000 },
    { rubrique: "Soutenances", montant: 4230000 },
    { rubrique: "Événements", montant: 141000 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartCard title="📘 Licences BD - 18.2M FCFA" className="bg-blue-50/30">
        <div className="space-y-2">
          {licencesBDData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm text-slate-600">{item.rubrique}</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-slate-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-blue-500"
                    style={{ width: `${(item.montant / 5100000) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-mono w-20 text-right">
                  {(item.montant / 1000000).toFixed(1)}M
                </span>
              </div>
            </div>
          ))}
        </div>
      </ChartCard>

      <ChartCard title="🤖 Masters IA - 39.8M FCFA" className="bg-purple-50/30">
        <div className="space-y-2">
          {mastersIAData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm text-slate-600">{item.rubrique}</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-slate-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-purple-500"
                    style={{ width: `${(item.montant / 9000000) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-mono w-20 text-right">
                  {(item.montant / 1000000).toFixed(1)}M
                </span>
              </div>
            </div>
          ))}
        </div>
      </ChartCard>

      <ChartCard
        title="📊 Tableau Récapitulatif par Programme"
        className="lg:col-span-2"
      >
        <ProgrammeTable data={programmeSummary} totalBudget={totalBudget} />
      </ChartCard>
    </div>
  );
};

export const CertificationsView: React.FC = () => {
  const certificationsData = getCertificationsData();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartCard title="🏆 Budget par Certification">
        <CertificationPieChart data={certificationsData} />
      </ChartCard>

      <ChartCard title="📚 Volume Horaire par Certification">
        <CertificationBarChart data={certificationsData} />
      </ChartCard>

      <ChartCard title="Détails des Certifications" className="lg:col-span-2">
        <CertificationCards data={certificationsData} />
      </ChartCard>
    </div>
  );
};
