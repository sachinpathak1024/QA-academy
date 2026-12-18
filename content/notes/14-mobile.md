@@ note mobile
# 📱 Mobile testing basics
- **Native app**: built for one system (Kotlin for Android, Swift for iOS). **Hybrid**: web code in an app frame. **Mobile web**: a site in the phone browser.
- **Only on phones**: calls and messages in between, weak or no network, rotation, permissions, battery, notifications, small screens, gestures.
- **Update test**: install the old store version, then update. Data and login must stay.
- **Emulator**: copies hardware and software (Android). **Simulator**: copies only software (iOS). **Real device**: camera, battery, speed, touch.
fig: mobile-basics 0
fig: mobile-basics 1
yaad: Emulator = Android, Simulator = iOS. Release se pehle asli phone.
# 🤖 Appium
- **Appium**: the Selenium idea for apps. Test → Appium server → driver → phone.
- **UiAutomator2** for Android, **XCUITest** for iOS (needs a Mac).
- **Capabilities**: platformName, deviceName, app, automationName.
- **Locators**: **accessibility id** (works on both), id, XPath (slow).
- **Hybrid apps**: switch between **NATIVE_APP** and **WEBVIEW** contexts.
- **Appium Inspector**: see the elements of the app.
fig: mobile-appium 0
yaad: Accessibility id sabse achha, dono platform par chalta hai.
# 🔌 adb
- `adb devices`: is the phone connected?
- `adb install app.apk`, `adb uninstall package`.
- `adb logcat`: the log. Filter for the crash: `adb logcat | grep FATAL`.
- `adb shell`: a terminal on the phone. `adb shell screencap`: screenshot.
- **APK**: installs on a phone. **AAB**: sent to the Play Store, which makes APKs from it.
fig: mobile-adb 0
yaad: Crash aaya? adb logcat mein FATAL dhoondho.
# 🏪 Release and strategy
- **Internal test track** (Google Play) and **TestFlight** (iOS) for testers.
- **Store review**: can take hours or days. Plan time for it.
- **Staged rollout**: 1%, 5%, 20%, then all. Stop if crashes rise.
- **Crash-free users** and **ANR** (app not responding) show quality.
- **Device choice**: from the statistics of your users: most used, a cheap slow one, the oldest supported system.
- **Device farm**: many real phones in the cloud.
fig: mobile-release 0
fig: mobile-strategy 0
yaad: App wapas nahi bula sakte, isliye dheere dheere rollout.
