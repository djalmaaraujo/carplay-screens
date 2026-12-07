# CarPlay Screens

Every CarPlay template, drawn for every app category, with made-up demo apps.

CarPlay apps can't draw their own screens. They pick one of Apple's templates (list, grid, map, now playing…) and fill it with data, and the car draws it. Which templates an app may use depends on its CarPlay entitlement. This page shows all of them side by side, so you can see what an app of each kind can put on the car screen.

## What's inside

- **Screens**: one sketch per demo app and template, with filters for category, template and iOS version.
- **Who can use what**: the template table from Apple's CarPlay Developer Guide, with the iOS version each one needs and the maximum screen depth per category.
- **Show combinations a category can't use**: marks the templates an entitlement doesn't allow (using one throws an exception at runtime).

Demo apps: Tunewave (music), Castly (podcasts), Chatter (messaging), Roadlog (driving task), Agent (AI voice assistant), Voltspot (EV charging), Parkly (parking), Brew & Go (food ordering), Safelane (public safety) and Wayfinder (navigation). All names and data are fictional.

## Run it

It's a static page with no build step:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Filters are kept in the URL, so you can share a filtered view, for example `?category=conversational` or `?view=matrix`.

## Files

- `data.js`: templates, categories with their allowed templates, and the demo apps' content.
- `screens.js`: one drawing function per template.
- `app.js`: filters, cards and the table.

To add an app, add an entry to `APPS` in `data.js` with content for the templates its category allows.

## Roadmap

- Android Auto and Android Automotive templates in a second tab.

## Source

Rules come from Apple's [CarPlay Developer Guide](https://developer.apple.com/download/files/CarPlay-Developer-Guide.pdf) (October 2026). Drawings are simplified sketches, not Apple artwork. Not affiliated with Apple.

## License

MIT
