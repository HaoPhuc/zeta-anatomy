# AGENTS.md

For every agent that works on this repository. Read it before the first edit.

## What this is

A study page about ZETA at Harwell, for university students. The story comes first and the 3D model is schematic. Every number is sourced or tagged, and everything is reference only. `README.md` lists what is published and what is schematic.

## Standing decisions

| Date | Decision |
| --- | --- |
| 2026-12-22 | Keep Colour, Greyscale, Blueprint and Hologram in the appearance menu |
| 2026-12-22 | Unknown values stay empty with `awaiting`. Geometry that is not public is labelled schematic |
| 2026-12-22 | No copied photos, drawings or CAD, unless the licence allows it |
| 2026-12-22 | Local commits only. The user decides about a GitHub repository, pushing and publishing |

## Rules

- Commit, push, open a pull request or publish only when the user asks for that step.
- Every value row in `data.js` has a tag: a source id, `derived` with its arithmetic, `assumed`, `awaiting` (value `null`) or `verify`. The release check fails while a `verify` tag remains.
- Open a source and find the value before you cite it. The source ids follow the order of the `sources` array.
- Tell the 1958 story fairly. The press statement was careful, the neutrons were real, and the correction concerned their cause.
- Do not call RFX-mod a direct successor of ZETA. They belong to the same family.
- No e-mail addresses, private names or local paths in commits, code or docs.
- Give the check counts when you say that something works, and say what was not checked.

## How the drawing works

- `D` in `machine.js` holds every dimension with its source id or the word assumed. Units are centimetres. Toroidal angles run counterclockwise from +X, poloidal angles start at the outboard midplane.
- `D.cut` is the open part in Cutaway, 210° to 330°. The iron rings stand at 0° and 180°, with the pulse and bias conductors wound round them in pairs, as the booklet's cutaway shows (S1 p. 14).
- `userData.ex` moves a sub-part when its part is taken apart, `userData.apart` moves a piece in the exploded view.
- `H` hides the torus (`VESSEL_VIEW` in `data.js`).
- `UI` in `data.js` holds all texts of the page and the story. A guide step with `strip` draws the neutron energy chart.
- `LAWSON` in `data.js` holds the Lawson chart. Its notes say how each point was estimated. The ignition line was calculated here and is tagged derived.
- `INSTALL` in `data.js` lists only joints that are drawn. Each kit line names its piece and sub-part in `from`, and the check fails if the model does not have it. Facts that no source gives read "Awaiting owner data".
- Kept sheets stay beside the part in `#hud`. The page moves the camera to make room only while the user has not zoomed. On a small screen `frameParts()` also keeps the part clear of the axis marker.
- The viewer is the one of the RFX-mod study plus `energyStrip()` in `index.html`.

## Checks

The commands are in `README.md`. Run one browser suite at a time and never while files change. `checks/zeta.js` tests this machine: published sizes, piece counts, the link between cores and torus, clearances, the story and both charts. If you change a published dimension, change the check only when the source changed.

The test API is `window.__app`. The data is `window.MACHINE_DOCS`. `STATUS.md` holds the last check counts and what is left to do.
