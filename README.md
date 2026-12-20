# TextileMate

![React](https://img.shields.io/badge/React-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-151815?style=flat-square) ![Textile engineering](https://img.shields.io/badge/Textile%20engineering-151815?style=flat-square)

A collection of textile calculators for yarn conversion, fabric consumption and production planning.

## Explore a production calculation

1. Open the yarn count converter with its default input of **30 Ne**.
2. Read the result in Tex. Select Tex as the input system and enter that result to check the conversion back to Ne.
3. Open the woven yarn consumption tool and vary one input at a time to see how it changes the estimate.

> [!NOTE]
> Check the unit system and rounding before comparing results. Treat the outputs as planning estimates and verify them against your own specifications.

## Run locally

Use Node.js 22.13+ or 24 and npm. From the repository root, run

```bash
npm ci --legacy-peer-deps
npm run dev
```

Open the URL printed in the terminal. Run `npm run build` to create a production build.

## Explore the code

- [Yarn count converter](./components/YarnCountConverter.tsx)
- [Woven yarn consumption](./components/WovenYarnConsumption.tsx)

---

[More projects by Mohit](https://github.com/mohitdevbd?tab=repositories)
