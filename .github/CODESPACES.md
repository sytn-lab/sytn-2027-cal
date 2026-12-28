# Cloud development with Codespaces + Copilot

This repository is configured for a browser-based GitHub Codespace. No local clone or local Node.js installation is required.

## Open the workspace
1. Open the repository on GitHub: https://github.com/sytn-lab/sytn-2027-cal
2. Select **Code → Codespaces → Create codespace on main** (after this setup PR is merged).
3. Wait for the dev container to finish creating. It installs the project-local Impeccable skill for GitHub Copilot automatically.
4. Open Copilot Chat and switch to **Agent** mode. The repository's `.github/copilot-instructions.md` supplies project-specific guardrails.

## First Impeccable session
In Copilot Chat, start with:

```text
/impeccable init
```

Then ask Copilot to:
1. Read the existing `index.html` and critique the current calendar UI before changing it.
2. Complete the product/design context setup, keeping the Burmese calendar's cultural direction and existing functionality.
3. Propose a short, prioritized UI/UX improvement plan. Do not implement a broad redesign until the plan is reviewed.

Useful follow-up commands include `/impeccable critique`, `/impeccable audit`, and `/impeccable polish`. Check the current skill instructions if command syntax changes.

## Preview the PWA
From the Codespaces terminal, run:

```bash
python3 -m http.server 8000
```

Codespaces forwards port 8000; open the forwarded preview URL. Use the browser's responsive device emulation to inspect mobile and desktop layouts. For a real offline/PWA check, use the browser's Application/Service Worker tools after the app has been served over the forwarded HTTPS URL.

## Review and publish
- Work on a feature branch; do not edit `main` directly.
- Use Copilot Agent for a focused change, inspect the diff, and open a pull request.
- The Impeccable GitHub Action annotates design findings on relevant pull requests. It is intentionally non-blocking during the initial design pass; scanner errors still fail.
- Keep the existing calendar data and PWA behavior intact. Merge only after reviewing the UI and the Actions checks.

## Notes
- Codespaces availability and included compute are governed by the GitHub account's Codespaces quota and repository/org policies.
- Copilot Agent features require an eligible Copilot plan/account and GitHub authorization inside Codespaces.
- The Codespaces setup runs `npx impeccable install --providers=copilot --scope=project` when the container is created. Rebuild the container if you later change the devcontainer configuration.
