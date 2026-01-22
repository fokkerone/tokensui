## Overview

Open-source collection of UI components and animated effects built with React, Typescript, Tailwind CSS, and Motion. Pairs beautifully with shadcn/ui.

**Live Demo** → [https://ToUI.io](https://ToUI.io)

## Documentation

Follow [ToUI Documentation](https://ToUI.io/docs) to get started with ToUI quckly.

## Installation

Follow [Installation](https://ToUI.io/docs/installation) guide to start using ToUI components in your React projects.

## Contributing

You are welcome for contribution to imrpvoe ToUI.
Check out our [Contribution Guidelines](https://github.com/keenthemes/ToUI/blob/main/CONTRIBUTING.md)
to learn how to submit improvements and new features.

## Test

npx playwright test tests/components-screenshots.spec.ts --project=chromium

### Einzelne Komponente

npx playwright test --grep "accordion Component Screenshots"

#### Mit UI (interaktiv)

npx playwright test --ui

### Report anzeigen

npx playwright show-report

npm run test:screenshots

# 2. Bei Fehlern: Diffs überprüfen

npx playwright show-report

# 3. Wenn gewollt: Baselines aktualisieren

npx playwright test --update-snapshots

# 4. Neue Baselines committen

git add tests/**screenshots**/
git commit -m "Update baselines after UI changes"

## License

ToUI is licensed under the [MIT License]

## Star History
