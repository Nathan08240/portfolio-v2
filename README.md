# Portfolio de Nathan Brancos

Site statique construit avec [Astro](https://astro.build) et Tailwind CSS, servi par nginx dans Docker (déployé sur Coolify).

## Démarrer

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # vérifie les types puis génère dist/
pnpm preview   # sert dist/ en local
```

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Nom, rôle, accroche, liens, CV, bio, compétences | `src/data/site.ts` |
| Expériences et formation | `src/content/experiences.yaml` |
| Projets (un fichier Markdown par projet) | `src/content/projects/*.md` |
| Images des projets | `src/assets/` puis `cover: ../../assets/mon-image.png` dans le projet |
| CV | `public/cv.pdf` puis `cv: '/cv.pdf'` dans `site.ts` |

Mettre `draft: false` dans `src/data/site.ts` retire le bandeau « Maquette ». Dans un projet, `draft: true` l’affiche comme exemple.

## Déploiement

`docker build -t portfolio .` puis le conteneur écoute sur le port 3000. Le site est servi sur https://nbrcs.pro (modifiable avec `--build-arg SITE_URL=...`).
Dans Coolify : type Dockerfile, port 3000, rien d’autre à régler. L’ancien volume `/app/data` n’est plus utilisé.
