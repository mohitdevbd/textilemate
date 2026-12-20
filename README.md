# TextileMate

![React](https://img.shields.io/badge/React-BBFF39?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-151815?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-151815?style=flat-square) ![Textile engineering](https://img.shields.io/badge/Textile%20engineering-151815?style=flat-square)

A collection of textile calculators for yarn conversion, fabric consumption and production planning.

[**Live preview ↗**](https://mohitdevbd.github.io/mohitdevbd/textilemate/) &nbsp; · &nbsp; [**Case study**](https://mohitdevbd.github.io/mohitdevbd/textilemate/case/) &nbsp; · &nbsp; [All projects](https://mohitdevbd.github.io/mohitdevbd/)

[![TextileMate — desktop and mobile screenshots](https://raw.githubusercontent.com/mohitdevbd/mohitdevbd/47fb55887fa94fe7d5e511b644cbcfc7dd968c1a/docs/screens/textilemate.jpg)](https://mohitdevbd.github.io/mohitdevbd/textilemate/)

## Case study · Checking yarn units before production

**The challenge**  
A buyer may quote yarn in Ne while a mill plans in Tex. Mixing the two values changes the meaning of a production estimate.

**Design decisions**  
I grouped the count systems in one converter so a planner can compare the results without entering the same quantity into separate tools.

**What you can verify**  
Start with 30 Ne, read the Tex value and reverse the conversion. Any small difference on return gives the planner a concrete way to inspect rounding.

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
