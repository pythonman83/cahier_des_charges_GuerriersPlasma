# Guerriers Plasma — Page “Cahier des charges” (UI néon + navbar fixe)

Une page de présentation ultra-stylée avec **barre de navigation fixe et responsive**, 
**scroll fluide vers les sections**, **bouton “retour en haut” animé**, et **décor cyber néon**. 
Basée sur **Bootstrap 5.3** et **Font Awesome**. &#x20;

## Aperçu des fonctionnalités

* **Navbar fixe (sticky + fixed-top)** avec *burger* mobile, glow animé, ScrollSpy, et ombre dynamique au défilement. &#x20;
* **Scroll fluide** sur la page et **bouton “retour en haut”** avec légère parallaxe 
et respect de `prefers-reduced-motion`. &#x20;
* **Décor cyber** : fond dégradé, grille animée, éléments flottants, cartes/sections néon. &#x20;
* **Thème custom** via variables CSS (`--neon-blue`, `--electric-blue`, etc.).&#x20;
* **Barre de défilement personnalisée** (WebKit).&#x20;

## Structure du projet

```
/
├─ index.html
├─ styles/
│  └─ styles.css
├─ js/
│  └─ script.js
└─ images/
   └─ icone.png
```

* Les CDN **Bootstrap 5.3.0**, **Font Awesome 6.4.0**, et **Google Fonts 
(Orbitron, Exo 2)** sont chargés dans `index.html`.&#x20;
* Les liens de la navbar pointent vers : 
`#introduction`, `#prerequis`, `#architecture`, `#etapes`, `#visuels`, `#fonctionnalites`, `#ressources`.&#x20;

## Démarrage rapide

1. **Cloner / déposer** les fichiers ci-dessus dans un même dossier.
2. Ouvrir `index.html` dans un navigateur moderne, ou lancer un petit serveur local :

   * Python : `python -m http.server 8000` puis ouvrir `http://localhost:8000/`
3. Vérifier l’icône `images/icone.png`. Elle est référencée dans le `<head>`.&#x20;

## Dépendances front

* **Bootstrap 5.3.0** (bundle JS inclus en bas de page).&#x20;
* **Font Awesome 6.4.0** (icônes navbar, badges, etc.).&#x20;
* **Google Fonts** : Orbitron (titres) & Exo 2 (texte).&#x20;

## Comportements clés

### Navbar fixe + ScrollSpy

* La navbar est définie avec `fixed-top` et un **offset** 
configuré dans la balise `<body>` pour un ciblage propre des sections :
  `<body data-bs-spy="scroll" data-bs-target="#gp-navbar" data-bs-offset="76">`.&#x20;
* Activation ScrollSpy & ombre au scroll dans `script.js`.&#x20;

### Scroll fluide & “Retour en haut”

* `html { scroll-behavior: smooth; }` dans `styles.css`.&#x20;
* Bouton `#scrollToTop` visible après défilement, avec animation/parallaxe. &#x20;

### Thème & UI

* Palette **néon** via variables CSS, cartes de section, titres Orbitron, grille animée “tron-like”. &#x20;
* **Navbar “œuvre d’art”** (glow, soulignement animé, burger custom, backdrop-blur).&#x20;

## Personnalisation

### Modifier les liens du menu

Dans `index.html`, adapter les `href="#..."` des `<a.nav-link>` et les `id` des sections/ titres correspondants.&#x20;

### Ajuster la hauteur de compensation

La hauteur de la navbar est centralisée :

```css
:root { --nav-height: 74px; }
body { padding-top: var(--nav-height); }
```

Augmente/diminue `--nav-height` selon tes besoins.&#x20;

### Faire défiler pile sur le **titre** d’une partie

Si tu veux forcer l’alignement exact sous la navbar pour des titres porteurs d’`id`, ajoute un offset automatique :

```css
h1[id], h2[id], .section-title[id], section[id] {
  scroll-margin-top: calc(var(--nav-height, 74px) + 6px);
}
```

À placer en fin de `styles.css`. (Permet que l’ancre n’atterrisse pas “sous” la barre.)&#x20;

### (Optionnel) Fermer le menu burger au clic et scroller ensuite

Pour une UX mobile parfaite (fermeture du menu puis scroll précis), 
ajoute en fin de `js/script.js` un gestionnaire qui ferme le collapse **avant** de scroller. (Si tu l’as déjà, rien à faire.)

> Astuce : réutiliser l’instance `bootstrap.Collapse` du `#gpNavbarContent` 
et écouter `hidden.bs.collapse`, puis calculer la position avec `getBoundingClientRect()` et `offsetHeight` de la navbar.

## Accessibilité

* Respect de **`prefers-reduced-motion`** : les animations de scroll sont atténuées si l’utilisateur le préfère.&#x20;
* Contrastes élevés, focus visibles, titres hiérarchisés (`h1`, `h2.section-title`, etc.).&#x20;

## Performances / bonnes pratiques

* Les gros effets visuels utilisent des **dégradés CSS** et des **animations légères** (pas d’images lourdes imposées).&#x20;
* Évite d’empiler trop d’ombres portées sur mobile (garde la navbar et quelques cartes clés).&#x20;

## Licence

Projet pédagogique — libre d’adaptation dans le cadre de la formation et des exercices.

---

