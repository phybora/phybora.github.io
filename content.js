'use strict';
window.PHYBORA = {
  families: {
    elastic: {
      name: 'Nonlinear elastic network', type: 'Coupled convex energy', control: 'Coupling',
      description: 'Anchored displacements and nonlinear spring interactions create a coupled energy. Stiffness and interaction controls change the basin geometry.',
      controls: 'Anchor stiffness, nonlinear coefficients, graph connectivity and edge coupling.',
      question: 'How do variable interactions and basin anisotropy affect search?',
      levels: ['Weak', 'Moderate', 'Strong']
    },
    sextic: {
      name: 'Sextic multiwell potential', type: 'Competing local wells', control: 'Barrier strength',
      description: 'Sextic coordinate potentials create a global well and competing side wells. Barrier controls vary the cost of escaping local minima.',
      controls: 'Coordinate stiffness, well spacing and the coefficient controlling side-well barriers.',
      question: 'How do barrier heights and target precision influence escape and final solution quality?',
      levels: ['Low', 'Moderate', 'High']
    },
    pinned: {
      name: 'Periodically pinned lattice', type: 'Rugged periodic energy', control: 'Pinning strength',
      description: 'A periodic substrate and phase interactions create repeated basins. Frequency, barrier and coupling controls shape the search landscape.',
      controls: 'Substrate barriers, periodic frequency and interaction strength.',
      question: 'When target hits become rare, can continuous solution quality still distinguish optimizers?',
      levels: ['Weak', 'Moderate', 'Strong']
    },
    disordered: {
      name: 'Spatially disordered field', type: 'Localized heterogeneity', control: 'Defect strength',
      description: 'Localized response terms introduce irregular structure into an anchored energy. Defect controls change the spatial distribution and strength of heterogeneity.',
      controls: 'Defect fraction, defect strengths, locations and localized response scales.',
      question: 'How does spatial heterogeneity interact with dimension and the optimizer’s search strategy?',
      levels: ['Weak', 'Moderate', 'Strong']
    },
    landau: {
      name: 'Landau-type transition', type: 'Changing well structure', control: 'Well regime',
      description: 'Quartic order-parameter energies connect single-well and split-well regimes. Changes in quadratic coefficients alter the arrangement of equivalent global wells.',
      controls: 'Single, mixed and split well regimes, together with polynomial stiffness and barrier coefficients.',
      question: 'How does changing the global-well structure affect target attainment and convergence?',
      levels: ['Single well', 'Transition', 'Split wells']
    }
  },
  citation: {
    bibtex: {file:'citations/phybora.bib', text:'@misc{salgotra2026phybora,\n  title = {PHYBORA: A Physics-Derived Benchmark Generator for Optimization Regime Analysis},\n  author = {Salgotra, Rohit},\n  year = {2026},\n  eprint = {2612.08162},\n  archivePrefix = {arXiv},\n  primaryClass = {cs.NE},\n  doi = {10.48550/arXiv.2612.08162},\n  url = {https://arxiv.org/abs/2612.08162}\n}'},
    ris: {file:'citations/phybora.ris', text:'TY  - RPRT\nAU  - Salgotra, Rohit\nTI  - PHYBORA: A Physics-Derived Benchmark Generator for Optimization Regime Analysis\nPY  - 2026\nT2  - arXiv\nM3  - Preprint\nDO  - 10.48550/arXiv.2612.08162\nUR  - https://arxiv.org/abs/2612.08162\nER  -'},
    apa: {file:'citations/phybora.txt', text:'Salgotra, R. (2026). PHYBORA: A physics-derived benchmark generator for optimization regime analysis [Preprint]. arXiv. https://doi.org/10.48550/arXiv.2612.08162'},
    csl: {file:'citations/phybora.json', text:JSON.stringify({id:'salgotra2026phybora',type:'article',title:'PHYBORA: A Physics-Derived Benchmark Generator for Optimization Regime Analysis',author:[{family:'Salgotra',given:'Rohit'}],issued:{'date-parts':[[2026]]},publisher:'arXiv',number:'2612.08162',DOI:'10.48550/arXiv.2612.08162',URL:'https://arxiv.org/abs/2612.08162'},null,2)}
  }
};
