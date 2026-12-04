# Supervisor Start

A mobile-first learning prototype for new supervisors. Python 3.9+ and GNU Make are enough. No packages, API keys or sudo required.

## Launch in Visual Studio Code

Open this folder (the one containing Makefile). Install Microsoft's Python extension. In Terminal → New Terminal run `make setup`. Use Ctrl+Shift+P → Python: Select Interpreter and select `.venv/bin/python`. Run `make run` and open http://127.0.0.1:8000. Stop the server with Ctrl+C. To use the debugger, open src/app.py and choose Python Debugger: Debug Python File.

## Demo

### Example login

Run `make run` and open the printed local URL. On the login screen, select **Use demo credentials** or enter the email and password below.

- **Email** `supervisor.demo@example.test`
- **Password** `demo-pass-123`

Select **Log in**. The first login creates the fictional **Alex Demo** profile at Fabia on this device. Progress is kept in the current browser.

Select the profile icon in the top-right corner to view your account information or sign out.

To test registration, select **Register** and enter a different fictional `@example.test` email. Choose **No** to test the Scala starting point and the one-time “Level-1 already completed. Keep going!” pop-up.

On Home, select **Start your journey**, or open the learning library from **See all**. For new starters, complete the 90-day guide, Digital tools + AI, and the one-on-one lesson to unlock Scala. Finish all modules in each level to unlock the next one and add a badge to **Your garage**. The **Up next** card leads to the next available module. The final reward is a 100-point demo voucher and a shortcut to the Facility head card.

A Quick Check counts once per lesson after all questions have been answered correctly. The scavenger hunt counts when all five tasks are checked. Progress, checklist selections, notes, badges and the voucher are stored per account in this browser. Guest progress from the earlier demo remains separate from the new profiles.

The Week 1 check-in appears in the app seven days after registration. **Remind me tomorrow** defers it for 24 hours. Closing the pop-up without answering dismisses it for the current visit. Submitted answers stay in this browser with the demo account. Add later check-ins in week order in `src/check-in.js`.

## Source documents

Place the unchanged Slack download `Commentary - WS team manual.docx` in `data/raw/`. Run `make ingest` to rebuild `data/processed/lessons.json`, or let `make run` rebuild it at startup. Refresh the app, select **See all** on Home, and open **Get to know your team: prepare a team manual**. This additional People lesson counts toward the overall lesson total. The level gates use the nine Canva modules. Keep raw and generated files local.

The repository includes `data/processed/Shrnut Dovolen.mp4`. Play it in **Vacation approvals** or use the written lesson and Quick Check.

## Implementation

The app uses local HTML, CSS, JavaScript and assets. Python serves those files and the generated catalogue. The hero image comes from the team's Canva prototype. The level thumbnails are the prototype's Pexels images (19847368, 29505931, 30918151, 19244016 and 15194847). The bundled DM Sans and Manrope fonts and Lucide icons have licence files in `src/assets/`. The original Unsplash factory photo is used as a fallback.

The Toolkit has searchable quick references, demo entries for Škoda Space and links to public Škoda websites. Keep real intranet URLs and personal contact details out of the demo.

The checkout uses browser-local demo accounts with salted password verifiers. Use synthetic `@example.test` addresses and dummy passwords. The registration handler can write the name, email, team, starting point and timestamp through Canva Code’s Data SDK when a Canva host supplies a connected sheet. `make run` keeps sign-ups on the device. The sheet payload excludes passwords and password verifiers.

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


## How to Use the app
- Register with your name, email, password, and state whether the user is new to Skoda or not. More experienced supervisors skip level 1, while those who are completely new to Skoda start from the beginning.
- Once registered, use the log-in page to access your personalized path.
- Open the learning modules, go through the material, and answer the quizzes.
- For every level, you must finish a specific number of learning modules. Finishing a module provides rewards.
- The Contacts tab allows you to access the contact details of your team and people from other departments.
- The Toolkit tab allows you to access available information that you may need. It brings you directly to the source, e.g., company website, Skoda space, and other relevant documentation.
- A Weekly Checkup allows the user to reflect on their journey in their first 90 days.
- Rewards are provided once the new leader finishes their journey. The lessons and resources continue to be available after finishing the learning path.


## Submission

The last commit before Friday 4 December 2026 at 10:30 counts. Make the repository public or give the organizers access as collaborators. Their GitHub usernames are shared on Slack.

Before submission, clone the repository into an empty folder, supply the organizer download as described above, and follow the setup and launch steps.
