"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
} from "recharts";
import { formatCurrency, formatMillions } from "@/lib/data";

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  children,
  className = "",
}) => {
  return (
    <div
      className={`bg-white rounded-xl p-6 shadow-sm border border-slate-100 ${className}`}
    >
      <h3 className="text-lg font-semibold text-slate-800 mb-4">{title}</h3>
      {children}
    </div>
  );
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  label?: string;
}

export const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-800">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

interface ProgrammePieChartProps {
  data: Array<{ name: string; value: number; color: string }>;
}

export const ProgrammePieChart: React.FC<ProgrammePieChartProps> = ({
  data,
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={3}
          dataKey="value"
          label={({ name, percent }) =>
            `${name} (${(percent * 100).toFixed(0)}%)`
          }
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => formatCurrency(value)} />
      </PieChart>
    </ResponsiveContainer>
  );
};

interface ProgrammeBarChartProps {
  data: Array<{ name: string; value: number; color: string }>;
}

export const ProgrammeBarChart: React.FC<ProgrammeBarChartProps> = ({
  data,
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis type="number" tickFormatter={formatMillions} />
        <YAxis
          type="category"
          dataKey="name"
          width={100}
          tick={{ fontSize: 12 }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

interface SessionChartProps {
  data: Array<{ session: string; montant: number }>;
}

export const SessionChart: React.FC<SessionChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="session" />
        <YAxis tickFormatter={formatMillions} />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="montant"
          fill="#3B82F6"
          fillOpacity={0.2}
          stroke="#3B82F6"
          name="Montant"
        />
        <Bar dataKey="montant" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Montant" />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

interface HeuresChartProps {
  data: Array<{ name: string; heures: number; color: string }>;
}

export const HeuresChart: React.FC<HeuresChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
        <YAxis />
        <Tooltip />
        <Bar dataKey="heures" fill="#10B981" radius={[4, 4, 0, 0]} name="Heures" />
      </BarChart>
    </ResponsiveContainer>
  );
};

interface StackedBarChartProps {
  data: Array<Record<string, string | number>>;
  keys: Array<{ key: string; name: string; color: string }>;
}

export const StackedBarChart: React.FC<StackedBarChartProps> = ({
  data,
  keys,
}) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="name" />
        <YAxis tickFormatter={formatMillions} />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        {keys.map((item) => (
          <Bar
            key={item.key}
            dataKey={item.key}
            name={item.name}
            fill={item.color}
            stackId="a"
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};

interface CertificationPieChartProps {
  data: Array<{ name: string; montant: number; color: string }>;
}

export const CertificationPieChart: React.FC<CertificationPieChartProps> = ({
  data,
}) => {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          paddingAngle={3}
          dataKey="montant"
          label={({ name, percent }) =>
            `${name} (${(percent * 100).toFixed(0)}%)`
          }
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => formatCurrency(value)} />
      </PieChart>
    </ResponsiveContainer>
  );
};

interface CertificationBarChartProps {
  data: Array<{ name: string; heures: number; color: string }>;
}

export const CertificationBarChart: React.FC<CertificationBarChartProps> = ({
  data,
}) => {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="heures" name="Heures" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
