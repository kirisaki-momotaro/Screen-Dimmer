.DEFAULT_GOAL := help

UUID := screen-dimmer@kirisaki-momotaro
BUNDLE := build/$(UUID).shell-extension.zip

.PHONY: help build check install enable disable

help:
	@printf '%s\n' \
		'make build    Package the extension as a ZIP file' \
		'make check    Test the dimming calculation and package the extension' \
		'make install  Install or update the extension for your user' \
		'make enable   Enable the extension after signing back in' \
		'make disable  Disable the extension and turn off dimming'

build:
	mkdir -p build
	gnome-extensions pack --force --extra-source=model.js --extra-source=view.js --out-dir=build extension

check: build
	gjs -m tests/opacity.js

install: build
	gnome-extensions install --force "$(BUNDLE)"
	@printf '%s\n' 'Sign out and back in, then run make enable from this folder.'

enable:
	gnome-extensions enable "$(UUID)"

disable:
	gnome-extensions disable "$(UUID)"
