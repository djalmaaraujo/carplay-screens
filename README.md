# CarPlay Screens

Every CarPlay and Android Auto template, drawn for every app category, with made-up demo apps.

Live: https://djalmaaraujo.github.io/carplay-screens/

CarPlay apps can't draw their own screens. They pick one of Apple's templates (list, grid, map, now playing…) and fill it with data, and the car draws it. Which templates an app may use depends on its CarPlay entitlement. This page shows all of them side by side, so you can see what an app of each kind can put on the car screen.

## What's inside

- **Screens**: one sketch per demo app and template, with filters for category, template and iOS version.
- **Who can use what**: the template table from Apple's CarPlay Developer Guide, with the iOS version each one needs and the maximum screen depth per category.
- **Show combinations a category can't use**: marks the templates an entitlement doesn't allow (using one throws an exception at runtime).

- **Android Auto tab**: Car App Library templates (list, grid, sectioned item, pane, message, long message, search, sign-in, tab, place list, map + content, navigation, media playback), the system-drawn media and messaging screens, and parked apps. The version filter uses the Car API level, and the table shows which category may use each template. Open it with `?platform=android`.

iOS demo apps: Tunewave (music), Castly (podcasts), Chatter (messaging), Roadlog (driving task), Agent (AI voice assistant), Voltspot (EV charging), Parkly (parking), Brew & Go (food ordering), Safelane (public safety) and Wayfinder (navigation). Android demo apps: Tunewave (media), Castly (templated media), Pigeon and Chatter (messaging), Ringo (calling), Wayfinder (navigation), Voltspot and Parkly (points of interest), Homely (IoT), Skycast (weather), Pitstop Arcade and Reelbox (parked). All names and data are fictional.

## Run it

It's a static page with no build step:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Filters are kept in the URL, so you can share a filtered view, for example `?category=conversational` or `?view=matrix`.

## Files

- `data.js` and `android.js`: templates, categories with their allowed templates, and the demo apps' content for each platform.
- `screens.js` and `android-screens.js`: one drawing function per template.
- `app.js`: filters, cards and the table.

To add an app, add an entry to `APPS` in `data.js` with content for the templates its category allows.

## Source

iOS rules come from Apple's [CarPlay Developer Guide](https://developer.apple.com/download/files/CarPlay-Developer-Guide.pdf) (October 2026). Android rules come from the [Android for Cars docs](https://developer.android.com/training/cars), the [template overview](https://developer.android.com/design/ui/cars/guides/templates/overview) and the [template restrictions](https://developer.android.com/training/cars/apps/library/template-restrictions). Drawings are simplified sketches, not Apple or Google artwork. Not affiliated with Apple or Google.

## License

MIT
