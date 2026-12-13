---
title: "Install"
description: "Get Wefty on macOS, Windows or Linux."
---

Wefty is in beta. Every build is on the [releases page](https://github.com/CodeStrate/Wefty/releases). Builds aren't signed yet, so macOS and Windows ask you to confirm the first launch.

| OS | File |
|---|---|
| macOS 13 or later, Apple silicon | `.dmg` or `.zip`, or Homebrew |
| Windows 10 and 11 (x64) | `Wefty-Setup-<version>.exe` |
| Ubuntu and Debian | `wefty_<version>_amd64.deb` |
| Any Linux | `Wefty-<version>.AppImage` |

There's no Intel Mac build yet.

## macOS with Homebrew

```sh
brew install --cask codestrate/tap/wefty
```

The cask installs the same `.dmg` as the releases page, so the first launch still needs the step below. `brew uninstall --zap --cask wefty` also removes Wefty's settings and saved handoffs from `~/Library`.

## macOS from the DMG

1. Open the `.dmg` and drag Wefty into Applications.
2. Open Wefty once. macOS refuses because the app isn't notarized.
3. Go to **System Settings → Privacy & Security**, scroll down, and click **Open Anyway**.

You only do this once per install. Builds older than 0.2.0 said the app was "damaged" instead; for those, run `xattr -cr /Applications/Wefty.app`.

## Windows

Run the installer. SmartScreen shows "Windows protected your PC": click **More info**, then **Run anyway**. The installer lets you choose the install folder.

The terminal uses PowerShell 7 (`pwsh`) if it's on your `PATH`, and Windows PowerShell 5.1 otherwise.

## Linux

The `.deb`:

```sh
sudo apt install ./wefty_*.deb
```

The AppImage:

```sh
chmod +x Wefty-*.AppImage
./Wefty-*.AppImage
```

The terminal uses your `$SHELL`, falling back to `/bin/bash`.

## Updating

Wefty checks GitHub for a new release shortly after it starts, then once a day while it's open. When there is one, a download button with a dot appears at the top of the sidebar. Its menu has **Download**, which gets the installer for your OS, and **What's New**, which opens the release notes.

To check now, use **Wefty → Check for Updates…** on macOS, or **Help → Check for Updates…** on Windows and Linux. **Settings → Updates** shows your version and turns the daily check off.

Wefty can't update itself yet. Install the new version over the old one; your settings and handoffs stay. With Homebrew, run `brew upgrade --cask wefty`. For the `.deb`, install the new package with `apt` as above.

Offline or behind a firewall, the daily check fails quietly, and **Check for Updates…** says it couldn't connect. Builds from source don't check on their own.
