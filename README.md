# Fouques't Suite v9.0

Application PWA (pertes, inventaires, recettes) pilotée par Google Sheets.

## 🚀 Installation

### Backend
1. Ouvrir ton Google Sheets.
2. Extensions → Apps Script.
3. Coller `backend/Code.gs`.
4. Déployer en **Application Web** (exécuter en tant que moi, accès toute personne avec le lien).
5. Copier l'URL `/exec`.

### Frontend
1. Dans `src/api.js`, remplacer `YOUR_APPS_SCRIPT_WEBAPP_URL` par ton URL `/exec`.
2. Pousser ce dossier sur GitHub (branche `main`).
3. GitHub Actions déploie automatiquement sur Pages.

## 📊 Modules
- Pertes journalières
- Inventaire journalier
- Inventaire mensuel (à enrichir)
- Recettes (à enrichir)
- Rapports (à enrichir)

Palette Fouquet's : Bordeaux (#5A0D0D), Or (#C9A227), Ivoire (#FFF8E7).
