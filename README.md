# made & loved

Recipes from a foodie. Uses one text file per recipe, so no database.

## adding a recipe

1. Duplicate `src/content/recipes/_template.md`
2. Rename the copy, e.g. `choc-chip-cookies.md`. Note: the file name becomes the web address (`/choc-chip-cookies`)
3. Fill it in and push

A few things:

- Leave optional fields as `""` to hide
- If you fill in `timeLabel`, the recipe never appears under "under 30min", whatever `minutes` says
- Colours and tags are defined in `src/options.ts`

## adding a doodle

1. Draw in black lines and export a **square SVG**, or a square PNG with a transparent background
2. Put it in `public/doodles/`, e.g. `public/doodles/cookie.svg`
3. Write the exact file name, including capitals: `doodle: "cookie.svg"`, in the corresponding recipe

No doodle? Use `""` for a plain coloured tile

## mark a favourite

Set `favourite: true` in the recipe file

## see it on your computer

You need [Node.js](https://nodejs.org) 24.

First time:
```bash
npm install
```

Testing:

```bash
npm run dev
```

Before pushing, check:

```bash
npm run build
```
