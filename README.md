# GNOME Screen Dimmer

**GNOME Shell 46 · JavaScript · December 2026**

If your monitor still feels too bright at its lowest setting, use the sun icon in the GNOME top bar to dim the picture further. The extension adds a dark gray layer over the desktop and leaves the monitor’s brightness setting alone.

![Illustration of the same mountain lake with the slider at zero, halfway and maximum](docs/dimming.svg)

*Illustration of the filter at three slider positions. From left to right, the overlay is off, 40% opaque and 80% opaque.*

## Using the slider

- **Mouse** — Click the sun icon and drag **Dimming** to the right. Move it all the way left to remove the filter.
- **Keyboard** — With the menu open, press the down arrow to focus the slider. Use the left and right arrows to adjust it.

The filter covers fullscreen apps and lets clicks pass through. GNOME draws open top-bar menus above it, so the controls stay readable. Each time you enable the extension, the slider starts at zero.

## Install on GNOME Shell 46

Check your version with `gnome-shell --version`. You’ll need GNU Make and the `gnome-extensions` command. On Ubuntu 24.04 with the default GNOME desktop, install Make with `sudo apt install make` if needed.

1. From this checkout, run `make install` in your GNOME session. This builds the extension and installs it for your user.
2. Sign out of GNOME and sign back in to load the installed version.
3. Return to this folder and run `make enable`. Look for the sun icon near the right side of the top bar.

Use the same steps to install an update. If GNOME reports that extensions are globally disabled, turn on the main switch in the **Extensions** app and run `make enable` again.

## How dimming works

The [slider](extension/view.js) sends a value from 0 to 1 to the [controller](extension/extension.js). The [opacity calculation](extension/model.js) multiplies that value by 204 and rounds it to a whole number. GNOME uses a scale of 0 to 255, so the maximum overlay opacity is 204 ÷ 255, or **80%**.

At zero the controller hides the overlay and restores normal fullscreen behavior. Disabling the extension removes both the overlay and the top-bar control.

## Make commands

| Command | What it does |
| --- | --- |
| `make help` | Lists the available commands. |
| `make build` | Creates `build/screen-dimmer@kirisaki-momotaro.shell-extension.zip`. |
| `make check` | Builds the ZIP and runs the [opacity tests](tests/opacity.js) with GJS. |
| `make install` | Builds and installs or updates the ZIP for your user. |
| `make enable` | Shows the Screen Dimmer control after GNOME has loaded the extension. |
| `make disable` | Removes the control and restores the normal picture immediately. |

To remove the installed copy, run `make disable`, then `gnome-extensions uninstall screen-dimmer@kirisaki-momotaro`.
