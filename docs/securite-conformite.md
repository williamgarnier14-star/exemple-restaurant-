# Sécurité et conformité — checklist Novara

À appliquer sur chaque site client avant la mise en ligne. Les points marqués **[obligatoire]** relèvent de la loi française ou européenne. Les autres sont les standards Novara.

> Ce document est un guide pratique, pas un avis juridique. En cas de doute sur une activité réglementée (santé, droit, finance, immobilier…), faire valider les mentions par le client ou son conseil.

---

## 1. Sécurité technique

### En-têtes HTTP (déjà configurés dans `vercel.json`)
| En-tête | Protège contre |
| --- | --- |
| `Strict-Transport-Security` | Connexions non chiffrées (force le HTTPS) |
| `Content-Security-Policy` | Injection de scripts (XSS), chargement de ressources non prévues |
| `X-Frame-Options` + `frame-ancestors 'none'` | Le site affiché à l'intérieur d'un autre site (clickjacking) |
| `X-Content-Type-Options` | Fichiers interprétés avec le mauvais type |
| `Referrer-Policy` | Fuite de l'adresse complète des pages vers d'autres sites |
| `Permissions-Policy` | Accès inutile à la caméra, au micro, à la localisation |
| `Cross-Origin-Opener-Policy` | Manipulation de la page par une fenêtre ouverte depuis un autre site |

**Adapter la CSP quand on ajoute un service tiers.** Exemples :
- Formulaire Formspree : `form-action 'self' https://formspree.io;` et `connect-src 'self' https://formspree.io;`
- Carte Google Maps intégrée : `frame-src 'self' https://www.google.com;`
- Vidéo YouTube : `frame-src 'self' https://www.youtube-nocookie.com;`
- GSAP sur CDN : `script-src 'self' https://cdn.jsdelivr.net;`
- Widget de réservation (Zenchef, TheFork, Planity…) : ajouter son domaine dans `script-src`, `frame-src` et `connect-src` selon sa documentation.

Après chaque mise en ligne, contrôler la note sur **securityheaders.com** (objectif : A) et ouvrir la console du navigateur pour vérifier qu'aucune ressource n'est bloquée.

### Scripts et dépendances
- Aucun script inutile. Chaque script tiers est une porte d'entrée.
- Scripts sur CDN : version exacte (`gsap@3.12.5`, jamais `@latest`) et, quand le CDN le fournit, attribut `integrity` (SRI) + `crossorigin="anonymous"`.
- Pas de JavaScript dans le HTML (`onclick=""`, `<script>` inline) : tout dans `main.js`. C'est ce qui permet une CSP stricte.
- Liens externes ouverts dans un nouvel onglet : `target="_blank" rel="noopener noreferrer"`.

### Secrets et dépôt
- **Jamais** de clé d'API, mot de passe ou jeton dans le code ou dans GitHub. Si un service en exige un, passer par les variables d'environnement Vercel et une fonction serveur.
- Les clés publiques (ex. identifiant de formulaire Formspree) peuvent être dans le code : elles sont faites pour.
- Dépôt GitHub du client en **privé**.

### Formulaires
- Envoi en HTTPS vers un service fiable (Formspree, Tally, Airtable, Netlify Forms…), jamais vers une adresse e-mail en `mailto:` seule.
- **Anti-spam** : champ piège invisible (honeypot) + protection du service (reCAPTCHA invisible ou Turnstile si le spam persiste).
- Validation côté navigateur (`required`, `type="email"`, `maxlength`) et côté service.
- Ne demander que les données nécessaires (principe de minimisation du RGPD).
- Mention sous le formulaire **[obligatoire]** : « Vos données servent uniquement à répondre à votre demande. Voir notre politique de confidentialité. »
- Pas de case pré-cochée pour une inscription newsletter **[obligatoire]**.

Modèle de formulaire avec honeypot :
```html
<form action="https://formspree.io/f/XXXXXXX" method="POST" class="grid gap-4">
  <label class="grid gap-2">Nom <input name="nom" required maxlength="100" autocomplete="name" /></label>
  <label class="grid gap-2">E-mail <input name="email" type="email" required maxlength="150" autocomplete="email" /></label>
  <label class="grid gap-2">Message <textarea name="message" required maxlength="2000" rows="5"></textarea></label>
  <!-- Honeypot : invisible pour les humains, rempli par les robots -->
  <div class="hidden" aria-hidden="true"><label>Ne pas remplir <input name="_gotcha" tabindex="-1" autocomplete="off" /></label></div>
  <p class="text-sm text-muted">Vos données servent uniquement à répondre à votre demande. <a href="/confidentialite" class="underline">Politique de confidentialité</a>.</p>
  <button type="submit" class="btn btn-primary">Envoyer</button>
</form>
```

### Domaine et e-mails
- Domaine au **nom du client** (c'est son actif), avec renouvellement automatique.
- HTTPS automatique sur Vercel : vérifier le cadenas sur `www` et sans `www`, avec redirection de l'un vers l'autre.
- Si le client a des e-mails sur son domaine : enregistrements **SPF, DKIM et DMARC** configurés (sinon ses e-mails finissent en spam et son domaine peut être usurpé).

### Accès et sauvegardes
- Comptes (Vercel, GitHub, registrar du domaine, service de formulaire) protégés par **double authentification**.
- Le code sur GitHub est la sauvegarde : chaque modification passe par un commit.
- Remettre au client la liste de ses accès à la livraison.

---

## 2. Obligations légales (France)

### Mentions légales **[obligatoire]**
Page `mentions-legales.html`, accessible depuis toutes les pages (pied de page). Elle doit indiquer :
- Pour une entreprise : raison sociale, forme juridique, capital, adresse du siège, SIRET ou numéro RCS/RNE, TVA intracommunautaire, téléphone et e-mail.
- Pour un entrepreneur individuel : nom, prénom, adresse, SIRET, contact.
- Le directeur de la publication.
- L'hébergeur : nom, adresse, contact.
- Professions réglementées : ordre ou chambre, titre, règles professionnelles, assurance.
- Vente à des particuliers : coordonnées du **médiateur de la consommation**.

### Politique de confidentialité (RGPD) **[obligatoire dès qu'on collecte une donnée]**
Page `confidentialite.html`. Un formulaire de contact suffit à la rendre obligatoire. Elle précise : responsable, données, finalités, base légale, durée de conservation, destinataires et sous-traitants, transferts hors UE, droits et contact, recours à la CNIL.

### Cookies et traceurs **[obligatoire]**
- Par défaut, les sites Novara n'utilisent **aucun cookie non essentiel** : pas de bandeau nécessaire.
- Mesure d'audience : privilégier une solution **sans cookie** (Vercel Web Analytics, Plausible, Matomo configuré en mode exempté) et la mentionner dans la politique de confidentialité.
- Dès qu'on ajoute Google Analytics, un pixel Meta, une vidéo YouTube classique ou tout traceur publicitaire : **bandeau de consentement obligatoire**, avec « Tout refuser » aussi visible que « Tout accepter », et aucun traceur déposé avant le choix.
- Vidéos YouTube : utiliser `youtube-nocookie.com`.

### Polices Google Fonts
Charger les polices depuis les serveurs de Google transmet l'adresse IP du visiteur à Google. Une décision allemande l'a jugé contraire au RGPD sans consentement. **Recommandation Novara : héberger les polices sur le site** pour les sites livrés.
- Télécharger les fichiers `woff2` (Fontsource ou google-webfonts-helper) dans `assets/fonts/`.
- Les déclarer en `@font-face` dans `input.css` avec `font-display: swap`.
- Retirer les liens `fonts.googleapis.com` et `fonts.gstatic.com` du HTML et de la CSP.

### CGV **[si le client vend en ligne]**
Conditions générales de vente obligatoires pour la vente à distance (prix, livraison, droit de rétractation de 14 jours, garanties, médiateur). Hors périmètre d'un site vitrine standard : le signaler au client si besoin.

### Accessibilité
- Les standards Novara (contrastes, textes alternatifs, clavier, focus, `prefers-reduced-motion`) sont appliqués à tous les sites.
- L'European Accessibility Act s'applique en France depuis juin 2025 à certains services numériques (notamment l'e-commerce). Les microentreprises de services en sont exemptées. Vérifier pour les clients plus importants ou qui vendent en ligne.

### Droits sur les contenus
- Photos : uniquement celles du client, sous licence libre (Unsplash, Pexels) ou achetées. Noter les crédits dans le README et les mentions légales.
- Polices : licence compatible avec le web (Google Fonts, Fontshare, ou licence achetée).
- Pas de logo, marque ou visuel d'un tiers sans autorisation.
- Avis clients : uniquement de vrais avis. Les faux avis sont une pratique commerciale trompeuse.

---

## 3. Contrôle avant mise en ligne

- [ ] `securityheaders.com` : note A minimum
- [ ] Console du navigateur : aucune erreur, aucune ressource bloquée par la CSP
- [ ] HTTPS sur toutes les variantes du domaine, redirection www vérifiée
- [ ] Mentions légales complètes, aucun `[crochet]` restant
- [ ] Politique de confidentialité à jour avec les outils réellement utilisés
- [ ] Aucun traceur avant consentement (ou aucun traceur du tout)
- [ ] Formulaire : honeypot, mention RGPD, envoi testé et reçu
- [ ] Aucun secret dans le code, dépôt privé
- [ ] Liens externes en `rel="noopener noreferrer"`
- [ ] `robots.txt` et `sitemap.xml` avec le bon domaine
- [ ] Page 404 fonctionnelle
- [ ] Crédits photos et licences notés
- [ ] Accès remis au client, double authentification activée
