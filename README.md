# made & loved

recipes from a foodie. uses one text file per recipe, so no database.

## adding a recipe

1. duplicate `src/content/recipes/_template.md`
2. rename the copy, e.g. `choc-chip-cookies.md`. note: the file name becomes the web address (`/choc-chip-cookies`)
3. fill it in and push

a few things:
- leave optional fields as `""` to hide
- if you fill in `timeLabel`, the recipe never appears under "under 30min", whatever `minutes` says
- colours and tags are defined in `src/options.ts`

## adding a doodle

1. draw in black lines and export a **square SVG**, or a square PNG with a transparent background
2. put it in `public/doodles/`
3. write the exact file name, including capitals: `doodle: "cookie.svg"`, in the corresponding recipe

no doodle? use `""` for a plain coloured tile

## mark a favourite

set `favourite: true` in the recipe file

## see it on your computer

you need [Node.js](https://nodejs.org) 24.

first time:
```bash
npm install
```

testing:

```bash
npm run dev
```

before pushing, check:

```bash
npm run build
```
