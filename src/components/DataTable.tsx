"use client";

import React from "react";
import { formatCurrency } from "@/lib/data";

interface ProgrammeTableProps {
  data: Array<{
    name: string;
    value: number;
    color: string;
    heures: number;
  }>;
  totalBudget: number;
}

export const ProgrammeTable: React.FC<ProgrammeTableProps> = ({
  data,
  totalBudget,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="text-left py-3 px-4 font-semibold text-slate-700">
              Programme
            </th>
            <th className="text-right py-3 px-4 font-semibold text-slate-700">
              Montant
            </th>
            <th className="text-right py-3 px-4 font-semibold text-slate-700">
              % du Total
            </th>
            <th className="text-left py-3 px-4 font-semibold text-slate-700">
              Indicateur
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              className="border-b border-slate-100 hover:bg-slate-50"
            >
              <td className="py-3 px-4 flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </td>
              <td className="text-right py-3 px-4 font-mono">
                {formatCurrency(item.value)}
              </td>
              <td className="text-right py-3 px-4">
                {((item.value / totalBudget) * 100).toFixed(1)}%
              </td>
              <td className="py-3 px-4">
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${(item.value / totalBudget) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </td>
            </tr>
          ))}
          <tr className="bg-slate-50 font-semibold">
            <td className="py-3 px-4">TOTAL</td>
            <td className="text-right py-3 px-4 font-mono">
              {formatCurrency(totalBudget)}
            </td>
            <td className="text-right py-3 px-4">100%</td>
            <td />
          </tr>
        </tbody>
      </table>
    </div>
  );
};

interface CertificationCardProps {
  data: Array<{
    name: string;
    heures: number;
    montant: number;
    color: string;
  }>;
}

export const CertificationCards: React.FC<CertificationCardProps> = ({
  data,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {data.map((cert, index) => (
        <div
          key={index}
          className="p-4 rounded-lg border-2"
          style={{
            borderColor: cert.color + "40",
            backgroundColor: cert.color + "10",
          }}
        >
          <p className="font-bold text-lg" style={{ color: cert.color }}>
            {cert.name}
          </p>
          <p className="text-2xl font-bold text-slate-800 mt-2">
            {(cert.montant / 1000000).toFixed(1)}M
          </p>
          <p className="text-sm text-slate-500">{cert.heures} heures</p>
          <p className="text-xs text-slate-400 mt-1">10 000 FCFA/heure</p>
        </div>
      ))}
    </div>
  );
};
