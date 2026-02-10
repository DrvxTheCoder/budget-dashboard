export interface BudgetItem {
  programme: string;
  categorie: string;
  niveau: string;
  session: string;
  rubrique: string;
  heures: number;
  prixUnitaire: number;
  montant: number;
}

export interface ProgrammeSummary {
  name: string;
  value: number;
  color: string;
  heures: number;
}

export interface SessionSummary {
  session: string;
  montant: number;
}

export interface CertificationData {
  name: string;
  heures: number;
  montant: number;
  color: string;
}

export const budgetData: BudgetItem[] = [
  // Licences BD
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 1", session: "Octobre", rubrique: "Pédagogie", heures: 500, prixUnitaire: 10000, montant: 5000000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 1", session: "Octobre", rubrique: "Soutenance", heures: 33, prixUnitaire: 30000, montant: 990000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 1", session: "Octobre", rubrique: "Événements", heures: 33, prixUnitaire: 1500, montant: 49500 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 1", session: "Janvier", rubrique: "Pédagogie", heures: 500, prixUnitaire: 10000, montant: 5000000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 1", session: "Janvier", rubrique: "Soutenance", heures: 26, prixUnitaire: 30000, montant: 780000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 1", session: "Janvier", rubrique: "Événements", heures: 26, prixUnitaire: 1500, montant: 39000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 2", session: "Octobre", rubrique: "Pédagogie", heures: 510, prixUnitaire: 10000, montant: 5100000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 2", session: "Octobre", rubrique: "Soutenance", heures: 41, prixUnitaire: 1500, montant: 61500 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 2", session: "Octobre", rubrique: "Événements", heures: 41, prixUnitaire: 30000, montant: 1230000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 3", session: "Octobre", rubrique: "Pédagogie", heures: 410, prixUnitaire: 10000, montant: 4100000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 3", session: "Octobre", rubrique: "Soutenance", heures: 28, prixUnitaire: 30000, montant: 840000 },
  { programme: "Licences BD", categorie: "Licence", niveau: "Licence 3", session: "Octobre", rubrique: "Événements", heures: 28, prixUnitaire: 1500, montant: 42000 },
  // Licences BMD
  { programme: "Licences BMD", categorie: "Licence", niveau: "Licence 1", session: "Octobre", rubrique: "Pédagogie", heures: 470, prixUnitaire: 10000, montant: 4700000 },
  { programme: "Licences BMD", categorie: "Licence", niveau: "Licence 1", session: "Octobre", rubrique: "Événements", heures: 2, prixUnitaire: 1000, montant: 2000 },
  { programme: "Licences BMD", categorie: "Licence", niveau: "Licence 1", session: "Janvier", rubrique: "Pédagogie", heures: 470, prixUnitaire: 10000, montant: 4700000 },
  { programme: "Licences BMD", categorie: "Licence", niveau: "Licence 1", session: "Janvier", rubrique: "Soutenance", heures: 6, prixUnitaire: 1000, montant: 6000 },
  // Masters IA
  { programme: "Masters IA", categorie: "Master", niveau: "Master 1", session: "Octobre", rubrique: "Pédagogie", heures: 900, prixUnitaire: 10000, montant: 9000000 },
  { programme: "Masters IA", categorie: "Master", niveau: "Master 1", session: "Octobre", rubrique: "Soutenance", heures: 70, prixUnitaire: 30000, montant: 2100000 },
  { programme: "Masters IA", categorie: "Master", niveau: "Master 1", session: "Octobre", rubrique: "Événements", heures: 70, prixUnitaire: 1000, montant: 70000 },
  { programme: "Masters IA", categorie: "Master", niveau: "Master 1", session: "Janvier", rubrique: "Pédagogie", heures: 900, prixUnitaire: 10000, montant: 9000000 },
  { programme: "Masters IA", categorie: "Master", niveau: "Master 1", session: "Janvier", rubrique: "Soutenance", heures: 71, prixUnitaire: 30000, montant: 2130000 },
  { programme: "Masters IA", categorie: "Master", niveau: "Master 1", session: "Janvier", rubrique: "Événements", heures: 71, prixUnitaire: 1000, montant: 71000 },
  { programme: "Masters IA", categorie: "Master", niveau: "Master 1", session: "Mai", rubrique: "Pédagogie", heures: 900, prixUnitaire: 10000, montant: 9000000 },
  { programme: "Masters IA", categorie: "Master", niveau: "Master 2", session: "Février", rubrique: "Pédagogie", heures: 560, prixUnitaire: 15000, montant: 8400000 },
  // Masters FD
  { programme: "Masters FD", categorie: "Master", niveau: "Master 1", session: "Octobre", rubrique: "Pédagogie", heures: 490, prixUnitaire: 10000, montant: 4900000 },
  { programme: "Masters FD", categorie: "Master", niveau: "Master 1", session: "Octobre", rubrique: "Événements", heures: 25, prixUnitaire: 1000, montant: 25000 },
  { programme: "Masters FD", categorie: "Master", niveau: "Master 1", session: "Janvier", rubrique: "Pédagogie", heures: 490, prixUnitaire: 10000, montant: 4900000 },
  { programme: "Masters FD", categorie: "Master", niveau: "Master 1", session: "Janvier", rubrique: "Événements", heures: 16, prixUnitaire: 1000, montant: 16000 },
  { programme: "Masters FD", categorie: "Master", niveau: "Master 2", session: "Février", rubrique: "Soutenance", heures: 20, prixUnitaire: 85000, montant: 1700000 },
  { programme: "Masters FD", categorie: "Master", niveau: "Master 2", session: "Février", rubrique: "Événements", heures: 20, prixUnitaire: 1500, montant: 30000 },
  // Certifications
  { programme: "Certifications", categorie: "Certification", niveau: "DSI", session: "Annuel", rubrique: "Pédagogie", heures: 456, prixUnitaire: 10000, montant: 4560000 },
  { programme: "Certifications", categorie: "Certification", niveau: "DAMA", session: "Annuel", rubrique: "Pédagogie", heures: 240, prixUnitaire: 10000, montant: 2400000 },
  { programme: "Certifications", categorie: "Certification", niveau: "Pybasics", session: "Annuel", rubrique: "Pédagogie", heures: 60, prixUnitaire: 10000, montant: 600000 },
  { programme: "Certifications", categorie: "Certification", niveau: "FSW", session: "Annuel", rubrique: "Pédagogie", heures: 360, prixUnitaire: 10000, montant: 3600000 },
];

export const programmeColors: Record<string, string> = {
  "Licences BD": "#3B82F6",
  "Licences BMD": "#10B981",
  "Masters IA": "#8B5CF6",
  "Masters FD": "#F59E0B",
  "Certifications": "#EF4444",
};

export const getProgrammeSummary = (): ProgrammeSummary[] => {
  const summary: Record<string, { value: number; heures: number }> = {};
  
  budgetData.forEach((item) => {
    if (!summary[item.programme]) {
      summary[item.programme] = { value: 0, heures: 0 };
    }
    summary[item.programme].value += item.montant;
    summary[item.programme].heures += item.heures;
  });

  return Object.entries(summary).map(([name, data]) => ({
    name,
    value: data.value,
    heures: data.heures,
    color: programmeColors[name] || "#6B7280",
  }));
};

export const getSessionSummary = (): SessionSummary[] => {
  const summary: Record<string, number> = {};
  
  budgetData.forEach((item) => {
    if (!summary[item.session]) {
      summary[item.session] = 0;
    }
    summary[item.session] += item.montant;
  });

  const sessionOrder = ["Octobre", "Janvier", "Février", "Mai", "Annuel"];
  return sessionOrder
    .filter((session) => summary[session])
    .map((session) => ({
      session,
      montant: summary[session],
    }));
};

export const getRubriqueSummary = () => {
  const summary: Record<string, Record<string, number>> = {
    "Pédagogie": {},
    "Soutenance": {},
    "Événements": {},
  };

  budgetData.forEach((item) => {
    if (!summary[item.rubrique]) {
      summary[item.rubrique] = {};
    }
    if (!summary[item.rubrique][item.programme]) {
      summary[item.rubrique][item.programme] = 0;
    }
    summary[item.rubrique][item.programme] += item.montant;
  });

  return Object.entries(summary).map(([name, programmes]) => ({
    name,
    ...programmes,
  }));
};

export const getCertificationsData = (): CertificationData[] => {
  const certColors: Record<string, string> = {
    "DSI": "#3B82F6",
    "DAMA": "#10B981",
    "FSW": "#8B5CF6",
    "Pybasics": "#F59E0B",
  };

  return budgetData
    .filter((item) => item.categorie === "Certification")
    .map((item) => ({
      name: item.niveau,
      heures: item.heures,
      montant: item.montant,
      color: certColors[item.niveau] || "#6B7280",
    }));
};

export const getTotalBudget = (): number => {
  return budgetData.reduce((acc, item) => acc + item.montant, 0);
};

export const getTotalHeures = (): number => {
  return budgetData.reduce((acc, item) => acc + item.heures, 0);
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("fr-FR").format(value) + " FCFA";
};

export const formatMillions = (value: number): string => {
  return (value / 1000000).toFixed(1) + "M";
};
