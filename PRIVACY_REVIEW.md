# Privacy policy review — 6 Dec 2026

The policy at `/privacy` says "Last updated: May 2026". This file compares it with what the app does on `feat/1.20` (code read on 6 Dec 2026). **Status (6 Dec 2026, later the same day): Thomas approved; the policy was rewritten (EN and PT, "Last updated: December 2026") to close every point below.** Kept here as the record of why.

**Correction to point 2:** the app's MetricKit crash summaries are *not* shareable with support. Nothing outside `UCMDiagnosticReporter` reads them, so they never leave the device. Report a Bug sends only app version, iOS version and device model. The new policy says exactly that.

**Still open — check on a device:** whether Settings → Reset All Data also deletes the iCloud copy. It uses `context.delete(model:)`, a batch delete, and batch deletes may not be mirrored to CloudKit. The new policy promises only what is certain: Reset All Data clears the app, and the iCloud copy is removed from iOS Settings → iCloud → Manage Storage. If the reset does sync, §8 can say so.

Checked in the app: Info.plist permission strings, `PrivacyInfo.xcprivacy`, framework imports, every `URLSession`/`https://` use (none: the app makes no network calls of its own), the models (no image data is stored), the scanner, notifications, the support email and "Reset all data".

## Inaccurate statements (wrong today)

1. **§6 Data deletion: "you can delete all app data at any time by uninstalling the app."**
   With iCloud sync on, uninstalling leaves the copy in the user's iCloud. Reinstalling brings it back. The ways to really delete are:
   - in the app, Settings → Reset all data (`resetAllData()`), which syncs the deletion to iCloud;
   - iOS Settings → [name] → iCloud → Manage Storage → ucm.
   The policy should name both.

2. **§2 "We do not collect … usage analytics or crash reports."**
   The app has no analytics SDK, and that part is true. But:
   - Apple sends crash reports and App Analytics to the developer from users who opted in to "Share with App Developers".
   - The app keeps the last 20 crash summaries on the device (`UCMDiagnosticReporter`, MetricKit). The user can send them to support.
   The policy should say what Apple shares with the developer, and that the app's own diagnostics stay on the device unless the user sends them.

3. **Short version: "Your financial data never leaves your devices."**
   Three user-initiated paths take data off the device:
   - CSV export, through the share sheet;
   - iCloud sync, to the user's own iCloud (the policy covers this in §1, but the headline is absolute);
   - the bug-report email, which includes app version, iOS version and device model.
   Suggested direction: "never reaches us" or "never leaves your control", plus a sentence on export.

4. **§2 "We do not collect names, email addresses, or any contact information."**
   If a user writes to `developer@thothi.com.br` from Settings → Help (feedback or bug report), we receive their email address and whatever they write. The policy should say that support email is used only to reply.

## Not mentioned (features added since May 2026)

5. **Receipt scanner.** §3 covers the on-device scan. It doesn't mention:
   - the **camera** and **photo library** permissions (Info.plist asks for both);
   - that receipt images are not stored after the scan. That's true today: no model stores image data.

6. **CSV import** (bank and card files, odometer readings). Files the user picks are read on the device and nothing is uploaded. Not mentioned.

7. **Notifications** (bill and card-due reminders, milestones):
   - They are scheduled locally on the device; there is no remote push for these.
   - They can show amounts on the Lock Screen.
   - Not mentioned. Worth a line, plus how to turn them off.

8. **Car mileage.** Odometer readings are typed in or imported. The app has no location access (no CoreLocation, no location permission), so the "Location data" line in §2 still holds. The feature isn't mentioned.

9. **Widgets.** Home and Lock Screen widgets show balances and amounts through the App Group. Not mentioned.

10. **Siri and Shortcuts (App Intents).**
    - Requests go through Apple's Siri and Shortcuts.
    - From 1.20, every intent needs the iPhone unlocked.
    - Not mentioned.

11. **Face ID / passcode lock** (LocalAuthentication):
    - The app never sees biometric data; iOS only answers yes or no.
    - Not mentioned.
    - It's a selling point for a privacy page.

## Minor

12. **§4 framework list** names SwiftUI, SwiftData, Vision, StoreKit and CloudKit. The app also uses UserNotifications, WidgetKit, App Intents, LocalAuthentication, PhotosUI, MetricKit and Charts. The claim "only Apple's first-party frameworks" is still true; only the list is incomplete.

13. **§8** promises in-app notice "if we ever add features that collect data". Nothing added collects data for us, so no notice is owed. The date should still move when the text changes.

14. **Portuguese version** (`/privacy`, PT section): every point above applies to it too.

## Still true

- No third-party analytics, advertising or tracking SDKs (`NSPrivacyTracking` is false, no tracking domains).
- No account, no login.
- The app makes no network calls to our servers or any third-party server.
- Purchases are handled by Apple (StoreKit).
- Receipt scanning is on-device, with no network.
