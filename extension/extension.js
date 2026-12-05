import Meta from 'gi://Meta';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

import {dimmingOpacity} from './model.js';
import {createOverlay, createPanelControl} from './view.js';

export default class ScreenDimmer extends Extension {
    enable() {
        this._overlay = createOverlay(global.stage);
        // GNOME raises open menus within this group, keeping the slider readable.
        Main.uiGroup.add_child(this._overlay);

        const {button, slider} = createPanelControl();
        this._button = button;
        slider.connect('notify::value', () => this._setDimming(slider.value));
        Main.panel.addToStatusArea(this.uuid, button);
    }

    disable() {
        if (this._overlay) {
            this._setDimming(0);
            this._overlay.destroy();
            this._overlay = null;
        }
        this._button?.destroy();
        this._button = null;
    }

    _setDimming(level) {
        const opacity = dimmingOpacity(level);
        const active = opacity > 0;
        if (active !== this._overlay.visible) {
            // Fullscreen apps can bypass compositing. Keep GNOME drawing the
            // overlay while dimming, then restore normal fullscreen behavior.
            if (active)
                Meta.disable_unredirect_for_display(global.display);
            else
                Meta.enable_unredirect_for_display(global.display);
        }
        this._overlay.opacity = opacity;
        this._overlay.visible = active;
    }
}
