<p align="center">
  <a href="https://streamyfin.app"><img src="https://raw.githubusercontent.com/streamyfin/.github/refs/heads/main/streamyfin-github-banner.png" alt="Streamyfin" width="100%"></a>
</p>

<h1 align="center">Website</h1>

<p align="center">
  The source of <a href="https://streamyfin.app">streamyfin.app</a>: what the app does, screenshots, and where to download it.
</p>

<p align="center">
  <a href="https://streamyfin.app"><img alt="Website" src="https://img.shields.io/badge/Website-streamyfin.app-9334E9?style=flat-square"></a>
  <a href="https://discord.streamyfin.app"><img alt="Discord" src="https://img.shields.io/badge/Discord-join-5865F2?style=flat-square&logo=discord&logoColor=white"></a>
  <a href="https://www.reddit.com/r/streamyfin/"><img alt="Reddit" src="https://img.shields.io/badge/Reddit-r%2Fstreamyfin-FF4500?style=flat-square&logo=reddit&logoColor=white"></a>
</p>

## Run it

You need Node.js and npm.

```bash
npm ci
npm run dev
```

The site opens on [localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site, reloads as you edit |
| `npm run build` | Production build |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |

## Where things are

It is a [Next.js](https://nextjs.org/) site, in TypeScript with Tailwind CSS.

| Folder | What it holds |
| --- | --- |
| `app/` | The page, its title and description, the icons and the share image |
| `components/` | The sections of the page: header, carousels, downloads, footer |
| `lib/` | Small helpers, such as the dates of the winter logo |
| `public/` | Images and `humans.txt` |

The logo, the colors and the sentences come from the [brand guide](https://github.com/streamyfin/.github/tree/main/brand).

## Contribute

Fixes and ideas are welcome. For a large change, open an issue first.

## Questions and bugs

[Open an issue](https://github.com/streamyfin/streamyfin.app/issues) here for the website. For the app, use the [Streamyfin repository](https://github.com/streamyfin/streamyfin/issues).
