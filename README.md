# Portfolio (working name): reconstructions of lost places

Castles and cities that no longer exist, redrawn from measured drawings, old photographs and historical maps. Every part links to its source and is tagged as **documented**, **inferred** or **invented**.

**Site:** https://oscaralonsob.github.io/portfolio-recon/ (once GitHub Pages is on)  
**Repo:** https://github.com/oscaralonsob/portfolio-recon

## Projects

| Project | Status | Page | Research |
| --- | --- | --- | --- |
| Nagoya Castle keeps, 1930s (isometric, ink and flat colour) | In progress | `docs/nagoya-castle/` | `projects/nagoya-castle/` |
| A historical map (Barcelona or Nagoya) | 2027–2028 | | |

## Structure

```
docs/                    the whole website (GitHub Pages serves this folder)
  index.html             home: one card per project
  assets/                shared CSS and viewer script
  nagoya-castle/         viewer, castle.png, certainty.png, hotspots.json, sources.html
projects/
  nagoya-castle/         NOTES.md (tasks, work log, notes), GLOSSARY.md, research/ (dimensions, references, gables, source log), art/
private/                 study copies, references, translations, notes: NOT published (.gitignore)
```

**Adding a project:** copy `docs/nagoya-castle/` to `docs/<new-project>/`, add a card in `docs/index.html`, and create `projects/<new-project>/` and `private/<new-project>/`.

## Method (Nagoya)

- Dimensions come from the city's measured tables (`projects/nagoya-castle/research/dimensions.csv`), never from photos.
- Sizes in metres. Positions from the centre of the main keep, heights from the bailey ground.
- Isometric, seen from the southeast, light from the south-west. A small script generates a grey mannequin from the dimensions; the final drawing is done by hand over it in Inkscape (ink and flat colour).

## View it locally

```
cd docs
python3 -m http.server 8000
# open http://localhost:8000
```

## Stack

Plain HTML, CSS and JavaScript, no build step. Leaflet 1.9.4 (`L.CRS.Simple`) for pan, zoom and hotspots. Hosted on GitHub Pages from `/docs`.

## Copyright

The drawings and code are my own work. Third-party sources are linked, not copied: study copies stay in `private/`, which is never committed. Credits on each project's sources page.
