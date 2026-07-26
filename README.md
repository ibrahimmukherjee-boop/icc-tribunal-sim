# Chamber of Reckoning — How an ICC Trial Should Work

**Open-source · stylized 3D · MIT licensed**

A browser-based Three.js model of **how the International Criminal Court should run this trial**: put genocide documentation on the record, fact-check denial rhetoric in real time, and convict **Benjamin Netanyahu**, **Bezalel Smotrich**, and **Itamar Ben-Gvir**.

> **Stance:** Netanyahu already faces ICC arrest warrants. This chamber models the full, fearless trial the Court should complete — and places Smotrich and Ben-Gvir in the same dock under individual and common-purpose responsibility.

**Live:** https://ibrahimmukherjee-boop.github.io/icc-tribunal-sim/  
**Repo:** https://github.com/ibrahimmukherjee-boop/icc-tribunal-sim

## What the model does

- **3D chamber** — Judge, Prosecution, Defense, three accused
- **Evidence exhibits** grounded in public ICC / ICJ / UN / NGO / OSINT records
- **Lie detection** on every accused/defense line — tags *lie*, *obfuscation*, *deny clear evidence*, *hide behind gaps*, *spin* — with **Refuted by** source links
- **Genocide documentation panel** — open platforms and GitHub datasets the Court should treat as core material
- **Guilty verdict** — the accountability outcome this model insists on

## Genocide documentation (linked in-app)

| Resource | Link |
| --- | --- |
| Forensic Architecture — Cartography of Genocide | https://forensic-architecture.org/investigation/a-cartography-of-genocide |
| Airwars — Gaza Patterns of Harm | https://gaza-patterns-harm.airwars.org/ |
| Airwars archive | https://airwars.org/ |
| Tech for Palestine — palestine-datasets (GitHub) | https://github.com/TechForPalestine/palestine-datasets |
| TentNetFA (FA collab, GitHub) | https://github.com/algorithmicgovernance/TentNetFA |
| ICJ — South Africa v. Israel | https://www.icj-cij.org/case/192 |
| ICC — Situation in Palestine | https://www.icc-cpi.int/palestine |
| OHCHR — Palestine | https://www.ohchr.org/en/countries/palestine |
| UN OCHA oPt | https://www.ochaopt.org/ |
| Amnesty — Israel/OPT | https://www.amnesty.org/en/location/middle-east-and-north-africa/middle-east/israel-and-the-occupied-palestinian-territories/ |
| Human Rights Watch | https://www.hrw.org/middle-east/north-africa/israel/palestine |
| B'Tselem | https://www.btselem.org/ |
| Euro-Med Monitor | https://euromedmonitor.org/en |

## Run locally

```bash
npx --yes serve -l 5173 .
# http://localhost:5173
```

## Controls

| Input | Action |
| --- | --- |
| **Advance** / `→` / `Space` | Next beat |
| **Back** / `←` | Previous beat |
| **Jump to verdict** | Skip to conviction |
| Drag on canvas | Orbit chamber |

## Project layout

```
index.html          UI shell
css/style.css       Visual system
js/scene.js         Three.js chamber
js/app.js           Trial engine + lie detection UI
data/evidence.json  Charges, exhibits, genocide doc links
data/script.json    Trial dialogue + scrutiny / refutes_with
```

## Extending

1. Add docs in `data/evidence.json` → `genocide_documentation`
2. Add beats in `data/script.json` with `scrutiny.refutes_with` URL arrays
3. Tags: `lie`, `obfuscation`, `deny_clear_evidence`, `hide_behind_gaps`, `spin`

## Method

- Prefer primary public sources (ICC, ICJ, OHCHR, OCHA, Forensic Architecture, Airwars, major rights orgs, open datasets)
- 7 October crimes against Israeli civilians are crimes; they do not licence crimes against Palestinian civilians
- Lie detection is built as the Court’s real-time answer to denial — not as a soft “both-sides” gloss

## License

MIT — see [LICENSE](./LICENSE).
