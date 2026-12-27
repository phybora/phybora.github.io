# PHYBORA

PHYBORA is a configurable physics-derived benchmark generator for optimization regime analysis. It connects interpretable energy mechanisms with continuous black-box optimization, providing known global optima and mathematically controlled coordinate representations.

## Energy families

- Elastic networks: nonlinear anchored energies with stiffness and interaction controls.
- Sextic multiwell potentials: competing side wells and configurable barriers.
- Pinned lattices: periodic substrate effects and phase coupling.
- Disordered fields: localized spatial heterogeneity and defect controls.
- Landau-type transitions: single, mixed and split well regimes.

Source variation changes the underlying energy. Representation variation keeps the source fixed and changes its coordinates through admitted smooth, invertible, volume-preserving maps. The construction preserves target-sublevel volumes and uniform-sampling fitness distributions; stationary-point types are preserved under the stated nondegeneracy assumptions.

## Resources

Project website: https://phybora.github.io/

Source repository: https://github.com/phybora/phybora

Python package: https://pypi.org/project/phybora-benchmark/

API and usage guide: https://phybora.github.io/api.html

Paper: https://arxiv.org/abs/2612.08162

Author: Rohit Salgotra — https://rohitsalgotra.github.io/

Contact: nicresearchgroup@gmail.com

## Reference

Salgotra, R. (2026). PHYBORA: A physics-derived benchmark generator for optimization regime analysis. arXiv:2612.08162. https://doi.org/10.48550/arXiv.2612.08162

```bibtex
@misc{salgotra2026phybora,
  title = {PHYBORA: A Physics-Derived Benchmark Generator for Optimization Regime Analysis},
  author = {Salgotra, Rohit},
  year = {2026},
  eprint = {2612.08162},
  archivePrefix = {arXiv},
  primaryClass = {cs.NE},
  doi = {10.48550/arXiv.2612.08162},
  url = {https://arxiv.org/abs/2612.08162}
}
```

Citation files are included in BibTeX, RIS, plain text and CSL JSON under `citations/`.

## Host this website

This is a static website. Upload the contents of this folder to the root of `phybora/phybora.github.io`, preserving `assets/` and `citations/`. Enable GitHub Pages from the repository's main branch and root directory. No installation or build is required.

The page uses `index.html`, `styles.css`, `content.js`, `app.js`, the logo and a supplied author portrait. Family descriptions and citation formats are editable in `content.js`; the initial no-JavaScript content and main page text are in `index.html`. The CSS requests DM Sans and Manrope from Google Fonts, with local system-font fallbacks.

The canvas surfaces are simplified, educational illustrations of the five mechanisms; they do not call the scientific generator, reproduce the seeded experimental instances or report optimizer results. They redraw only when needed. The website contains no analytics, accounts, backend or tracking scripts.

The supplied logo has a transparent background. No license for the scientific code is inferred or changed by this website package; consult the source repository for its licensing terms.

The footer contains five equal-size linked tiles: PHYBORA, GNBG competitions, Rohit Salgotra (created by, in the centre), EcXplain and ACE. On smaller screens the single row scrolls horizontally.

The standalone `api.html` guide uses the existing visual identity and publishes the installed-package, Python, CLI, optimizer adapter and local HTTP API instructions. It does not execute the Python benchmark on GitHub Pages. The package code and benchmark edition remain in the separate source repository.
