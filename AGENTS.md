# Instructions for AI agents

## Project map

Screen Dimmer is a GNOME Shell 46 extension. Start with [README.md](README.md) for user-facing behavior, build and installation steps.

```text
extension/
  extension.js    Controller. Connects the slider to the filter and cleans up on disable.
  model.js        Model. Converts the slider value to overlay opacity.
  view.js         View. Builds the top-bar menu and the gray overlay.
  metadata.json   GNOME extension identity and supported Shell versions.
tests/
  opacity.js      Checks the opacity calculation at zero, halfway and maximum.
Makefile          Build, check, install, enable and disable commands.
```

## Change workflow

1. Read the affected code, its callers and the relevant documentation. Load the Ponytail skill for every code addition and use the smallest complete change.
2. For every frontend change, load the relevant skills and use Mobbin to find and inspect grounded references. Apply the relevant interaction patterns using native GNOME controls. Verify the actual interface in GNOME, including pointer and keyboard input where relevant. Report any verification you could not complete.
3. Keep the MVC roles above clear. For future web modules, follow the framework's conventions. In Angular, group screens under `pages/` and keep reusable UI, services and models separate. In Spring, use controllers for HTTP, services for business logic, and repositories for persistence. Services call repositories and never issue queries or open database connections directly. Keep models, DTOs, migrations and tests in their appropriate locations.
4. Use readable names. Add brief signposts at lifecycle boundaries and comments that explain intent, unfamiliar APIs or surprising values in plain language. For an unfamiliar library, explain what it handles and why it was chosen.
5. Update the relevant documentation in the same change. Update the README when setup, supported platforms, commands or behavior change. Maintain the Makefile and its `help` target so people can run common tasks without memorizing commands.
6. Run `make check`. For Shell changes, verify the installed bundle in a development session before release. Check that the slider changes dimming, zero restores the picture, and disabling removes both the overlay and panel icon.
7. Make changes in the GitHub project repository on a development branch. Pass checks and review through a pull request before merging and releasing. Never edit production server code directly or use a server as the source of a fix.
8. Use Git subjects in the form `type: Capitalized imperative summary`, such as `feat: Add the screen dimming slider`, `fix: Restore the screen after disabling`, or `chore: Update the installation guide`. End every code-change response with a recommended commit subject and keep explanations brief enough for a novice engineer.

## Stack conventions for future web projects

When a future project needs PostgreSQL, Spring and Angular, run the database in Docker in development and install it on the production host. Run Spring and Angular directly in development and in containers in production. Use Nginx where a reverse proxy is needed. Screen Dimmer runs entirely inside the desktop session.
