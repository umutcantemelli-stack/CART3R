# CART3R.JAILBREAK — Web Command Center

A responsive, browser-based developer dashboard that works on macOS, Windows, Linux, iOS and Android browsers.

## Run it

### Easiest
1. Extract `CART3R-JAILBREAK-WEB.zip`.
2. Open the `cart3r_jailbreak` folder.
3. Double-click `index.html`.

### Recommended local server
If Python 3 is installed, open Terminal / PowerShell in this folder and run:

```bash
python3 -m http.server 8000
```

On Windows, `python -m http.server 8000` may be used instead.

Then open `http://localhost:8000` in your browser.

## Included features
- Responsive dashboard and navigation
- Searchable command directory with clipboard copy
- Code Lab with selectable technology and locally generated project brief
- Developer workflow prompts that can be copied
- Security checklist
- Terms, About and local theme settings
- Saves theme and last selected page using browser localStorage

## Important limitations
This is a standalone front-end. It does not execute terminal commands, run generated code, scan your device, connect to a remote server, or include an AI API. The developer-tool cards copy reusable prompts. Real AI features or server integrations require a separately configured backend and credentials.

## Files
- `index.html` — application structure
- `styles.css` — responsive black/crimson interface
- `app.js` — navigation and interactions
