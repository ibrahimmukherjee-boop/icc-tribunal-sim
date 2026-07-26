# Chamber of Reckoning — Trial Before the Trial

**Open-source · 3D evidentiary chamber · MIT**

This is the **trial before the trial**: the open record of the genocide in Gaza, read aloud against **Benjamin Netanyahu**, **Bezalel Smotrich**, and **Itamar Ben-Gvir**. The ICC warrants are real. The ICJ genocide case is real. The named fatality datasets are real. This chamber puts that reality on the record.

**Live:** https://ibrahimmukherjee-boop.github.io/icc-tribunal-sim/  
**Repo:** https://github.com/ibrahimmukherjee-boop/icc-tribunal-sim

## What you get

- **3D chamber** — Judge, Prosecution, Defense, three accused
- **Exhibits** tied to public court dockets and open data
- **Lie detection** on every accused/defense line — *lie / obfuscation / deny clear evidence / hide behind gaps / spin* — with **Refuted by** links
- **Genocide documentation panel** — websites + GitHub repos that keep the data
- **Verdict only after the full hearing** — no skip button; Guilty banner appears at the end

## Genocide documentation (in-app + below)

### Courts & UN
| Source | URL |
| --- | --- |
| ICC — Situation in Palestine | https://www.icc-cpi.int/palestine |
| ICJ — South Africa v. Israel (case 192) | https://www.icj-cij.org/case/192 |
| OHCHR — Palestine | https://www.ohchr.org/en/countries/palestine |
| UN OCHA oPt | https://www.ochaopt.org/ |
| UNRWA | https://www.unrwa.org/ |
| WHO — oPt emergency | https://www.who.int/emergencies/situations/conflict-in-israel-and-oPt |
| IPC food security | https://www.ipcinfo.org/ |

### Open data / OSINT / GitHub
| Source | URL |
| --- | --- |
| Forensic Architecture — Cartography of Genocide | https://forensic-architecture.org/investigation/a-cartography-of-genocide |
| Airwars — Gaza Patterns of Harm | https://gaza-patterns-harm.airwars.org/ |
| Airwars archive | https://airwars.org/ |
| Tech for Palestine — palestine-datasets | https://github.com/TechForPalestine/palestine-datasets |
| Killed in Gaza (named list docs) | https://data.techforpalestine.org/docs/killed-in-gaza/ |
| Palestine Datasets API hub | https://data.techforpalestine.org/ |
| SQLite export (latest) | https://github.com/TechForPalestine/palestine-datasets/releases/tag/sqlite-latest |
| West Bank daily casualties | https://data.techforpalestine.org/docs/casualties-daily-west-bank/ |
| TentNetFA (FA collab) | https://github.com/algorithmicgovernance/TentNetFA |
| Bellingcat | https://www.bellingcat.com/ |
| ACLED | https://acleddata.com/ |
| Iraq Body Count | https://www.iraqbodycount.org/ |

### Rights organisations (field + legal)
| Source | URL |
| --- | --- |
| Amnesty — Israel/OPT | https://www.amnesty.org/en/location/middle-east-and-north-africa/middle-east/israel-and-the-occupied-palestinian-territories/ |
| Human Rights Watch | https://www.hrw.org/middle-east/north-africa/israel/palestine |
| B'Tselem | https://www.btselem.org/ |
| Al-Haq | https://www.alhaq.org/ |
| Al Mezan | https://www.mezan.org/en |
| PCHR Gaza | https://pchrgaza.org/en/ |
| Euro-Med Monitor | https://euromedmonitor.org/en |
| DCI-Palestine | https://www.dci-palestine.org/ |
| CPJ — Israel & Palestine | https://cpj.org/middle-east/israel-and-palestine/ |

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
| Drag on canvas | Orbit chamber |

The Guilty banner stays hidden until you reach the final verdict beats.

## Layout

```
data/evidence.json   charges, exhibits, genocide_documentation[]
data/script.json     hearing dialogue + lie detection + refutes_with
js/scene.js          Three.js chamber
js/app.js            hearing engine
```

## License

MIT — see [LICENSE](./LICENSE).
