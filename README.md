## Overview

Open-source collection of UI components and animated effects built with React, Typescript, Tailwind CSS, and Motion. Pairs beautifully with shadcn/ui.

**Live Demo** → [https://reui.io](https://reui.io)

## Documentation

Follow [ReUI Documentation](https://reui.io/docs) to get started with ReUI quckly.

## Installation

Follow [Installation](https://reui.io/docs/installation) guide to start using ReUI components in your React projects.

## Contributing

You are welcome for contribution to imrpvoe ReUI.
Check out our [Contribution Guidelines](https://github.com/keenthemes/reui/blob/main/CONTRIBUTING.md)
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

ReUI is licensed under the [MIT License](https://github.com/keenthemes/reui/blob/main/LICENSE.md).
If you have any questions just reach us via [@reui_io](https://x.com/reui_io) or [hello@reui.io](mailto:hello@reui.io).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=keenthemes/reui&type=Date)](https://www.star-history.com/#keenthemes/reui&Date)
