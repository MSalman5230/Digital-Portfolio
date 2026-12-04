# msalman.cc

The source of [msalman.cc](https://msalman.cc), the portfolio of Masood Salman Choudhury, Senior AI Engineer.

The page leads with what I do (AI, data and full-stack), then a short experience timeline, professional projects written as case studies with filters by area, personal projects, skills and education. The downloadable CV lives at `/Masood_CV.pdf`.

## 🛠️ Stack

- [**Astro**](https://astro.build/): static site generator.
- [**TypeScript**](https://www.typescriptlang.org/): JavaScript with type syntax.
- [**Tailwind CSS**](https://tailwindcss.com/): utility-first CSS, with the colour themes in `src/globals.css` and a light/dark switch.
- [**Iconify**](https://iconify.design/) through `astro-icon`: icons.

## ✍️ Where the Content Comes From

All the page content is in `cv.json`. Its professional facts are copied **by hand** from my private `My-Experience` repository, which is the single source of truth:

- `profile.md`: titles, employment dates and locations, the employer context lines, SoftCrop IT, education and certifications.
- `projects/*.md`: one file per professional project. The `professionalProjects` entries use each file's front matter (`my_role`, `tracks`, `stack`, `numbers`) and its short sections (The Project, How I Built It, What It Does, Outcome), plus a few points from `## Details` on featured cards. The `## CV Bullets` sections are never copied here.

There is deliberately no sync script. When a fact changes, change it in `My-Experience` first, then update `cv.json` to match. Keep personal details such as the phone number and home location out of `cv.json`, because this repository is public.

How `cv.json` is laid out (`src/cv.d.ts` describes every field):

| Key | Section |
| :-- | :-- |
| `basics` | Name, headline, photo, summary, email, LinkedIn and GitHub links |
| `focusAreas` | "What I do": one pillar per track (`ai`, `data`, `fullstack`) |
| `work` | Experience timeline: context line, 2–3 highlights and main tools per job |
| `professionalProjects` | Case studies. `featured: true` gives a full card with technical details. The filter chips use each project's primary track, the first entry in `tracks` |
| `projects` / `moreProjects` | Featured personal projects, then the one-line "More on GitHub" list |
| `skills` | Skill groups: AI & LLMs, Data Engineering, Backend & Apps, Cloud & DevOps |
| `education` / `certificates` | Education and certifications |

## 📄 The PDF CV

`public/Masood_CV.pdf` is built from `My-Experience/cv/base-general.tex`, the general public CV (no phone number). To update it, from the `My-Experience` root:

```bash
python -I cv/build.py cv/base-general.tex --text
```

Then copy `cv/base-general.pdf` over `public/Masood_CV.pdf`, keeping that file name so the `/Masood_CV.pdf` link keeps working.

## 🚀 Getting Started

```bash
git clone https://github.com/MSalman5230/Digital-Portfolio.git
cd Digital-Portfolio
npm install
npm run dev
```

Then open [http://localhost:4321](http://localhost:4321/).

To change the default colour theme, set `basics.theme` in `cv.json` to one of the themes in `src/globals.css` (red, blue, green, cyber, pink, or the default orange). Visitors can also pick a theme and light or dark mode on the page.

## 🧞 Commands

| Command | Action |
| :-- | :-- |
| `npm run dev` or `npm start` | Starts a local development server at `localhost:4321` |
| `npm run build` | Type-checks with `astro check`, then builds the site into `./dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run deploy:vercel` | Deploys to Vercel |
| `npm run deploy:cloudflare` | Builds and deploys to Cloudflare Pages (run `wrangler login` first) |

## 📝 Credits and License

Built on the Astro portfolio template by [MiraHikari](https://github.com/MiraHikari/portfolio), itself refactored from [dev-portfolio](https://github.com/Smilesharks/dev-portfolio) by Smilesharks.

This project is [MIT](./LICENSE) licensed.
