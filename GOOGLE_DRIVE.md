# Google Drive

Save the files bots make to your own Drive, so they outlive the bot and its computer. Nokbot asks for one permission, `drive.file`: it can create files and folders and change the ones it created, and sees nothing else in your Drive.

You use your own Google client, made once:

1. Open [console.cloud.google.com](https://console.cloud.google.com/) and create a project (any name, e.g. "Nokbot").
2. **APIs & Services → Library**: enable **Google Drive API**.
3. **Google Auth Platform → Branding**: app name "Nokbot", your email as support and developer contact.
4. **Audience**: user type **External**, then **Publish app** (status *In production*). While an app is in *Testing*, Google ends the sign-in after 7 days. `drive.file` is a non-sensitive scope, so Google's review shouldn't be needed; if the consent screen says the app isn't verified, it is your own app.
5. **Data Access**: add the scope `https://www.googleapis.com/auth/drive.file`.
6. **Clients → Create client**: type **Desktop app**. Copy the **client ID** and **client secret**.

Then in Nokbot: **Plugins › Connectors › Google Drive › Connect**, paste both, and approve in the browser that opens. Google's screen says Nokbot wants to see, edit, create and delete only the Drive files you use with this app. The secret and the sign-in are kept in your Keychain, Windows credential store or Linux keyring. Connecting and disconnecting happen on the computer that runs Nokbot. From a terminal: `nokbot drive status`, `nokbot drive logout`. `NOKBOT_DRIVE_CLIENT_ID` overrides the saved client ID.

Saving files:

- Open a file and press **Save to Drive**, or press **Save all to Drive** under a reply (**Save all** in the **Files** panel). They go to `Nokbot/<bot name> (<bot id>)/`, with their subfolders. Saving a file again updates the same Drive file.
- Turn on **Save new files to Google Drive** in a bot's details (or in **Options** when you start it) to save what each turn makes. It is off by default, and a failed upload is noted under the reply without failing the turn. Anything the turn made is saved, including files that hold keys, so check what a bot writes.
- Files up to 1 GB. A phone with **Control** can save; a **Watch** phone only sees the links.
