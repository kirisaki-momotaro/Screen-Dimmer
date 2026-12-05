import Clutter from 'gi://Clutter';
import St from 'gi://St';

import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';
import {Slider} from 'resource:///org/gnome/shell/ui/slider.js';

export function createPanelControl() {
    const button = new PanelMenu.Button(0.5, 'Screen Dimmer');
    button.add_child(new St.Icon({
        icon_name: 'display-brightness-symbolic',
        style_class: 'system-status-icon',
    }));

    const item = new PopupMenu.PopupBaseMenuItem({
        activate: false,
        reactive: false,
        can_focus: false,
    });
    const controls = new St.BoxLayout({vertical: true, style: 'min-width: 12em;'});
    const slider = new Slider(0);
    slider.accessible_name = 'Dimming';
    controls.add_child(new St.Label({text: 'Dimming'}));
    controls.add_child(slider);
    item.add_child(controls);
    button.menu.addMenuItem(item);

    return {button, slider};
}

export function createOverlay(stage) {
    // A non-interactive layer lets clicks reach the desktop. Binding it to the
    // stage keeps it the right size when the monitor layout changes.
    const overlay = new St.Widget({
        name: 'screen-dimmer-overlay',
        style: 'background-color: #101010;',
        reactive: false,
        visible: false,
    });
    overlay.add_constraint(new Clutter.BindConstraint({
        source: stage,
        coordinate: Clutter.BindCoordinate.ALL,
    }));
    return overlay;
}
