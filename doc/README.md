# Pimfolio

A static Astro and Tailwind implementation of [Pimfolio](https://pimfolio.framer.website/). The home page, work index, three case studies and error page share navigation, footer, controls and local assets.

- [Brief](brief.md)
- [Decisions](decisions.md)
- [Tasks](tasks.md)
- [Handoff](handoff.md)
- [Home page spec](home-spec.md)
- [Content audit](content-audit.md)

Run from `clients/pimfolio` using npm and the included lockfile.

```powershell
npm.cmd ci
npm.cmd run dev
```

Build and preview with `npm.cmd run build` and `npm.cmd run preview -- --host 127.0.0.1 --port 4327`. In a second terminal run `node doc/verify.mjs` with Chrome installed. The browser checks write screenshots to `doc/output/`.
