# Task Tracker App

A tiny HTML/CSS/JS app that lets you add tasks with a name, description, and optional deadline.  
Data is saved to your browser's `localStorage`.

## Files

- `index.html` – markup and layout
- `styles.css` – basic styling
- `script.js` – app logic (add, list, toggle, delete; persist to localStorage)

## How to run locally

Just open `index.html` in your browser.

If you prefer a local server:

```bash
# any of these will work if you have them
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g., `task-tracker`).
2. Upload `index.html`, `styles.css`, and `script.js` (you can drag & drop in the web UI).
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select the default branch (e.g., `main`) and root folder `/`, then **Save**.
6. After a moment, your site will be live at a URL like:
   `https://<your-username>.github.io/<repo-name>/`

> Tip: Commit any changes and Pages will auto‑update.

## Notes

- Keyboard + screen‑reader friendly; table actions are buttons.
- Deadlines display using your locale’s date format.
- You can clear all tasks with the **Clear All** button (asks for confirmation).
