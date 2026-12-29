# ZETA · Study page

An offline study page about ZETA, the toroidal pinch at Harwell, United Kingdom, that started in 1957. It tells the story of the 1958 neutron claim and its correction, with a schematic 3D model. Open **index.html** in a browser with WebGL. Keep the CSS files, `vendor/`, `data.js` and `machine.js` beside it. **ZETA.html** is the same page in one file. Create it with `node checks/pack.mjs`.

Nothing has to be installed. Links to sources need internet access. Hand input loads MediaPipe on demand and uses the camera locally. Voice input uses the speech service of the browser, which may send audio off the device. Both start only when you switch them on.

Reference only. The model shows how the machine worked. It is not a construction drawing.

## What to look at

1. **Run guide** tells the story in eight steps: the transformer, the pinch, the neutrons of August 1957, the claim, the test, the correction, and what came after.
2. The chart **Neutron energy seen along the ring** shows the measurement that settled the question.
3. The **Lawson** tab places ZETA on the way to ignition, beside RFX-mod.
4. **See how the rings link** in the header isolates the two iron cores.
5. **Install** lists the 12 drawn flange joints. The 1958 booklet shows flanges, but not how many or how they were joined, so all 12 are assumed.

## Controls

| Action | Mouse, touch or keyboard |
| --- | --- |
| Orbit | Drag, or focus the picture and press the arrow keys |
| Pan | Right-drag, Shift-drag, or Shift with the arrow keys |
| Zoom | Wheel, pinch, or + and − |
| Home view | Home icon or 0 |
| Find a part, value or source | / |
| Inspect | Double-click, the arrow in the list, or select and press I |
| Cutaway | C |
| Explode, and its spread | E, then [ and ] |
| Plasma | P in Cutaway |
| Torus wall | H, or the eye beside Cutaway |
| Next and previous piece | Period and comma |
| Ghost the other parts | G |
| Take apart | T, for the aluminium torus |
| Keep a sheet beside the part | Click a sub-part. Click again to close it |
| Show or hide the kept sheets | S |
| Zoom to the sub-part | Z, or the target on its sheet |
| Magnifier | L while a part is inspected |
| Go back one level | Esc, and Backspace after following a connection |
| Joints and kit list | Install in the header. Print or save as PDF, or download a CSV file |
| Text size | Settings, up to 2× |
| Share the view | Copy link |

The cube menu changes the appearance: Colour, Greyscale, Blueprint or Hologram.

## Evidence

Every value has a tag. A source number (S1, S2, …) opens the document. **Derived** values show their arithmetic. **Assumed** values are drawing choices. **Awaiting a source** means no opened document gives the value. The research notes with quoted phrases are in `docs/research.md`.

| Drawn from published numbers | Schematic |
| --- | --- |
| Mean diameter 3 m and bore 1 m | Radius and colour of the gas ring |
| Aluminium wall, 1 inch | Number of sections, flanges |
| Two iron cores linked with the torus (number and position) | Core size and cradles |
| | Pulse and bias windings (seen wound round the cores in pairs), axial field coils |
| | Pumping lines, supports, floor level |

Points to know when you use a number:

- **Lawson point:** it comes from a 2021 survey that cites the 1959 design paper, which was not opened. The survey does not say how the confinement time was found.
- **Nature papers of 1958** (S7, S8): only title, authors and issue were checked. The neutron energies come from the Geneva paper of the same laboratory (S2).
- **Claimed temperature:** 2 to 5 million °C was the claim of January 1958. The later survey gives about 1 million K.

## Open data gaps

- Size and mass of the iron cores, turns of the pulse winding, task of the bias winding.
- Number of axial field coils and of torus sections, insulating gaps, inner lining.
- Pumping speed, lowest pressure, layout of the capacitor bank.
- Exact date of the final shutdown.

## Files

| File | Content |
| --- | --- |
| `data.js` | Sources, values, part records, story, charts, drawn joints, glossary, omissions |
| `machine.js` | Geometry in centimetres, Z up |
| `index.html` | Viewer: camera, drawing passes, interaction, links, test API `window.__app` |
| `workspace.css`, `device.css`, `fonts.css` | Layout, adaptations, embedded Archivo and Red Hat Mono (OFL) |
| `vendor/` | Three.js r160 with its MIT licence |
| `checks/` | Data check, browser checks, packer |
| `hub/` | Entry and transparent pictures for the Fusion Anatomy Hub |
| `docs/` | Research notes |

## Checks

You need Node 22 or newer and Chrome, Chromium or Edge. Run one browser suite at a time and do not edit files during a run.

```sh
node checks/check-data.mjs data.js --cite-file index.html --release
node checks/check.mjs . checks/smoke.json out/smoke
node checks/check.mjs . checks/parity.json out/parity
node checks/gate/matrix.mjs --states checks/gate/states.json --links "#part=torus&apart=1&step=1;#part=torus&apart=1&sheets=tube-wall,first-flange;#hide=torus&cut=0&theme=dark;#explode=1;#install=kit;#install=torus-01" > out/gate.json
node checks/check.mjs . out/gate.json out/gate
node checks/pack.mjs
node checks/check.mjs . checks/offline.json out/offline
```

`parity.json` tests the features that every machine of the hub shares. Its three files come from the hub's workbench, so do not edit them here.

Add `--quick` to the matrix command for a short run. In Windows PowerShell 5.1, write the matrix output with `| Out-File -Encoding ascii out/gate.json`. `node hub/render.mjs` makes the hub pictures again. It also needs Python with Pillow.

## Publish

The folder is the site. Any static host works, also under a subfolder. There is no build command. Hand and voice input need HTTPS.

## Credits

Three.js: MIT. Archivo and Red Hat Mono: OFL. Details are in [THIRD-PARTY.md](THIRD-PARTY.md). This project is independent of UKAEA.

<!-- fusion-anatomy-machines:start -->
## All Fusion Anatomy machines

This repository is one machine in the [Fusion Anatomy Hub](https://github.com/HaoPhuc/fusion-anatomy-hub). Shared viewer code lives in [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), and the build skill is [fusion-machine-anatomy](https://github.com/HaoPhuc/fusion-machine-anatomy).

- [C-2W](https://github.com/HaoPhuc/c-2w-anatomy)
- [DIII-D](https://github.com/HaoPhuc/diii-d-anatomy)
- [EU-DEMO](https://github.com/HaoPhuc/eu-demo-anatomy)
- [FuZE](https://github.com/HaoPhuc/fuze-anatomy)
- [GDT](https://github.com/HaoPhuc/gdt-anatomy)
- [ITER](https://github.com/HaoPhuc/iter-anatomy)
- [JET](https://github.com/HaoPhuc/jet-anatomy)
- [JT-60SA](https://github.com/HaoPhuc/jt-60sa-anatomy)
- [LHD](https://github.com/HaoPhuc/lhd-anatomy)
- [Magnum-PSI](https://github.com/HaoPhuc/magnum-psi-anatomy)
- [MAST Upgrade](https://github.com/HaoPhuc/mast-u-anatomy)
- [MinimaK SPM1](https://github.com/HaoPhuc/minimak-spm1-anatomy)
- [NIF](https://github.com/HaoPhuc/nif-anatomy)
- [OMEGA](https://github.com/HaoPhuc/omega-anatomy)
- [Polaris](https://github.com/HaoPhuc/polaris-anatomy)
- [RFX-mod](https://github.com/HaoPhuc/rfx-mod-anatomy)
- [SPARC](https://github.com/HaoPhuc/sparc-anatomy)
- [SSPX](https://github.com/HaoPhuc/sspx-anatomy)
- [STEP](https://github.com/HaoPhuc/step-anatomy)
- [Wendelstein 7-X](https://github.com/HaoPhuc/wendelstein-7x-anatomy)
- [WEST](https://github.com/HaoPhuc/west-tokamak-anatomy)
- [Z Machine](https://github.com/HaoPhuc/z-machine-anatomy)
- **[ZETA](https://github.com/HaoPhuc/zeta-anatomy) (this repository)**

<!-- fusion-anatomy-machines:end -->
