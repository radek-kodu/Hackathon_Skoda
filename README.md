# Supervisor Start

A mobile-first learning prototype for new supervisors. Python 3.9+ and GNU Make are enough. No packages, API keys or sudo required.

## Launch in Visual Studio Code

Open this folder (the one containing Makefile). Install Microsoft's Python extension. In Terminal → New Terminal run `make setup`. Use Ctrl+Shift+P → Python: Select Interpreter and select `.venv/bin/python`. Run `make run` and open http://127.0.0.1:8000. Stop the server with Ctrl+C. To use the debugger, open src/app.py and choose Python Debugger: Debug Python File.

## Demo

Run `cp -n .env.example .env` and `make run`. Open the printed local URL. Choose Explore the guide, try a Quick Check, and open My path. Correct answers count once per lesson in this browser. Three completions unlock Scala. Guest demo only.

## Source documents

Place unchanged Slack downloads in data/raw/. The pipeline can import the workshop preparation paragraph from Commentary - WS team manual.docx. Restart with make run, then choose See all on Home to open the imported lesson. Generated files stay local.

## Implementation

Python serves the generated catalogue and local HTML, CSS and JavaScript. The hero uses an alternative factory photograph from Unsplash (photo-1565043589221-1a6fd9ae45c7). The prototype runs without external requests. Toolkit groups without supplied resources show an empty state.

## Working with Git

- Commit and push regularly so the team can share and recover its work.
- Before committing, use `git status` and `git diff` to review changes. Check for secrets, raw data and generated files.
- Commit the code, configuration, prompts, dependency lock files and instructions needed to reproduce the project. Do not rely on local-only settings.
- Coordinate changes with teammates and pull their work regularly. Use branches and pull requests if they help the team.
- If a secret is committed, tell the organizers and revoke or rotate it. Removing it in a later commit does not remove it from Git history.

## Optional design resources

Teams may use these resources for inspiration or create their own design. Using them is not required for the hackathon. If official brand assets are used, follow their applicable usage guidelines.

- [Flow library](https://flow-library.skoda-auto.com/) - a design and component reference.
- [Skoda company logos](https://www.skoda-storyboard.com/en/company-logo/) - official logo assets.
- [Skoda brand guidelines](https://www.slideshare.net/slideshow/brand_guidelines_of_the_company_skoda_-pdf/282813079) - a public copy of the guidelines, including the primary colors:
  - Emerald Green: `#0E3A2F`
  - Electric Green: `#78FAAE`

## Submission

The last commit before Friday 4 December 2026 at 10:30 counts. Make the repository public or give the organizers access as collaborators. Their GitHub usernames are shared on Slack.

Before submission, clone the repository into an empty folder, supply the organizer download as described above, and follow the setup and launch steps.
