# Shelfwise

An animated "My library" bookshelf built with **Next.js (App Router)** and React. It has a sidebar, Shelves / All Books tabs, search, shelves with reading progress, and a 3D open-book preview when you click a book.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Next.js automatically. Keep the defaults (build command `next build`) and click **Deploy**.

Or from the command line: `npx vercel` (preview) / `npx vercel --prod`.

No environment variables are needed.

## Structure

```
app/
  layout.jsx            root layout, metadata, font preloads
  page.jsx              home page (renders the bookshelf)
  bookshelf/page.jsx    the same section at /bookshelf
  globals.css
components/bookshelf/
  Bookshelf.jsx         the section + open-book animation (client component)
  Bookshelf.module.css  all styles (colours are CSS variables at the top of .root)
  Cover.jsx             code-drawn placeholder covers
  books.js              demo books and shelves (replace with your own)
  fonts.css             @font-face for Outfit and Fraunces
public/fonts/bookshelf/ self-hosted font files
```

## Customising

- **Books:** edit `components/bookshelf/books.js`, or pass `books` and `shelves` props to `<Bookshelf />`. Add `cover: '/covers/my-book.jpg'` (file in `public/covers/`) to use real cover art.
- **Branding:** `brand`, `user` and `ctaLabel` props in `app/page.jsx`.
- **Colours:** CSS variables at the top of `.root` and `.overlay` in `Bookshelf.module.css`.
- **Animation speed:** `const T = { fly, open, close, back }` at the top of `Bookshelf.jsx`.
- The "Start reading" and "Buy" buttons are placeholders. Wire them up in `Bookshelf.jsx` (search for `className={styles.primary}`).
