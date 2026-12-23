# Nokbot

One workspace for your coding agents and computers. Run Claude Code, Codex and others on your own machines, watch them work and take over when you want.

This repository holds the **downloads** and the **issue tracker**. The source code is not here.

## Download

Get the installer for macOS, Windows or Linux from the [latest release](https://github.com/Peculial/nokbot/releases/latest).

The beta isn't signed yet, so your system warns you the first time:

- **macOS:** open the `.dmg` and drag Nokbot to Applications. Open it once, then go to **System Settings › Privacy & Security** and click **Open Anyway**.
- **Windows:** run the setup `.exe`. If SmartScreen stops it, choose **More info › Run anyway**. Bots on this computer need Git for Windows (`winget install Git.Git`).
- **Linux:** make the `.AppImage` executable (`chmod +x Nokbot*.AppImage`) and run it, or install the `.deb`.

You also need an agent such as Claude Code or Codex, signed in with your own account.

## Feedback

[Open an issue](https://github.com/Peculial/nokbot/issues/new/choose). Issues are public: never paste API keys, tokens or private file names. For a security problem, write to peculialorg@gmail.com instead.

## Good to know

- It is a beta: keep backups of anything that matters.
- Bots run commands with your permissions. Leave auto-approve off unless they work in a sandbox.
- Saving files to Google Drive needs [a one-time setup](GOOGLE_DRIVE.md).
