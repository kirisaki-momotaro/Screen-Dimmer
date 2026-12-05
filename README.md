# Screen Dimmer

Click the sun icon in the GNOME top bar and move **Dimming** to the right to darken the desktop. With the menu open, press Down to focus the slider, then use Left and Right to adjust it. Move the slider all the way left to turn the filter off.

Screen Dimmer places a dark gray layer over the desktop, including fullscreen apps. GNOME draws open top-bar menus above the filter so the slider stays readable. The filter leaves the monitor's hardware brightness setting alone. The slider starts at zero whenever the extension is enabled.

## Requirements

- GNOME Shell 46. Run `gnome-shell --version` to check.
- GNU Make and the `gnome-extensions` command, which is part of GNOME Shell. The automated check also uses GJS.

On Ubuntu 24.04 with the default GNOME desktop, install Make with `sudo apt install make` if it is missing.

## Install from this checkout

1. Open a terminal in the project folder in your GNOME session and run `make install`. This builds the ZIP and installs it for your user.
2. Sign out of GNOME and sign back in so the Shell loads the installed version.
3. In the project folder, run `make enable`. The sun icon appears near the right side of the top bar.

Use the same steps to install an updated checkout. If GNOME reports that extensions are globally disabled, open the **Extensions** app and turn on its main switch, then run `make enable` again.

## Make commands

| Command | What it does |
| --- | --- |
| `make help` | Lists the available commands. |
| `make build` | Creates `build/screen-dimmer@kirisaki-momotaro.shell-extension.zip`. |
| `make check` | Builds the ZIP and tests the opacity calculation. |
| `make install` | Builds and installs or updates the ZIP for your user. |
| `make enable` | Shows the Screen Dimmer control after GNOME has loaded the extension. |
| `make disable` | Removes the control and restores the normal picture immediately. |

To remove the installed copy, run `make disable`, then `gnome-extensions uninstall screen-dimmer@kirisaki-momotaro`.
