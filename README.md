# c7o.ai Expert Assist Zendesk App

Private Zendesk Support sidebar app that embeds the c7o.ai / Crescendo bot widget for agent assistance.

The app loads the bot inside `assets/iframe.html`, reads local widget settings from `assets/config.js`, fetches the active Zendesk ticket context through the Zendesk App Framework SDK, and passes that context into the bot with `setContext`.

## Project Structure

```text
manifest.json              Zendesk private app manifest
assets/iframe.html         Zendesk iframe app and bot integration logic
assets/config.example.js   Public-safe example bot/widget configuration
assets/logo.png            Zendesk app icon, 320x320
assets/logo-small.png      Zendesk app icon, 128x128
translations/              Zendesk app listing text
```

## Configuration

Customer-specific bot settings are intentionally not committed to this public repository. Create a local config file before testing or packaging:

```sh
cp assets/config.example.js assets/config.js
```

Then edit `assets/config.js` locally.

Most customer-specific bot settings live in local-only `assets/config.js`:

- Bot name, org ID, bot ID, and service URL
- Widget CSS/JS CDN URLs
- Logo URL
- Button labels and review prompt
- Widget theme CSS variables

Zendesk app metadata lives in `manifest.json`, including app name, version, app location, and domain whitelist.

`assets/config.js` is ignored by Git so customer-specific org IDs, bot IDs, and branding URLs are not published.

## Local Testing

Run a local static server from the repo root:

```sh
python3 -m http.server 8080
```

Then open:

```text
http://127.0.0.1:8080/assets/iframe.html
```

Local browser testing can verify widget loading, layout, buttons, and styling. Full Zendesk ticket context only works inside Zendesk because `ZAFClient` is provided by the Zendesk app runtime.

## Build Upload ZIP

Create the private app upload package from the repo root:

```sh
zip -r c7o-ai-expert-assist.zip manifest.json assets translations
```

Confirm `assets/config.js` exists locally before building the ZIP. Zendesk loads that file at runtime from `assets/iframe.html`.

The ZIP root must contain:

```text
manifest.json
assets/
translations/
```

Do not zip the parent project folder itself. The generated ZIP is an upload artifact and should not be committed to Git.

## Deploy To Zendesk

1. Build the ZIP package.
2. In Zendesk Admin Center, upload it as a private app.
3. Open a Support ticket.
4. Confirm the app appears in the ticket sidebar and the bot loads.
5. Click `Review ticket` to send the configured review prompt using the current ticket context.

## Git Workflow

Use a pull request for changes:

```sh
git switch -c feature/my-change
git add <changed-files>
git commit -m "Describe change"
git push -u origin feature/my-change
```

Open a pull request on GitHub before merging to `main`. Avoid pushing directly to `main` unless explicitly requested.
