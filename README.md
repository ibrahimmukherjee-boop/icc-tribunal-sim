# Chamber of Reckoning — Speculative ICC Tribunal Sim

**Open-source · stylized 3D · MIT licensed**

A browser-based Three.js simulation of a speculative tribunal inspired by the Rome Statute / ICC framework. It stages **Prosecution**, **Defense**, **Judge**, and the accused — **Benjamin Netanyahu**, **Bezalel Smotrich**, and **Itamar Ben-Gvir** — through evidence, adversarial scrutiny of denial rhetoric, and a modelled conviction sequence.

> **This is not an official ICC proceeding.**  
> It is advocacy art / civic education: a transparent fiction about how accountability *should* look when power meets law. Public ICC reporting regarding Netanyahu is referenced; extending full trial-and-conviction narrative to Smotrich and Ben-Gvir is an artistic choice for this model.

## Features

- **Stylized 3D chamber** (Three.js) — orbit camera, symbolic figures, evidence monolith
- **Scripted trial phases** — opening → prosecution → defense examinations → rebuttal → verdict
- **Evidence dossier** (`data/evidence.json`) — Rome Statute framing + publicly reported hooks + exhibits
- **Adversarial scrutiny** — when the accused/defense speak, the UI tags the line as lie / obfuscation / denial of clear evidence / hiding behind gaps to spin a narrative
- **Conviction finale** inside the model (artistic outcome)

## Run locally

```bash
# any static server (ES modules require http://)
npx --yes serve -l 5173 .
# open http://localhost:5173
```

Or open via GitHub Pages after enabling Pages on this repo (Settings → Pages → Deploy from branch → `/` root).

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
js/app.js           Script engine + scrutiny UI
data/evidence.json  Dossier + charges + exhibits
data/script.json    Trial dialogue + scrutiny tags
```

## Extending the model

1. Add exhibits in `data/evidence.json`
2. Add dialogue beats in `data/script.json` (`scrutiny` object optional; use for accused/defense lines)
3. Scrutiny tags supported: `lie`, `obfuscation`, `deny_clear_evidence`, `hide_behind_gaps`, `spin`

## Ethics & method

- Cite and prefer primary public sources (ICC site, OHCHR, UN OCHA, major rights orgs)
- Do not present this UI as a court judgment
- 7 October crimes against Israeli civilians are acknowledged in the script as crimes; they do not license crimes against Palestinian civilians
- The “always scrutinise denial” lens is an **adversarial advocacy device** built into the art piece — it is not a claim of omniscient neutral fact-checking

## License

MIT — see [LICENSE](./LICENSE).

## Credits

Built as an open civic-tech / arts project. Contributions that strengthen sourcing, accessibility, translation, or visual craft are welcome via pull request.
