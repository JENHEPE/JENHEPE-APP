JEN HEPE Android app (Google Sheet version)

PART A - Google Sheet backend (see Code.gs)
1. sheets.google.com > Blank spreadsheet. Name it "JEN HEPE Data".
2. Extensions > Apps Script. Delete the sample code, paste all of Code.gs.
3. Change CHANGE-THIS-TO-YOUR-OWN-WORD to your own private word. Save.
4. Deploy > New deployment > gear icon > Web app.
   Execute as: Me.  Who has access: Anyone.  Deploy.
5. Allow access when Google asks (Advanced > Go to project > Allow).
6. Copy the "Web app URL".

PART B - Build the APK
1. Create a free account at github.com, then a new repository.
2. Upload ALL files from this folder (including the hidden .github folder).
3. Open the Actions tab. "Build Android APK" runs by itself (about 5 minutes).
4. When green, download JEN-HEPE-apk, unzip it, send app-debug.apk to the phone.
5. Tap the file, allow "Install unknown apps".

Your logo (resources/icon.png) becomes the app icon automatically during the build.

PART C - First open
Paste the Web app URL and your secret word in the app, tap Connect.
Do the same on your partner's phone.
