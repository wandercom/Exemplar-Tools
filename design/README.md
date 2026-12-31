# Exemplar design

Exemplar shares one look with the other .tools sites, set by labs.wander.com.
Hylonome learned that look as its `wander-labs-editorial` language. Its export is
`src/styles/labs-tokens.css`; do not edit it by hand. To change a shared color,
type size or space, change the language in Hylonome, export again and rebuild.

`src/styles/family.css`, `src/components/FamilyBar.astro` and the font in
`public/fonts/` are the same files in every .tools site. Layout and behavior
specific to this site live in `editorial.css` and `project.css`.

`exemplar-editorial/` is the earlier Hylonome package for this site. It is kept as
a record and no longer feeds any page.
