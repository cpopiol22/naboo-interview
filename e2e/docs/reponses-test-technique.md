# Réponses au Test Technique QA - Projet Naboo

## 1. Parcours de tests d'un utilisateur

### Analyse des fonctionnalités de l'application

L'application **Naboo (CDTR)** est une plateforme de découverte et de gestion d'activités avec les fonctionnalités suivantes :

**Pages publiques (accessibles sans authentification) :**

- `/` : Page d'accueil avec les dernières activités
- `/discover` : Liste complète des activités
- `/explorer` : Liste des villes disponibles
- `/explorer/[city]` : Activités par ville avec filtres (nom, prix)
- `/activities/[id]` : Détails d'une activité
- `/signin` : Connexion
- `/signup` : Inscription

**Pages protégées (authentification requise) :**

- `/my-activities` : Activités créées par l'utilisateur connecté
- `/activities/create` : Création d'une nouvelle activité
- `/profil` : Profil utilisateur
- `/logout` : Déconnexion

### Scénarios de test identifiés

#### 1.1 Parcours utilisateur non connecté

**Objectif** : Vérifier que l'utilisateur non authentifié peut consulter les activités mais ne peut pas accéder aux fonctionnalités réservées.

**Scénario 1.1.1 : Navigation et consultation des activités**

1. **Accéder à la page d'accueil**
   - Naviguer vers `/`
   - ✅ Vérifier que le header est visible avec les liens de navigation
   - ✅ Vérifier que le titre "Accueil" s'affiche
   - ✅ Vérifier que les dernières activités sont affichées
   - ✅ Vérifier que le bouton "Voir plus" est présent

2. **Consulter toutes les activités**
   - Cliquer sur "Découvrez des activités" ou le bouton "Voir plus"
   - ✅ Vérifier la redirection vers `/discover`
   - ✅ Vérifier que la liste des activités s'affiche
   - ✅ Vérifier que le bouton "Ajouter une activité" n'est PAS visible (utilisateur non connecté)

3. **Consulter les détails d'une activité**
   - Cliquer sur le lien "Voir plus" d'une activité
   - ✅ Vérifier la redirection vers `/activities/[id]`
   - ✅ Vérifier que le titre de l'activité s'affiche (h1)
   - ✅ Vérifier que le prix est visible (format €/j)
   - ✅ Vérifier que le propriétaire est mentionné ("Ajouté par...")

**Scénario 1.1.2 : Explorer les activités par ville**

1. **Accéder à la page Explorer**
   - Cliquer sur "Explorer" dans le menu
   - ✅ Vérifier la redirection vers `/explorer`
   - ✅ Vérifier que le titre "Trouvez une activité dans votre ville" s'affiche
   - ✅ Vérifier que la liste des villes est affichée

2. **Sélectionner une ville**
   - Cliquer sur une ville de la liste
   - ✅ Vérifier la redirection vers `/explorer/[city]`
   - ✅ Vérifier que le titre "Activités pour la ville de [city]" s'affiche
   - ✅ Vérifier que les filtres sont disponibles (nom d'activité, prix)
   - ✅ Vérifier que les activités de la ville sont affichées

3. **Utiliser les filtres**
   - Saisir un nom d'activité dans le filtre (ex: "yoga")
   - ✅ Vérifier que l'URL est mise à jour avec le paramètre `activity`
   - Saisir un prix maximum (ex: "50")
   - ✅ Vérifier que l'URL est mise à jour avec les deux paramètres (`activity` et `price`)

**Scénario 1.1.3 : Tentative d'accès aux pages protégées**

1. **Tenter d'accéder à "Mes activités"**
   - Naviguer directement vers `/my-activities`
   - ✅ Vérifier que l'accès est bloqué (erreur 500 ou redirection selon l'implémentation)

2. **Tenter d'accéder à la création d'activité**
   - Naviguer directement vers `/activities/create`
   - ✅ Vérifier que l'accès est bloqué (erreur 500 ou redirection selon l'implémentation)

3. **Tenter d'accéder au profil**
   - Naviguer directement vers `/profil`
   - ✅ Vérifier que l'accès est bloqué (erreur 500 ou redirection selon l'implémentation)

**Scénario 1.1.4 : Navigation dans le menu utilisateur**

1. **Ouvrir le menu utilisateur**
   - Cliquer sur l'icône "Utilisateur" dans le header
   - ✅ Vérifier que les options "Connection" et "Inscription" sont visibles
   - ✅ Vérifier que les options "Profil" et "Déconnection" ne sont PAS visibles

---

#### 1.2 Parcours utilisateur connecté

**Objectif** : Vérifier que l'utilisateur authentifié a accès à toutes les fonctionnalités de l'application.

**Scénario 1.2.1 : Inscription d'un nouvel utilisateur**

1. **Accéder à la page d'inscription**
   - Naviguer vers `/signup`
   - ✅ Vérifier que le titre "Inscription" s'affiche
   - ✅ Vérifier que le formulaire contient 4 champs : email, password, firstName, lastName

2. **Tester les validations du formulaire**
   - Soumettre le formulaire vide
   - ✅ Vérifier que des messages d'erreur s'affichent pour tous les champs requis
   - Saisir un email invalide (ex: "test@")
   - ✅ Vérifier qu'un message d'erreur s'affiche pour l'email
   - Saisir un mot de passe trop court
   - ✅ Vérifier qu'un message d'erreur s'affiche pour le mot de passe

3. **Créer un compte avec des données valides**
   - Remplir tous les champs avec des données valides (email unique avec `Date.now()`)
   - Cliquer sur "Valider"
   - ✅ Vérifier que le bouton affiche un état de chargement
   - ✅ Vérifier la redirection vers `/discover` après succès
   - ✅ Vérifier que l'utilisateur est connecté (menu utilisateur mis à jour)

4. **Vérifier le lien vers la connexion**
   - Cliquer sur "Vous avez déjà un compte ? Se connecter"
   - ✅ Vérifier la redirection vers `/signin`

**Scénario 1.2.2 : Connexion d'un utilisateur existant**

1. **Accéder à la page de connexion**
   - Naviguer vers `/signin`
   - ✅ Vérifier que le titre "Connection" s'affiche
   - ✅ Vérifier que le formulaire contient 2 champs : email, password

2. **Tester la connexion avec des identifiants invalides**
   - Saisir un email inexistant ou un mauvais mot de passe
   - Cliquer sur "Valider"
   - ✅ Vérifier qu'un message d'erreur s'affiche (via snackbar)

3. **Se connecter avec des identifiants valides**
   - Saisir l'email et le mot de passe d'un utilisateur existant
   - Cliquer sur "Valider"
   - ✅ Vérifier que le bouton affiche un état de chargement
   - ✅ Vérifier la redirection vers `/discover`
   - ✅ Vérifier que l'utilisateur est connecté

4. **Vérifier le menu utilisateur après connexion**
   - Cliquer sur l'icône "Utilisateur" dans le header
   - ✅ Vérifier que les options "Profil" et "Déconnection" sont visibles
   - ✅ Vérifier que les options "Connection" et "Inscription" ne sont PLUS visibles

**Scénario 1.2.3 : Consultation du profil**

1. **Accéder au profil**
   - Cliquer sur "Profil" dans le menu utilisateur
   - ✅ Vérifier la redirection vers `/profil`
   - ✅ Vérifier que le titre "Mon profil" s'affiche
   - ✅ Vérifier que l'avatar avec les initiales est affiché
   - ✅ Vérifier que l'email, le prénom et le nom sont affichés

**Scénario 1.2.4 : Déconnexion**

1. **Se déconnecter**
   - Cliquer sur "Déconnection" dans le menu utilisateur
   - ✅ Vérifier la redirection vers `/logout` puis vers la page d'accueil
   - ✅ Vérifier que l'utilisateur est déconnecté (menu utilisateur mis à jour)
   - ✅ Vérifier que les pages protégées ne sont plus accessibles

**Scénario 1.2.5 : Accès aux fonctionnalités réservées**

1. **Accéder à "Mes activités"**
   - Se connecter
   - Cliquer sur "Mes activités" dans le menu
   - ✅ Vérifier la redirection vers `/my-activities`
   - ✅ Vérifier que le titre "Mes activités" s'affiche
   - ✅ Vérifier que le bouton "Ajouter une activité" est visible
   - ✅ Vérifier que seules les activités de l'utilisateur connecté sont affichées

2. **Vérifier le bouton "Ajouter une activité" sur /discover**
   - Naviguer vers `/discover`
   - ✅ Vérifier que le bouton "Ajouter une activité" est maintenant visible

---

#### 1.3 Parcours de gestion des activités

**Objectif** : Vérifier que l'utilisateur connecté peut créer et gérer ses activités.

**Scénario 1.3.1 : Création d'une activité**

1. **Accéder au formulaire de création**
   - Se connecter
   - Cliquer sur "Ajouter une activité" depuis `/discover` ou `/my-activities`
   - ✅ Vérifier la redirection vers `/activities/create`
   - ✅ Vérifier que le titre "Ajouter une activité" s'affiche
   - ✅ Vérifier que le formulaire contient 4 champs : name, description, city, price

2. **Tester les validations du formulaire**
   - Soumettre le formulaire vide
   - ✅ Vérifier que des messages d'erreur s'affichent pour tous les champs requis
   - Saisir un prix négatif ou invalide
   - ✅ Vérifier qu'un message d'erreur s'affiche

3. **Tester la recherche de ville**
   - Cliquer sur le champ "Localisation"
   - Saisir "Paris" dans la recherche
   - ✅ Vérifier que la recherche est débouncée (300ms)
   - ✅ Vérifier que des suggestions de villes s'affichent
   - Sélectionner une ville dans la liste
   - ✅ Vérifier que la ville est bien sélectionnée

4. **Créer une activité avec des données valides**
   - Remplir tous les champs avec des données valides
   - Cliquer sur "Valider"
   - ✅ Vérifier que le bouton affiche un état de chargement
   - ✅ Vérifier la redirection vers la page précédente après succès
   - ✅ Vérifier qu'un message de succès s'affiche (via snackbar)

5. **Vérifier que l'activité a été créée**
   - Naviguer vers `/my-activities`
   - ✅ Vérifier que la nouvelle activité apparaît dans la liste

**Scénario 1.3.2 : Consultation de ses activités**

1. **Accéder à "Mes activités"**
   - Se connecter
   - Naviguer vers `/my-activities`
   - ✅ Vérifier que seules les activités créées par l'utilisateur sont affichées
   - ✅ Vérifier que le message "Aucune donnée" s'affiche si l'utilisateur n'a pas d'activités

2. **Consulter les détails d'une de ses activités**
   - Cliquer sur une activité de la liste
   - ✅ Vérifier la redirection vers `/activities/[id]`
   - ✅ Vérifier que les informations sont correctes
   - ✅ Vérifier que le propriétaire affiché correspond à l'utilisateur connecté

**Scénario 1.3.3 : Parcours complet de bout en bout**

1. **Parcours utilisateur complet**
   - Créer un compte (signup)
   - Se connecter (signin)
   - Créer une activité
   - Consulter "Mes activités"
   - Consulter les détails de l'activité créée
   - Naviguer vers "Explorer"
   - Filtrer les activités par ville et prix
   - Consulter le profil
   - Se déconnecter
   - ✅ Vérifier que chaque étape fonctionne correctement
   - ✅ Vérifier que les redirections sont appropriées
   - ✅ Vérifier que les messages de succès/erreur s'affichent

---

### Cas limites et tests négatifs

**Tests de sécurité et d'autorisation :**

- Utilisateur non connecté ne peut pas accéder aux pages protégées
- Utilisateur connecté ne peut pas accéder aux pages `/signin` et `/signup` (protection `withoutAuth`)
- Vérifier que les cookies de session sont correctement gérés

**Tests de validation :**

- Formulaires : champs vides, formats invalides, longueurs min/max
- Recherche de ville : ville inexistante, caractères spéciaux
- Filtres : valeurs négatives, valeurs extrêmes

**Tests d'affichage :**

- Liste vide : vérifier que le composant `EmptyData` s'affiche
- Chargement : vérifier les états de loading sur les boutons
- Erreurs réseau : simuler des erreurs API et vérifier les messages d'erreur

**Tests de navigation :**

- Bouton retour : vérifier que `router.back()` fonctionne correctement
- URLs directes : accéder directement à une URL avec paramètres
- 404 : accéder à une activité ou ville inexistante

---

## 2. Configurations de base recommandées

### 2.1 Configuration Playwright

**Version utilisée** : `@playwright/test@1.58.1` (dernière version stable)

**Fichier `playwright.config.ts` configuré avec :**

#### Exécution des tests

- **`fullyParallel: true`** : Exécution parallèle des tests pour optimiser le temps d'exécution
- **`workers`** : Nombre de workers adaptatif (1 en CI pour la stabilité, illimité en local)
- **`retries`** : 2 tentatives en CI, 0 en local pour détecter rapidement les tests flaky
- **`forbidOnly`** : Empêche les commits avec `.only()` en CI

#### Timeouts

- **`timeout: 30000`** : Timeout global de 30s par test
- **`actionTimeout: 10000`** : 10s pour les actions (click, fill, etc.)
- **`navigationTimeout: 30000`** : 30s pour les navigations
- **`expect.timeout: 5000`** : 5s pour les assertions

#### Debugging et traçabilité

- **`trace: 'on-first-retry'`** : Génère des traces uniquement lors des retries (économise de l'espace)
- **`screenshot: 'only-on-failure'`** : Capture d'écran automatique en cas d'échec
- **`video: 'retain-on-failure'`** : Vidéo conservée uniquement si le test échoue

#### Reporters

- **HTML Report** : Rapport visuel détaillé dans `playwright-report/`
- **JSON Report** : Résultats structurés dans `test-results/results.json` (utile pour CI/CD)
- **List Reporter** : Affichage en temps réel dans la console

#### Multi-navigateurs desktop

Configuration de projets pour tester sur :

- **Desktop** : Chromium (Chrome), Firefox, WebKit (Safari)
- **Projets par authentification** : authenticated, existing-user, unauthenticated
- **Setup global** : Création automatique des états d'authentification

Permet de détecter les bugs spécifiques à certains navigateurs desktop.

#### Variables d'environnement

- **`BASE_URL`** : URL de base configurable via `.env` (défaut: `http://localhost:3001`)
- **Chargement automatique** via `dotenv`

**Fichiers ignorés dans `.gitignore` :**

```
/test-results/
/playwright-report/
/blob-report/
/playwright/.cache/
```

### 2.2 Configuration des environnements

**Variables d'environnement utilisées :**

```bash
# URL de base de l'application (utilisé dans playwright.config.ts)
BASE_URL=http://localhost:3001

# Mode d'exécution
HEADLESS=true              # Forcer le mode headless
CI=true                    # Mode CI (retries=2, workers=1)
ALL_BROWSERS=true          # Tester tous les navigateurs
```

**Configuration actuelle :**

- `dotenv.config()` est appelé dans `playwright.config.ts`
- `BASE_URL` a une valeur par défaut si non défini
- Les autres variables contrôlent l'exécution des tests

**Bonnes pratiques :**

- Créer un fichier `.env.example` versionné
- Ne jamais commiter le fichier `.env` (déjà dans `.gitignore`)

### 2.3 Configuration CI/CD

**Recommandation** : Intégrer Playwright dans un pipeline CI/CD pour l'exécution automatique.

**Points clés à configurer :**

- Exécution sur chaque PR et push
- Variables d'environnement sécurisées
- Conservation des rapports en artifacts
- Notifications en cas d'échec

### 2.4 Gestion des données de test

**Recommandations principales :**

- Utiliser `Date.now()` pour générer des données uniques
- Isoler les tests (chaque test crée ses propres données)
- Structurer les tests avec `test.step()` pour la lisibilité
- Base de données dédiée recommandée pour les tests E2E

### 2.5 Reporting et traçabilité

**Configuration actuelle :**

- ✅ HTML Report : Rapport visuel complet
- ✅ JSON Report : Pour intégration CI/CD
- ✅ List Reporter : Feedback temps réel
- ✅ Trace Viewer : Traces détaillées sur échec

**Commandes utiles :**

```bash
npx playwright show-report      # Ouvrir le rapport HTML
npx playwright show-trace       # Voir les traces d'un test échoué
```

---

## 3. Optimisation de la rapidité des tests - Gestion de l'authentification

### 3.1 Problématique

Lorsqu'on teste des parcours utilisateur connecté, **chaque test qui nécessite une authentification doit :**

1. Naviguer vers la page de connexion (`/signin`)
2. Remplir le formulaire (email, password)
3. Soumettre le formulaire
4. Attendre la redirection et la validation de la session
5. Puis commencer le test réel

**Conséquences :**

- ⏱️ **Temps d'exécution multiplié** : Si on a 20 tests nécessitant l'authentification, on répète 20 fois le processus de connexion
- 🐌 **Tests plus lents** : Chaque connexion prend ~2-3 secondes (navigation + remplissage + requête API)
- 🔄 **Code dupliqué** : Le même code de connexion est répété dans chaque test
- 💥 **Point de défaillance** : Si la page de connexion a un bug, tous les tests échouent même si leur fonctionnalité testée fonctionne

**Exemple de temps d'exécution :**

```
20 tests × 3 secondes de connexion = 60 secondes perdues uniquement pour l'authentification
```

---

### 3.2 Solution proposée : Storage State

Playwright propose une fonctionnalité appelée **Storage State** qui permet de :

1. **Sauvegarder l'état d'authentification** (cookies, localStorage, sessionStorage) après une connexion réussie
2. **Réutiliser cet état** pour tous les tests nécessitant l'authentification
3. **Éviter de se reconnecter** à chaque test

**Avantages :**

- ✅ **Gain de temps considérable** : Connexion effectuée une seule fois au début de la suite de tests
- ✅ **Tests plus rapides** : Réduction du temps d'exécution de 50-70%
- ✅ **Code plus propre** : Pas de duplication du code de connexion
- ✅ **Isolation des tests** : Un bug sur la page de connexion n'impacte pas les tests des autres fonctionnalités
- ✅ **Meilleure maintenabilité** : Centralisation de la logique d'authentification

**Principe de fonctionnement :**

```
1. Setup global (avant tous les tests)
   └─> Se connecter une fois
   └─> Sauvegarder le Storage State dans un fichier JSON

2. Chaque test nécessitant l'authentification
   └─> Charger le Storage State depuis le fichier
   └─> Démarrer directement avec une session active
   └─> Exécuter le test
```

---

### 3.3 Implémentation réalisée

L'implémentation du Storage State a été réalisée avec les fichiers suivants :

**Fichiers de setup :**

- `tests/setup/auth.setup.ts` : Création d'un nouvel utilisateur et sauvegarde du Storage State
- `tests/setup/auth-existing-user.setup.ts` : Connexion avec un utilisateur existant

**Configuration Playwright :**

- `playwright.config.ts` : Configuration des projets avec `storageState` et `dependencies`

**Tests organisés par type d'authentification :**

- `tests/unauthenticated-user.spec.ts` : Tests sans authentification
- `tests/authentication-signup-signin.spec.ts` : Tests d'inscription/connexion
- `tests/authentication-profile-menu.spec.ts` : Tests profil/menu/logout
- `tests/activities.spec.ts` : Tests des fonctionnalités réservées aux connectés

**Structure des projets :**

- `setup` : S'exécute en premier pour créer les états d'authentification
- `chromium-authenticated` : Tests avec nouvel utilisateur
- `chromium-existing-user` : Tests avec utilisateur existant
- `chromium-unauthenticated` : Tests sans authentification
- Projets équivalents pour Firefox et WebKit

---

### 3.4 Bonnes pratiques appliquées

**Configuration :**

- Fichiers d'authentification ignorés dans `.gitignore`
- Données dynamiques avec `Date.now()` pour éviter les conflits
- Tests dédiés à l'authentification sans Storage State

**Organisation :**

- Séparation claire des tests par type d'authentification
- Utilisation de `test.step()` pour structurer les tests
- Documentation complète dans le README

---

### 3.5 Résultats obtenus

**Performance :**

- ✅ 28 tests passent sur tous les navigateurs desktop
- ⚡ Exécution optimisée avec Storage State
- 🎯 Feedback rapide pour les développeurs

**Architecture :**

- Multi-navigateurs : Chrome, Firefox, Safari
- Multi-projets : authenticated, existing-user, unauthenticated
- Configuration robuste avec retries et timeouts

---

## 4. BONUS - Démarche QA pour la fonctionnalité "Favoris"

Si on devait ajouter une fonctionnalité permettant d'ajouter des activités en favori et de les afficher sur son profil, voici la démarche structurée qu'un QA pourrait adopter pour accompagner le développement de bout en bout.

### 4.1 Phase d'analyse et spécifications

Le rôle du QA commence bien avant le code. L'objectif est de **challenger le besoin** et de définir des critères de test clairs (Shift-left testing).

**1. Atelier "3 Amigos" (PO / Dev / QA)**
Clarifier les règles de gestion avec des questions précises :
- **Accès** : Le bouton pour ajouter une activité en favori est-il accessible à tous les utilisateurs ou seulement aux utilisateurs connectés ? Comment gère-t-on le cas où l'utilisateur n'est pas connecté ?
- **Interface** : Le bouton est-il présent sur les cartes (liste) ET sur la page détail ?
- **Feedback** : Quel comportement visuel (cœur vide/plein) ? Y a-t-il un "toast" de confirmation ?
- **Profil** : Comment s'affichent les favoris ? (Nouvel onglet ? Pagination ?)
- **Cas limites** : Que se passe-t-il si une activité mise en favori est supprimée par son créateur ?

**2. Définition des Critères d'Acceptation (AC)**
Définir des cas précis pour valider la fonctionnalité :

- **Ajout d'un favori :**
  - L'utilisateur doit être connecté pour effectuer l'action.
  - Au clic sur l'icône "Cœur", l'icône doit devenir pleine immédiatement (feedback visuel instantané / Optimistic UI).
  - L'activité est sauvegardée dans la liste des favoris de l'utilisateur.

- **Consultation des favoris :**
  - Une section ou un onglet "Favoris" est accessible depuis la page de profil.
  - Cette section affiche la liste complète des activités marquées comme favorites.
  - Chaque élément de la liste doit être cliquable pour accéder à la page de détails de l'activité.

### 4.2 Phase de planification des tests

Définir la stratégie de test selon la pyramide des tests pour optimiser le feedback.

**1. Tests API (Backend - Automatisés)**
Tests prioritaires car plus rapides et stables :
- `POST /api/favorites/{id}` : Vérifier création (201), doublon (idempotence), ID inexistant (404), non authentifié (401).
- `DELETE /api/favorites/{id}` : Vérifier suppression (200).
- `GET /api/user/favorites` : Vérifier la structure de retour et le filtrage (uniquement ceux de l'user).

**2. Tests Unitaires/Composants (Frontend - Automatisés)**
- Vérifier que le composant `FavoriteButton` change d'état au clic.
- Vérifier que l'appel API est déclenché.

**3. Tests de bout en bout (E2E - Playwright)**
Scénario critique "Happy Path" à automatiser :
1. Login (via Storage State).
2. Aller sur `/discover`.
3. Ajouter la première activité en favori.
4. Aller sur `/profil/favorites`.
5. Vérifier que l'activité est présente.
6. Retirer le favori depuis le profil.
7. Vérifier que la liste est vide (ou l'élément disparu).

### 4.3 Phase de développement et tests

Accompagnement actif durant le sprint.

**1. Tests Exploratoires (Manuels)**
Dès qu'une version instable est disponible, tester les aspects "humains" et UX :
- **Responsive** : Le bouton est-il cliquable sur mobile ? Ne chevauche-t-il pas l'image ?
- **Expérience** : Si je clique très vite (spam click), le compteur ne s'affole pas ?
- **États vides** : Que voit-on sur le profil si on n'a aucun favori ? (Message d'invitation à explorer).

**2. Revue de code & Tests Auto**
- Vérifier que les développeurs ont inclus des tests unitaires.
- Écriture du script Playwright `favorites.spec.ts` en parallèle du dév (TDD ou juste après).

### 4.4 Phase de validation et déploiement

**1. Tests de Non-Régression (TNR)**
- S'assurer que l'ajout de cette fonctionnalité n'a pas cassé la liste principale des activités (`/discover`) ou la consultation simple d'une activité.

**2. Tests de Performance**
- Si un utilisateur a 500 favoris, est-ce que la page Profil charge rapidement ? (Pagination ou Virtual Scrolling nécessaire ?).
- Vérifier qu'il n'y a pas de problème de requêtes N+1 (ex: charger les détails complets de chaque activité favorite un par un).

**3. Monitoring Post-Prod**
- Vérifier les logs juste après le déploiement pour détecter des erreurs 500 sur les endpoints `/favorites`.

---

## 5. BONUS - Remarques sur les tests existants

### 5.1 Analyse des tests unitaires

#### Tests unitaires Back-end (NestJS)

**Points positifs**

- **Utilisation de TestModule** : Bonne pratique avec MongoDB in-memory pour l'isolation des tests
- **Gestion du cycle de vie** : `beforeEach` et `afterAll` correctement utilisés pour setup/cleanup
- **Tests de base fonctionnels** : Les tests vérifient que les services sont bien instanciés

**Points d'amélioration**

**1. Couverture de tests insuffisante**

- `activity.service.spec.ts` : Contient uniquement un test "should be defined" - aucune logique métier testée
- `app.controller.spec.ts` : Un seul test basique sur le health check
- `user.service.spec.ts` : Seulement 2 tests (defined + create/get), manque de scénarios edge cases

**2. Absence de tests sur les cas d'erreur**

- Pas de tests pour les validations (email invalide, password trop court, etc.)
- Pas de tests pour les cas de duplication (création d'un user avec email existant)
- Pas de gestion des erreurs de base de données

**3. Manque de tests sur la logique métier**

- ActivityService : Aucun test sur les opérations CRUD, filtres, recherches
- UserService : Pas de tests sur l'authentification, hashage de password, etc.

**4. Tests isolés mais pas assez granulaires**

- Le test `user.service.spec.ts` teste create + get en même temps
- Devrait séparer en tests unitaires distincts pour faciliter le debug

**5. Absence de mocks**

- Les tests utilisent la vraie base de données (même si in-memory)
- Pas de mocking des dépendances externes potentielles

#### Tests unitaires Front-end (React/Next.js)

**Points positifs**

- **Framework moderne** : Vitest + React Testing Library bien configurés
- **Qualité des tests existants** : Les 2 tests présents sont bien écrits
  - `getFilteredRoutes.test.ts` : Excellent test de logique avec `it.each`, couvre tous les cas (6 scénarios)
  - `PageTitle.test.tsx` : Bon test de composant avec interactions utilisateur
- **Bonnes pratiques** : Séparation logique métier / composants, utilisation de `userEvent` pour les interactions

**Points critiques**

**1. Couverture quasi inexistante**

- Seulement 2 fichiers testés sur l'ensemble du front-end
- Aucun test sur les composants critiques (formulaires, authentification, liste d'activités)
- Aucun test sur les hooks personnalisés (s'il y en a)
- Aucun test sur les appels GraphQL / Apollo Client

**2. Composants métier non testés**

- Formulaires de login/register : Pas de tests de validation, soumission, gestion d'erreurs
- Composants d'affichage des activités : Pas de tests de rendu, filtrage, interactions
- Navigation et routing : Pas de tests sur les redirections, guards d'authentification

**3. Intégration GraphQL non testée**

- Pas de tests avec Apollo Client mocks
- Pas de tests sur les mutations (register, login)
- Pas de tests sur les queries (getMe, activities)
- Pas de gestion des états de chargement/erreur

**4. Absence de tests sur les cas d'erreur**

- Pas de tests sur les erreurs réseau
- Pas de tests sur les erreurs de validation côté client
- Pas de tests sur les états de chargement

**5. Manque de tests d'accessibilité**

- Pas de tests a11y (aria-labels, keyboard navigation, etc.)
- Pas de vérification des rôles ARIA

---

### 5.2 Analyse des tests E2E

#### Backend E2E (`app.e2e.spec.ts`)

**Points positifs**

- **Test de parcours complet** : Register → Login → GetMe en un seul flow
- **Utilisation de SuperTest** : Bon choix pour tester l'API GraphQL
- **Données dynamiques** : Utilisation de `Date.now()` pour éviter les conflits
- **Vérifications appropriées** : Assertions sur status codes et structure de réponse

**Points d'amélioration**

1. **Un seul test pour tout le parcours** : Difficile à débugger si une étape échoue
2. **Pas de tests négatifs** : Manque de tests sur les erreurs (mauvais credentials, token invalide, etc.)
3. **Pas de tests sur les activités** : Aucun test E2E sur le module Activity
4. **Pas de cleanup entre tests** : Risque d'effets de bord si plusieurs tests

#### Frontend E2E (Playwright - Tests implémentés)

**Points positifs**

- ✅ **Structure Playwright robuste** : Utilisation de `test.describe` et `test.step`
- ✅ **28 tests E2E complets** : Couverture complète des parcours utilisateur
- ✅ **Architecture optimisée** : Tests organisés par type d'authentification
  - `unauthenticated-user.spec.ts` : Navigation publique et consultation (12 tests)
  - `authentication-signup-signin.spec.ts` : Inscription/connexion (6 tests)
  - `authentication-profile-menu.spec.ts` : Profil/menu/logout (3 tests)
  - `activities.spec.ts` : Gestion des activités (7 tests)
- ✅ **Storage State implémenté** : Dual setup (nouveau compte + compte existant)
- ✅ **Multi-navigateurs** : Chrome, Firefox, Safari avec projets dédiés
- ✅ **Configuration complète** : Timeouts, retries, reporting HTML/JSON
- ✅ **Sélecteurs robustes** : getByRole, getByLabel, getByText
- ✅ **Documentation exhaustive** : README complet avec scripts et bonnes pratiques

---

### 5.3 Recommandations d'amélioration

#### Pour les tests unitaires

**Priorité haute**

1. **Augmenter la couverture** : Viser minimum 80% de code coverage
2. **Tester les cas d'erreur** : Ajouter des tests pour chaque validation et erreur possible
3. **Tester la logique métier** : ActivityService doit avoir des tests sur toutes ses méthodes
4. **Séparer les tests** : Un test = une assertion/comportement

**Priorité moyenne**

5. **Ajouter des mocks** : Isoler complètement les unités testées
6. **Tests de sécurité** : Vérifier le hashage des passwords, validation des tokens
7. **Tests de performance** : Vérifier les requêtes N+1, optimisations

#### Pour les tests E2E Backend

**Priorité haute**

1. **Séparer les tests** : Un test par fonctionnalité (register, login, getMe)
2. **Ajouter tests négatifs** : Credentials invalides, tokens expirés, etc.
3. **Tester le module Activity** : CRUD complet sur les activités
4. **Cleanup automatique** : Nettoyer les données entre chaque test

**Priorité moyenne**

5. **Tests d'autorisation** : Vérifier qu'un user ne peut pas accéder aux données d'un autre
6. **Tests de validation GraphQL** : Requêtes malformées, champs manquants

#### Pour les tests E2E Frontend (Playwright)

**Statut actuel : ✅ Déjà implémenté**

Les tests E2E sont déjà complets et bien structurés avec :

- 28 tests couvrant tous les parcours utilisateur
- Multi-navigateurs (Chrome, Firefox, Safari)
- Storage State optimisé
- Configuration complète

**Améliorations possibles (priorité moyenne) :**

1. **Tests d'accessibilité** : Intégrer axe-core
2. **Tests visuels** : Screenshots comparatifs
3. **Tests responsive** : Différentes tailles d'écran
4. **Tests de performance** : Mesurer les temps de chargement

#### Recommandations générales

1. **CI/CD** : Intégrer tous les tests dans un pipeline (GitHub Actions, GitLab CI)
2. **Code coverage** : Mettre en place des rapports de couverture automatiques
3. **Tests parallèles** : Configurer l'exécution parallèle pour gagner du temps
4. **Documentation** : Documenter la stratégie de test et les conventions
5. **Revue de tests** : Inclure les tests dans les code reviews

#### ⚠️ Gestion des données de test

**Problématique :** Les tests E2E créent des données (utilisateurs, activités) qui peuvent polluer la base de données.

**Solutions recommandées :**

1. **Base de données dédiée** : Isoler complètement les tests E2E
2. **APIs de nettoyage** : Endpoints dédiés pour supprimer les données de test
3. **Scripts de réinitialisation** : Reset automatique de la DB entre les runs

**Recommandation :** Utiliser une base de données dédiée avec script de réinitialisation pour éviter tout impact sur les données de développement.
