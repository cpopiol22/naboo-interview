# Guide QA - Tests E2E Playwright

## 📋 Table des matières

- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Exécution des tests](#exécution-des-tests)
- [Authentification et Storage State](#authentification-et-storage-state)
- [Écriture de tests](#écriture-de-tests)
- [Debugging](#debugging)
- [Bonnes pratiques](#bonnes-pratiques)
- [CI/CD](#cicd)

---

## 🔧 Prérequis

- **Node.js** : v20 ou supérieur
- **npm** : v9 ou supérieur
- **Accès** : Aux environnements de test (dev, staging)

---

## 📦 Installation

### 1. Installer les dépendances

```bash
cd e2e
npm install
```

### 2. Installer les navigateurs Playwright

```bash
npx playwright install --with-deps
```

Cela télécharge les navigateurs suivants :

- Chromium (Chrome)
- Firefox
- WebKit (Safari)

---

## ⚙️ Configuration

La configuration se trouve dans `playwright.config.ts`. Voici les paramètres principaux :

| Paramètre    | Valeur               | Description                         |
| ------------ | -------------------- | ----------------------------------- |
| `timeout`    | 30000ms              | Timeout global par test             |
| `retries`    | 0 (local), 2 (CI)    | Nombre de tentatives en cas d'échec |
| `workers`    | Auto (local), 1 (CI) | Nombre de tests en parallèle        |
| `trace`      | `on-first-retry`     | Génération de traces pour debugging |
| `screenshot` | `only-on-failure`    | Capture d'écran automatique         |
| `video`      | `retain-on-failure`  | Enregistrement vidéo                |

---

## 🚀 Exécution des tests

### Lancer tous les tests

```bash
npm run test
```

### Lancer les tests sur Chrome uniquement

```bash
npm run test:chrome
```

### Lancer les tests sur tous les navigateurs desktop

```bash
npm run test:all-browsers
```

### Lancer les tests sur un navigateur spécifique

```bash
# Chromium uniquement
npx playwright test --project=chromium

# Firefox uniquement
npx playwright test --project=firefox

# WebKit (Safari) uniquement
npx playwright test --project=webkit
```

### Lancer un fichier de test spécifique

```bash
npx playwright test tests/authentication-signup-signin.spec.ts
npx playwright test tests/authentication-profile-menu.spec.ts
```

### Lancer un test spécifique

```bash
npx playwright test -g "should see header"
```

### Mode UI interactif

```bash
npx playwright test --ui
```

### Mode debug

```bash
npm run test:debug
```

### Mode headed (voir le navigateur)

```bash
npx playwright test --headed
```

---

## � Authentification et Storage State

### Pourquoi utiliser le Storage State ?

Pour optimiser la rapidité des tests, nous utilisons le **Storage State** de Playwright qui permet de :

- ✅ **Éviter de se reconnecter** à chaque test nécessitant l'authentification
- ✅ **Réduire le temps d'exécution** de 50-70% pour les tests authentifiés
- ✅ **Centraliser la logique** d'authentification dans un setup global
- ✅ **Améliorer la maintenabilité** en évitant la duplication de code

### Comment ça fonctionne ?

1. **Setup global** : Un utilisateur de test se connecte une fois au début de la suite de tests
2. **Sauvegarde** : L'état d'authentification (cookies, localStorage) est sauvegardé dans `playwright/.auth/user.json`
3. **Réutilisation** : Tous les tests nécessitant l'authentification chargent cet état automatiquement

### Structure des tests

```
e2e/
├── tests/
│   ├── setup/
│   │   ├── auth.setup.ts                    # Setup nouveau compte
│   │   └── auth-existing-user.setup.ts      # Setup compte existant
│   ├── unauthenticated-user.spec.ts         # Tests sans authentification
│   ├── authentication-signup-signin.spec.ts # Tests inscription/connexion
│   ├── authentication-profile-menu.spec.ts  # Tests profil/menu/logout
│   └── activities.spec.ts                   # Tests gestion activités
└── playwright/.auth/
    ├── user.json                            # État auth nouveau compte
    └── existing-user.json                   # État auth compte existant
```

### Exécution des tests avec authentification

Les tests sont organisés en **projets** dans `playwright.config.ts` :

- **`setup`** : S'exécute en premier pour créer l'état d'authentification
- **`chromium-authenticated`** : Tests nécessitant l'authentification (charge le Storage State)
- **`chromium-existing-user`** : Tests avec compte utilisateur existant
- **`chromium-unauthenticated`** : Tests sans authentification
- **`firefox-authenticated`** : Tests authentifiés sur Firefox
- **`firefox-existing-user`** : Tests avec compte existant sur Firefox
- **`firefox-unauthenticated`** : Tests non authentifiés sur Firefox
- **`webkit-authenticated`** : Tests authentifiés sur Safari
- **`webkit-existing-user`** : Tests avec compte existant sur Safari
- **`webkit-unauthenticated`** : Tests non authentifiés sur Safari

```bash
# Lancer tous les tests (setup + tous les navigateurs)
npm run test

# Lancer uniquement les tests authentifiés sur Chrome
npx playwright test --project=chromium-authenticated

# Lancer uniquement les tests non authentifiés sur Firefox
npx playwright test --project=firefox-unauthenticated

# Lancer tous les tests sur tous les navigateurs desktop
npm run test:all-browsers
```

### Écrire des tests avec authentification

**Tests nécessitant l'authentification** (utilisent automatiquement le Storage State) :

```typescript
// tests/activities.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Activities - Authenticated User", () => {
  test("should create a new activity", async ({ page }) => {
    // Pas besoin de se connecter, l'utilisateur est déjà authentifié !
    await page.goto("/activities/create");

    await page.fill('input[name="name"]', "Session Yoga");
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/\/(discover|my-activities)/);
  });
});
```

**Tests sans authentification** :

```typescript
// tests/unauthenticated-user.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Unauthenticated User", () => {
  test("should redirect to signin when accessing protected page", async ({
    page,
  }) => {
    await page.goto("/my-activities");
    await expect(page).toHaveURL("/signin");
  });
});
```

### Régénérer l'état d'authentification

Si vous devez régénérer l'état d'authentification (ex: après un changement de schéma) :

```bash
# Supprimer l'ancien état
rm -rf playwright/.auth/

# Relancer les tests (le setup recréera l'état)
npm test
```

---

## �� Écriture de tests

### Structure d'un test

```typescript
import { test, expect } from "@playwright/test";

test.describe("Feature Name", () => {
  test("should do something", async ({ page }) => {
    await test.step("Navigate to page", async () => {
      await page.goto("/");
    });

    await test.step("Click on submit button", async () => {
      const button = page.getByRole("button", { name: "Submit" });
      await button.click();
    });

    await test.step("Verify success message is displayed", async () => {
      await expect(page.getByText("Success")).toBeVisible();
    });
  });
});
```

**Utilisation de `test.step()`** : Permet de structurer les tests en étapes claires qui apparaissent dans les rapports, facilitant le debugging et la compréhension des échecs.

### Sélecteurs recommandés

Privilégiez dans cet ordre :

1. **Role-based** : `page.getByRole('button', { name: 'Submit' })`
2. **Label** : `page.getByLabel('Email')`
3. **Placeholder** : `page.getByPlaceholder('Enter email')`
4. **Text** : `page.getByText('Welcome')`
5. **Test ID** : `page.getByTestId('submit-button')` (en dernier recours)

### Données de test

Utilisez des données dynamiques pour éviter les conflits :

```typescript
import { randomUUID } from "crypto";

const testUser = {
  email: `test-${randomUUID()}@example.com`,
  password: "Test123!@#",
};
```

---

## 🐛 Debugging

### Voir le rapport HTML

```bash
npx playwright show-report
```

### Voir les traces d'un test échoué

```bash
npx playwright show-trace test-results/[test-name]/trace.zip
```

Le Trace Viewer affiche :

- Timeline complète du test
- Screenshots à chaque étape
- Network requests
- Console logs
- DOM snapshots

---

## ✅ Bonnes pratiques

### 1. Isolation des tests

- Chaque test doit être **indépendant**
- Ne pas dépendre de l'ordre d'exécution
- Créer ses propres données de test
- Nettoyer après le test

### 2. Nommage des tests

```typescript
// ✅ Bon : descriptif et clair
test("should display error message when login with invalid credentials");

// ❌ Mauvais : trop vague
test("login test");
```

### 3. Attentes explicites

```typescript
// ✅ Bon : attente explicite
await expect(page.getByText("Success")).toBeVisible();

// ❌ Mauvais : attente implicite
await page.waitForTimeout(2000); // Éviter les timeouts fixes
```

---

## � Scripts npm disponibles

Voici tous les scripts npm disponibles dans `package.json` :

```bash
# Tests principaux
npm run test                    # Tests par défaut (Chrome uniquement)
npm run test:chrome             # Chrome uniquement (headless)
npm run test:all-browsers       # Tous les navigateurs desktop (headless)
npm run test:debug              # Mode debug visuel (headed)

# Commandes Playwright directes
npx playwright test             # Équivalent à npm run test
npx playwright test --ui       # Mode UI interactif
npx playwright test --debug     # Mode debug avec breakpoints
npx playwright test --headed    # Mode visible (non-headless)

# Rapports
npx playwright show-report      # Ouvrir le dernier rapport HTML
npx playwright show-trace      # Voir les traces d'un test échoué
```

### Variables d'environnement utiles

```bash
# Forcer le mode headless
HEADLESS=true npm run test

# Tester tous les navigateurs
ALL_BROWSERS=true npm run test

# Mode CI (retries=2, workers=1)
CI=true npm run test
```

---

## � CI/CD

Les tests sont configurés pour s'exécuter automatiquement en CI avec :

- **Retries** : 2 tentatives en cas d'échec
- **Workers** : 1 seul worker pour la stabilité
- **Headless** : Mode headless automatique en CI
- **Artifacts** : Rapports conservés 30 jours

### Variables d'environnement CI

```bash
# Configuration CI
CI=true
HEADLESS=true
ALL_BROWSERS=true  # Pour tester tous les navigateurs en CI
```

---

## 📊 Rapports

### Types de rapports générés

1. **HTML Report** : `playwright-report/index.html`
   - Rapport visuel détaillé
   - Screenshots et vidéos des échecs
   - Filtres par navigateur, statut, etc.

2. **JSON Report** : `test-results/results.json`
   - Format structuré pour intégration CI/CD
   - Parsing automatique possible

3. **Console (List Reporter)**
   - Affichage en temps réel pendant l'exécution
   - Résumé final avec statistiques

### Ouvrir le dernier rapport

```bash
npx playwright show-report
```

---

## ⚠️ Gestion des données de test

### Problématique

Les tests E2E créent des données dans la base de données :

- **Nouveaux comptes utilisateurs** : Chaque exécution du setup crée un compte avec timestamp unique
- **Nouvelles activités** : Les tests de création d'activités ajoutent des données

**Sans mécanisme de nettoyage, cela entraîne une pollution de la base de données.**

### Solutions recommandées

#### Option 1 : Base de données dédiée (RECOMMANDÉ)

Créer une base de données spécifique pour les tests E2E :

```bash
# .env.test
DATABASE_URL=postgresql://user:pass@localhost:5432/naboo_e2e_test
```

Avantages :

- ✅ Isolation complète
- ✅ Réinitialisation facile entre les runs
- ✅ Pas d'impact sur les données de développement

#### Option 2 : APIs de nettoyage

Si vous utilisez une base de données partagée, créez des endpoints API pour nettoyer les données de test :

```typescript
// Backend: Ajouter un controller de nettoyage
@Controller("test-cleanup")
export class TestCleanupController {
  @Delete("users")
  async cleanupTestUsers() {
    // Supprimer les utilisateurs avec email contenant 'test-'
    await this.userService.deleteWhere({ email: { contains: "test-" } });
  }

  @Delete("activities")
  async cleanupTestActivities() {
    // Supprimer les activités créées par les tests
    await this.activityService.deleteTestActivities();
  }
}
```

#### Option 3 : Script de réinitialisation

Ajouter un script pour réinitialiser la base de données avant les tests :

```bash
# package.json
"scripts": {
  "db:reset:e2e": "prisma migrate reset --force",
  "db:seed:e2e": "prisma db seed",
  "test:e2e:full": "npm run db:reset:e2e && npm run db:seed:e2e && npm test"
}
```

### Recommandation

Pour une utilisation en production des tests E2E, il est **fortement recommandé** de mettre en place une base de données dédiée avec un script de réinitialisation automatique.

---

## 🆘 Ressources

- **Documentation Playwright** : <https://playwright.dev>
- **API Reference** : <https://playwright.dev/docs/api/class-test>

---

**Version Playwright** : 1.58.1  
**Dernière mise à jour** : 3 Février 2026  
**Configuration** : Multi-navigateurs desktop (Chrome, Firefox, Safari) avec authentification Storage State
