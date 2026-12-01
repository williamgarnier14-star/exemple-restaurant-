# Velora — site d'exemple Novara (restaurant gastronomique)

Site vitrine haut de gamme construit selon la méthode `novara-starter`. Sert de démonstration aux clients Novara.

> **Contenu fictif** : nom, chef, menus, prix, avis, adresse et téléphone sont inventés. Les avis ne doivent pas être repris sur un site réel.

## Direction artistique
- **Noir encre & or doux** : fond `#0c0b0a`, texte `#f4efe6`, accent `#c9a96e`
- **Polices** : Cormorant Garamond (titres) + Inter (texte), hébergées dans `assets/fonts/` (aucune requête vers Google)
- **Logo** : monogramme « V » doré (`assets/emblem.svg`, `assets/logo.svg`, `favicon.svg`)

## Animations
- **Signature** : rideau d'ouverture, le monogramme se dessine trait par trait puis se lève sur le hero (1re visite de la session, cliquable pour passer)
- **Hero** : photo qui recule doucement, titre révélé ligne par ligne
- **Images** : dévoilement en rideau au scroll
- **Galerie** : défilement horizontal piloté par le scroll (ordinateur), glissement au doigt (mobile)
- **Détails** : menus en onglets, compteurs animés, header qui se condense, parallaxe légère, barre « Réserver » sur mobile
- `prefers-reduced-motion` respecté : toutes les animations se coupent

## Sections
Accueil · La Maison · Mot du chef · Menus (onglets) · Le Chef · Galerie · Avis · Réservation · Nous trouver

## Fichiers
- `index.html`, `main.js` (aucun JavaScript inline), `input.css`, `tailwind.config.js`, `styles.css`
- `mentions-legales.html`, `confidentialite.html` (version démo), `404.html`, `robots.txt`, `sitemap.xml`
- `vercel.json` : en-têtes de sécurité (CSP stricte, HSTS…) et URL propres
- `docs/securite-conformite.md` : checklist Novara

## Personnaliser pour un vrai client
1. Textes, menus, prix, horaires : `index.html` (et les données structurées en haut du fichier)
2. Photos : remplacer les fichiers de `assets/img/` (WebP, mêmes noms)
3. Couleurs : `tailwind.config.js`, puis `npx tailwindcss@3 -i input.css -o styles.css --minify`
4. Formulaire : le brancher sur un outil (Zenchef, TheFork, Formspree) et ajouter son domaine dans la CSP de `vercel.json`
5. Domaine : remplacer `velora.exemple.fr` dans `index.html`, `robots.txt` et `sitemap.xml`
6. Pages légales : remplacer la version démo par les vraies informations du client

## Crédits photos
Unsplash (licence Unsplash, usage libre y compris commercial) :
hero 1414235077428-338989a2e8c0 · salle 1550966871-3ed3cdb5ed0c · assiette 1467003909585-2f8a72700288 · chef 1577219491135-ce391730fb2c · dessert 1565958011703-44f9829ba187 · bar 1470337458703-46ad1756a187 · terrasse 1559339352-11d035aa65de · façade 1579027989536-b7b1f875659b · cuisine 1551218808-94e220e084d2

## Hébergement
Vercel, depuis la branche `main`. Aucun réglage de build : site statique.
