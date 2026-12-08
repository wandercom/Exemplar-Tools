# Exemplar editorial design language

The portable Hylonome package is in `exemplar-editorial/`. The homepage
consumes the generic export in `src/styles/exemplar-tokens.css`. To change a
shared color or token, update the package through Hylonome, validate, export
again, and rebuild. Do not patch the generated CSS.

The checkout example uses Astro markup and native radio inputs on top of those
tokens. Layout and behavior specific to this page live in `editorial.css`.
The Hylonome sample pages are not the Exemplar site; validate the built Astro
page separately.
