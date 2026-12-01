---
title: "Vectopen 0.2.5-beta : des SVG de 500 000 formes en quelques secondes, motifs, effets de forme en direct, impression et une interface plus claire"
date: 2026-11-30
summary: "61 changements depuis la 0.2.4 : un SVG de 500 000 formes s'ouvre en 5,6 s au lieu de 71 s, avec dix fois moins de mémoire ; motifs non destructifs ; 17 effets de forme en direct ; impression avec un vrai aperçu ; couteau, ciseaux et gomme vectorielle ; jeux de raccourcis Affinity, Illustrator et Inkscape ; une nouvelle fenêtre de Réglages ; et l'application ne consomme plus de processeur au repos."
tags: [release, performance, patterns, effects, print, interface]
draft: false
---

La [0.2.4-beta](./post.html?p=2026-11-vectopen-0-2-4-beta) est sortie le
23 novembre. Une semaine et **61 changements** plus tard, voici la
**0.2.5-beta**. Elle se concentre sur trois choses : les **très gros
documents**, le **travail de production** (motifs, effets en direct,
impression) et une interface qui a le même aspect et le même comportement
dans les trois modes.

**[Télécharger la 0.2.5-beta &rarr;](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**
&nbsp;Windows (installateur .exe ou .zip) · macOS universel (.dmg / .zip) · Linux (.deb, .rpm, .tar.gz) · Android (.apk, aperçu)

Si vous avez déjà la 0.2.4, l'avis de nouvelle version apparaît dans la
fenêtre du logo et l'installe en un clic. Les captures utilisent l'interface
en anglais.

## 0.2.4 et 0.2.5 en un coup d'œil

| | 0.2.4-beta | 0.2.5-beta |
|---|---|---|
| Ouvrir un SVG de 500 000 formes | 71 s · 20,7 Go de RAM | **5,6 s · 2,1 Go** |
| Processeur sans rien toucher | ≈40 % d'un cœur (≈70 % avec 500 000 formes) | **≈0 %** (redessine seulement quand quelque chose change) |
| Mémoire par forme simple dans les très gros documents | ≈13 Ko | **≈130 octets** |
| Mémoire par rectangle | 19,5 Ko | **12,8 Ko** |
| Créer 12 000 formes d'affilée | 9,1 s | **1 s** |
| Blocage juste après avoir créé 3 000 formes | 19 s | **0,1 s** |
| Faire glisser une sélection de 20 000 formes | 126 ms par image | **74 ms** |
| La relâcher | 1,3 s | **0,8 s** |
| Faire défiler une page de 20 000 formes, en zoom arrière | 27 ms par image | **0,5 ms** |
| Motifs | — | **30 intégrés**, plus les vôtres depuis une sélection ou une image |
| Effets de forme en direct | — | **17** (arc, vague, torsion, répétition radiale, décalage…) |
| Impression | — | **Imprimante ou PDF**, mosaïque, traits de coupe, fond perdu |
| Découpe de tracés | — | **Couteau, ciseaux, gomme vectorielle** |
| Jeux de raccourcis | Vectopen | **Vectopen, Affinity Designer, Illustrator, Inkscape** |
| Fenêtre de réglages | 5 petits onglets | **8 catégories avec recherche** |
| Avertissements du débogueur | 48 | **0** |
| Tests unitaires automatiques | 860+ | **1 047** (et des centaines de vérifications de bout en bout) |

Et face à d'autres éditeurs, en ouvrant le même SVG de 500 000 formes sur le
même PC :

| | Prêt à travailler | Mémoire |
|---|---|---|
| **Vectopen 0.2.5** | **5,6 s** | **2,1 Go** |
| VectorCraft | ≈7,8 s | 2,9 Go |
| Vectopen 0.2.4 | 71 s | 20,7 Go |
| Inkscape | n'a pas fini en 40 min | — |

## 1. Les très gros documents, enfin rapides

Les gros SVG sont maintenant lus par du code natif sur tous les cœurs du
processeur. Les formes simples qui se suivent (rectangles, ellipses, étoiles,
polygones et tracés d'une seule couleur sans effets) ne sont plus un objet
chacune : elles sont regroupées en **lots de 512 dessinés en un seul
maillage**. Quand vous cliquez sur l'une d'elles, elle redevient une forme
normale à la même place dans l'empilement et se modifie comme d'habitude. Le
fichier `.vtp` ne change pas : les versions précédentes l'ouvrent toujours.

- 500 000 formes : environ **360 i/s** avec tout à l'écran et **800 i/s** à
  100 % ; cliquer sur une forme prend ≈35 ms.
- En zoom arrière, une page de milliers de formes est mise en cache comme
  texture (27 ms → 0,5 ms par image pendant le défilement). Dans les documents
  de 8 pages ou plus, les pages éloignées se mettent en veille.
- Vectopen **ne redessine plus au repos** : le ventilateur de votre portable
  reste silencieux.

![50 000 formes sur une page, dans l'interface Pro](../media/shots/025_50000_figuras.webp)

## 2. Motifs non destructifs

Nouveau panneau **Motifs**, à côté des Effets (dans Smart et Modern, le bouton
**Motifs** de la barre du haut ; dans Pro, un onglet et un bouton de la
barre). Un motif est une **ressource du document** : plusieurs objets peuvent
le partager et le modifier (couleur, fond, taille, épaisseur, variation) les
met tous à jour. L'échelle, la rotation, le décalage et l'opacité
appartiennent à chaque objet. Retirer le motif rétablit le remplissage
précédent.

- Bibliothèque intégrée : **Géométriques** (rayures, points, grille, damier,
  zigzag, hexagones, vagues, hachures…), **Décoratifs** (étoiles, cœurs,
  fleurs, feuilles, écailles, confettis), **Textures** (bruit, grain, papier,
  tissu) et **Matériaux** (brique, bois, pierre, carrelage).
- **Depuis la sélection** transforme vos objets en motif vectoriel ;
  **Depuis une image** en crée un à partir d'un bitmap.
- Fonctionne sur les rectangles, ellipses, étoiles, polygones, tracés avec
  trous, groupes et résultats booléens. Exporté en vrai `<pattern>` en SVG et
  en mosaïque en PDF.
- 2 000 formes avec motifs se dessinent en environ 2 ms par image.

![Six formes, six motifs et le panneau Motifs](../media/shots/025_patrones.webp)

## 3. Effets de forme en direct

Le panneau **Effets** a un nouveau groupe **Forme**, comme les effets de
chemin d'Inkscape ou le panneau Aspect d'Illustrator : **Décaler le tracé,
Arrondir les angles, Miroir, Répétition radiale et en grille, Transformer,
Rugosité, Zigzag, Contracter et dilater, Torsion, Arc, Vague** et d'autres.
Ils sont non destructifs : modifiez-les, désactivez-les, enregistrez-les ou
**Développez**-les en vrais tracés.

Ils fonctionnent sur les formes, les **traits de pinceau** (le trait garde
son style et sa pression), le **texte** (les lettres se courbent et gardent
leurs trous et leurs couleurs) et les **groupes** (un seul arc pour tout le
groupe). La sélection, le clic et l'export suivent la forme obtenue.

![Arc sur un titre, répétition radiale d'un pétale, vague et torsion](../media/shots/025_efectos_forma.webp)

## 4. Impression

**Imprimer (Ctrl+P)** envoie vos pages vers n'importe quelle imprimante du
système (CUPS sous Linux et macOS, impression Windows) ou les enregistre en
PDF : copies, plage de pages, papier, ajuster / 100 % / **mosaïque** pour les
affiches, recto verso, **traits de coupe** et fond perdu. L'aperçu à droite
montre **la vraie feuille** telle qu'elle sera imprimée.

![La boîte de dialogue Imprimer avec un vrai aperçu de la feuille](../media/shots/025_imprimir.webp)

## 5. Édition de tracés et dessin

- **Couteau** (tracez une ligne), **Ciseaux** (cliquez sur un contour) et
  **Gomme vectorielle** (faites glisser ; `[` et `]` changent sa taille).
- **Actions sur les nœuds** : supprimer en gardant la forme, **Joindre**,
  **Joindre par une ligne**, **Diviser**, Simplifier et Fermer / ouvrir, dans
  un panneau qui explique chaque action.
- Moins de nœuds lors de la conversion en courbes, de la vectorisation
  (−50 % à −77 %) et du dessin au pinceau, sans déformer la forme.
- **Pinceau vers remplissage vectoriel** : cochez *À la fin, convertir en
  remplissage (SVG)* et chaque trait devient une forme remplie modifiable dès
  que vous relâchez le stylet, en une seule étape d'annulation. Un bouton
  convertit les traits déjà dessinés.

![Le panneau Pinceau avec la nouvelle option de remplissage vectoriel](../media/shots/025_pincel_relleno.webp)

## 6. Une interface plus claire et cohérente

Les **Réglages** ont été refaits à la manière de Blender et Godot : des
catégories avec icônes à gauche (Interface et fenêtre, Thème et couleurs,
Dessin par défaut, Règles et repères, Magnétisme, Édition et fichiers,
Panneaux, Intégrations IA), un **champ de recherche** et une fenêtre compacte
que l'on peut **déplacer** n'importe où.

![La nouvelle fenêtre de Réglages](../media/shots/025_configuracion.webp)

![Rechercher « guide » ne laisse que les catégories qui le contiennent](../media/shots/025_configuracion_buscar.webp)

**Jeux de raccourcis** : le panneau Clavier propose désormais les
dispositions **Vectopen, Affinity Designer, Adobe Illustrator et Inkscape**,
pour que vos mains sachent déjà où tout se trouve.

![Clavier et souris avec le jeu de raccourcis Adobe Illustrator](../media/shots/025_atajos.webp)

Tous les **panneaux d'outils** partagent maintenant le style sobre et plat du
panneau Calques : mêmes titres de section, mêmes interrupteurs, cases à
cocher et listes déroulantes, plus de boutons bleu vif.

![Panneaux d'outils : Formes, Texte, Bézier, Éclairage, Fusion et Tableau](../media/shots/025_paneles.webp)

Autres détails :

- Le sélecteur de couleur de Smart a des pastilles **Remplissage / Contour**
  (et ⇄ pour les échanger), comme Pro.
- **Pro** : logo et nom à gauche (comme dans Modern), un bouton **Exporter**
  avec texte, un bouton Motifs, des boutons un peu plus grands, et cliquer
  sur l'onglet actif **replie son groupe**, comme dans Affinity.
- **Insérer un tableau** se trouve dans le panneau Texte ; les nouveaux
  tableaux sont plus sobres et le panneau Tableau ne cache plus le tableau.
- La boîte *Enregistrer les modifications ?* est plus claire : **Enregistrer**
  en vert, **Ne pas enregistrer** en rouge, Annuler neutre.

![Pastilles Remplissage et Contour dans le sélecteur de couleur de Smart](../media/shots/025_relleno_trazo.webp)

![L'interface Pro](../media/shots/025_pro.webp)

## Aussi dans cette version

- **Éclairage 2D** : une lumière peut rester sur sa propre page ; nouvelles
  lumières **linéaires / de zone** et **gobos** (fenêtre, store, feuilles,
  points ou votre propre image) ; biseau et relief 3D éclairés par la scène ;
  lumières et ombres exportées en SVG et PDF.
- **Mise en page** : réglages Auto Layout par élément avec poignées sur le
  canevas, fusion de données avec photos, index des pages mis à jour
  automatiquement, gabarits pairs / impairs et planches.
- **Recolorer l'illustration**, **tranches d'export** et un **curseur**
  moderne et accessible.
- Corrections : glissements qui sautaient parfois l'historique d'annulation,
  retourner puis glisser, Maj + clic sur les nœuds, Échap pour désélectionner,
  lecture des fichiers plus sûre, et plus encore.

## On recherche des développeurs iOS et macOS, et des dons

Vectopen est fait par **une seule personne**, sans entreprise derrière, sans
comptes, sans télémétrie et sans édition payante. Deux plateformes ont besoin
de personnes qui possèdent le matériel :

- **Développeur macOS** : la version universelle (Intel et Apple Silicon) est
  compilée sous Linux et **n'a pas encore été confirmée sur un vrai Mac**. Je
  cherche quelqu'un avec un Mac pour la tester sérieusement, aider à la
  **signature et à la notarisation** pour que macOS cesse d'avertir, et
  apporter le vectoriseur IA aux **Mac Intel** (une expérience d'ONNX Runtime
  est un plus).
- **Développeur iOS / iPadOS** : quelqu'un avec un Mac et **Xcode** qui peut
  **exporter Vectopen pour iPad et iPhone**, le signer et le tester sur de
  vrais appareils. Godot prend déjà en charge iOS ; il faut des mains pour
  compiler, tester et adapter l'interface au tactile et à l'Apple Pencil.

Si vous pouvez aider, écrivez-moi sur [Telegram](https://t.me/vectopen) ou
[Reddit](https://www.reddit.com/r/Vectopen_editor/), ou ouvrez un ticket sur
[GitHub](https://github.com/malabo1990/-Vectopen/issues).

Les **dons** me permettent de consacrer plus d'heures à Vectopen et
d'arriver plus vite à tout cela (iPad, versions signées, CMJN, version web…).

**[Soutenir sur GitHub Sponsors &rarr;](https://github.com/sponsors/malabo1990)**
&nbsp;(mensuel ou ponctuel)

Si vous ne pouvez pas donner, mettre une étoile au
[dépôt](https://github.com/malabo1990/-Vectopen), essayer la bêta et signaler
ce qui ne marche pas aide aussi beaucoup.

## Problèmes connus

- **Windows** : l'onglet **Vectoriser** a besoin du *Visual C++
  Redistributable* de Microsoft et de DirectML ; s'il ne s'ouvre pas,
  installez le redistribuable Visual C++.
- La couleur **CMJN** pour l'impression professionnelle n'est pas encore là
  (PDF, EPS et impression utilisent le RVB).
- Les versions ne sont pas encore signées : sous Windows, choisissez *Informations
  complémentaires → Exécuter quand même* ; sous macOS, clic droit sur
  l'application → *Ouvrir* la première fois.

Les notes complètes sont sur
**[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**.
Un bug ? Dites-le-nous sur [Telegram](https://t.me/vectopen),
[Reddit](https://www.reddit.com/r/Vectopen_editor/) ou
[GitHub](https://github.com/malabo1990/-Vectopen/issues).
