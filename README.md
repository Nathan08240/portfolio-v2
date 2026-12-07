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

`docker build --build-arg SITE_URL=https://mon-domaine.fr -t portfolio .` puis le conteneur écoute sur le port 3000.
Dans Coolify : type Dockerfile, port 3000, variable de build `SITE_URL`. L’ancien volume `/app/data` n’est plus utilisé.
