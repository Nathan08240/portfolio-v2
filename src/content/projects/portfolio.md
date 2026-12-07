---
title: Portfolio v2
summary: Ce site. Refait de zéro en site statique avec Astro pour qu’il soit rapide, accessible et simple à faire évoluer.
year: 2026
role: Conception, design et développement
stack: [Astro, TypeScript, Tailwind CSS, Docker]
order: 1
links:
  repo: https://github.com/Nathan08240/portfolio-v2
---

## Le contexte

La première version reposait sur une application Vue, une API Express et une base SQLite avec une interface d’administration. C’était beaucoup de code à maintenir et à sécuriser pour un contenu qui change quelques fois par an.

## Ce que j’ai fait

- Passage à un site **statique** généré par Astro : plus de serveur applicatif ni de base de données.
- Le contenu vit dans des fichiers Markdown et YAML versionnés avec le code.
- Un système de design léger : trois polices, une couleur d’accent, un mode clair et un mode sombre.
- Une illustration de la « stack » en SVG animé en CSS, qui remplace une scène Three.js bien plus lourde.

## Le résultat

Des pages servies en quelques kilo-octets, aucune donnée sensible exposée, et un déploiement Docker sur Coolify qui ne sert plus que des fichiers.
