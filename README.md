# ID ONE — Site vitrine

Site vitrine statique (React + Vite + TypeScript + Tailwind CSS + Framer Motion) pour la marque de **cartes de visite NFC personnalisables ID ONE**.

Slogan officiel : **« Une rencontre. Une connex'. »**

Toutes les demandes de commande passent par **WhatsApp**. Le site ne comporte ni backend, ni base de données, ni compte utilisateur, ni paiement en ligne, et ne stocke aucune donnée saisie.

---

## 1. Démarrage

```bash
npm install     # installer les dépendances
npm run dev     # lancer le serveur de développement (http://localhost:5173)
npm run build   # compiler le site à la racine (index.html + assets/)
npm run preview # prévisualiser le build de production
```

---

## 2. ⚙️ Configuration centralisée

**Un seul fichier à modifier : [`app/src/config/site.ts`](app/src/config/site.ts).**

### 2.1 Numéro WhatsApp — ⚠️ à configurer en premier

```ts
export const whatsappConfig = {
  number: '33XXXXXXXXX', // format international, sans « + », ni espaces, ni tirets
  display: '',
  floatMessage: 'Bonjour ID ONE ! …',
}
```

- Exemple : pour le `+33 6 12 34 56 78`, saisissez `33612345678`.
- Tant que le numéro n'est pas renseigné, un avertissement s'affiche en haut du formulaire de commande.
- Le numéro est utilisé partout : boutons « Commander », bouton flottant, pied de page, message de commande.

### 2.2 Prix des cartes

Dans `cardsConfig`, chaque modèle possède un champ `price` :

```ts
{ id: 'black', name: 'ID ONE Black', price: 39, /* … */ }
```

- `price: 39` → affiche « 39 € »
- `price: null` → affiche **« Sur devis »** (valeur par défaut, aucun prix n'est inventé)

La devise et le libellé de repli se règlent dans `pricingConfig`.

### 2.3 Modèles de cartes

`cardsConfig` — un objet par modèle : `id`, `name`, `tagline`, `description`, `variant`, `accent`, `options` (options de personnalisation), `price`.

### 2.4 Couleurs disponibles

`cardColorsConfig` — liste des couleurs/finitions proposées dans le formulaire :

```ts
{ id: 'chocolat', label: 'Marron chocolat', hex: '#3E2723' }
```

### 2.5 Réseaux sociaux de la marque

```ts
export const socialConfig = {
  instagram: '', // laisser vide pour masquer
  facebook: '',
  tiktok: '',
  linkedin: '',
  youtube: '',
  snapchat: '',
}
```

Tout réseau laissé vide est simplement masqué dans le pied de page.

### 2.6 Coordonnées de la marque

`brandConfig` — nom, slogan, description, `email` et `ville` (laisser vide pour masquer).

### 2.7 Secteurs d'activité

`metiersConfig` — un objet par secteur : `label`, `icon`, `tagline`, `accent`, `cardVariant` et un `profile` de démonstration (nom, rôle, liens).
> Les profils affichés sont des **démonstrations fictives**. Il n'existe volontairement aucune plateforme de gestion de profils.

### 2.8 Produits « Bientôt disponible »

`upcomingConfig` — un objet par produit à venir (badge, porte-clés…) : `name`, `tagline`, `description`, `shape` (`badge` ou `keychain`), `accent`, `features` et `price` (`null` → « Sur devis »).
Ajoutez ou retirez simplement des entrées pour faire évoluer la section.

### 2.9 Avantages et FAQ

- `advantagesConfig` — icônes (nom Lucide), titres et textes.
- `faqConfig` — questions et réponses de l'accordéon.

### 2.10 Informations légales

`legalConfig` — textes des mentions légales et de la politique de confidentialité.
> Aucune information légale n'est inventée : complétez les champs entre `[crochets]` (éditeur, SIRET, hébergeur, contact).

---

## 3. Modifier les visuels

- **Cartes NFC (recto/verso)** : [`app/src/components/CardVisual.tsx`](app/src/components/CardVisual.tsx) — couleurs, puce, reflets, ondes NFC.
- **Badges et porte-clés** : [`app/src/components/ComingSoon.tsx`](app/src/components/ComingSoon.tsx).
- **Maquette de smartphone** : [`app/src/components/PhoneMock.tsx`](app/src/components/PhoneMock.tsx).
- **Logo typographique ID ONE** : [`app/src/components/Logo.tsx`](app/src/components/Logo.tsx).
- **Couleurs de la charte graphique** : [`tailwind.config.js`](tailwind.config.js) (palette `cocoa`, `cream`, `beige`, `ink`).

---

## 4. Comment fonctionne la commande

1. Le visiteur remplit le formulaire (ou clique sur « Choisir cette carte » / « Je veux une carte comme celle-ci », qui pré-remplit le modèle ou le métier).
2. À l'envoi, un message WhatsApp structuré est généré dans [`app/src/lib/whatsapp.ts`](app/src/lib/whatsapp.ts).
3. WhatsApp s'ouvre avec le message pré-rempli : **le client peut le relire et le modifier avant de l'envoyer**.
4. Le tarif final et les modalités sont confirmés manuellement dans la conversation.

Aucune donnée n'est enregistrée par le site. Les logos et visuels sont demandés directement dans la conversation WhatsApp.

---

## 5. Déploiement

Les **sources** de l'application sont dans `app/`. Le build (`npm run build`) est généré **à la racine du dépôt** (`index.html` + `assets/`) avec des chemins relatifs (`base: './'`), afin que GitHub Pages puisse servir le site directement depuis la racine de la branche `main`.

### GitHub Pages — source : `main` /(root)

1. Générez le site : `npm run build` (écrit `index.html` et `assets/` à la racine).
2. Committez et poussez sur `main`.
3. Dans le dépôt : **Settings → Pages**.
4. **Source** : *Deploy from a branch* — branche **`main`**, dossier **`/(root)`**.
5. Enregistrez. Le site est publié à `https://<utilisateur>.github.io/<dépôt>/`.

À chaque mise à jour : `npm run build`, puis committez `index.html` et `assets/`.

### Vercel

1. Poussez le projet sur GitHub.
2. Sur [vercel.com](https://vercel.com) : **New Project** → importez le dépôt, puis réglez **Root Directory** sur `app`.
3. Build command : `npm run build` (depuis `app/`, sortie à la racine du dépôt).
4. Déployez.

---

## 6. Contraintes respectées

- Aucun espace administrateur, aucun compte, aucun back-office
- Aucune base de données, aucun backend, aucun stockage des informations du formulaire
- Aucun paiement en ligne, aucune plateforme de gestion de profils
- 100 % des commandes transmises par WhatsApp
- Site entièrement en français, responsive (mobile / tablette / ordinateur)
- Aucun faux avis, aucun faux chiffre, aucun bouton fictif

---

## 7. Structure du projet

```
index.html               # site compilé (généré par le build — ne pas éditer)
assets/                  # JS/CSS compilés (générés)
vite.config.ts  tailwind.config.js  tsconfig.json  postcss.config.js  package.json

app/                     # sources de l'application
├─ index.html            # point d'entrée (source)
└─ src/
   ├─ config/site.ts     # ⚙️ toute la configuration (numéro, prix, modèles, couleurs, FAQ…)
   ├─ lib/
   │  ├─ whatsapp.ts     # construction du message + URL wa.me
   │  └─ format.ts       # affichage des prix (« Sur devis »)
   ├─ components/
   │  ├─ Navbar.tsx  Hero.tsx  HowItWorks.tsx  Cards.tsx  ComingSoon.tsx  Metiers.tsx
   │  ├─ OrderForm.tsx  Advantages.tsx  Faq.tsx  FinalCta.tsx  Footer.tsx
   │  ├─ CardVisual.tsx  PhoneMock.tsx  Logo.tsx  Icon.tsx  Reveal.tsx
   │  └─ WhatsAppFloat.tsx
   └─ App.tsx
```
