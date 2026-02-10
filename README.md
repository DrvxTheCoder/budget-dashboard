# Budget Prévisionnel Pédagogique - Dashboard

Un tableau de bord interactif Next.js pour visualiser et analyser le budget prévisionnel pédagogique.

## 🚀 Déploiement rapide sur Vercel

### Option 1: Déploiement en un clic

1. Poussez ce dossier sur GitHub
2. Allez sur [vercel.com](https://vercel.com)
3. Cliquez sur "New Project"
4. Importez votre repository GitHub
5. Cliquez sur "Deploy"

### Option 2: Déploiement via CLI

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel
```

## 💻 Développement local

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
```

## 📊 Fonctionnalités

- **Vue Globale**: Répartition du budget par programme, session et volume horaire
- **Programmes**: Analyse détaillée par type de rubrique et grille tarifaire
- **Détails**: Tableaux récapitulatifs avec indicateurs visuels
- **Certifications**: Focus sur les programmes de certification

## 📁 Structure du projet

```
src/
├── app/
│   ├── layout.tsx      # Layout principal
│   ├── page.tsx        # Page d'accueil
│   └── globals.css     # Styles globaux
├── components/
│   ├── Dashboard.tsx   # Composant principal
│   ├── Navigation.tsx  # Navigation entre vues
│   ├── KPICard.tsx     # Cartes KPI
│   ├── Charts.tsx      # Graphiques Recharts
│   ├── DataTable.tsx   # Tableaux de données
│   ├── Views.tsx       # Vues du dashboard
│   └── index.ts        # Exports
└── lib/
    └── data.ts         # Données et utilitaires
```

## 🛠 Technologies

- **Next.js 14** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling
- **Recharts** - Graphiques
- **Lucide React** - Icônes

## 📈 Données

Le budget total est de **90 142 000 FCFA** réparti sur 5 programmes:

| Programme | Budget | Part |
|-----------|--------|------|
| Masters IA | 39.8M | 44% |
| Licences BD | 18.2M | 20% |
| Masters FD | 11.6M | 13% |
| Certifications | 11.2M | 12% |
| Licences BMD | 9.4M | 10% |

## 📝 License

MIT
