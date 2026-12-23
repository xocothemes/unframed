# Contributing

Thanks for contributing to Unframed.

## Local Setup

```bash
npm install
npm run dev
```

## Common Commands

```bash
npm run dev            # local dev server
npm run check          # type and content checks
npm run build          # production build
npm run preview        # serve the production build
npm run format         # format every file
npm run release:check  # check, build, and format check together
```

## Project Guidelines

- List photographs in `src/content/photos.yaml`, with their files in `src/content/photos`.
- Keep page copy in `src/config/about.ts` and `src/config/contact.ts`, and every other label in `src/config/strings.ts`.
- Keep the wall working without JavaScript and with reduced motion.
- Use the design tokens in `src/styles/global.css` instead of hard-coded colors.
- Prefer small, focused pull requests.

## Before Opening a PR

- Run `npm run release:check`.
- Check keyboard behavior, both color modes, and narrow screens for any interface change.
- Add a line to `CHANGELOG.md` for user-visible changes.
- Update `README.md` or `CUSTOMIZATION.md` when setup, features, or customization points change.

## Pull Request Notes

- Explain what changed and why.
- Include screenshots when the change affects the interface.
