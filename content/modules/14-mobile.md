{"id":"mobile","title":"Mobile testing: Android and iOS","icon":"📱","group":"auto","about":"Phones are different: calls, rotation, bad internet, permissions. By hand and with Appium."}
@@ lesson mobile-basics | What is special about phones | must | 30
### Three kinds of apps
| Kind | Made with | What to remember |
|---|---|---|
| **Native** | Kotlin (Android), Swift (iOS) | Fast. Two separate apps, so test both. |
| **Hybrid / cross-platform** | Flutter, React Native, or a web page in an app | One code base, but small differences on each system |
| **Mobile web / PWA** | A website | No store. Depends on the browser. |

### The mobile checklist
- **Interruptions**: call, message, alarm, low battery. Is the cart still there afterwards?
- **Network**: Wi-Fi to mobile data, slow, offline, airplane mode
- **Rotation** and different screen sizes, notch, dark mode, large text
- **Permissions**: allow, deny, deny for ever, change later in the settings
- **Background**: switch to another app, lock the phone, come back
- **Install, update, uninstall.** An update must keep the data.
- **Battery, memory and storage**
- **Gestures**: tap, long press, swipe, pinch

### Android and iOS
| | Android | iOS |
|---|---|---|
| App file | `.apk`, for the store `.aab` | `.ipa` |
| Back | System back button or gesture | Swipe from the left edge, or a button in the app |
| Devices | Thousands of models | Few models, quick updates |
| Logs | `adb logcat` | Console app and Xcode on a Mac |
| Test versions | Google Play internal testing | TestFlight |
| Automation | UiAutomator2, Espresso | XCUITest, needs a Mac |

### Emulator, simulator, real phone
An **emulator** (Android) copies hardware and software. A **simulator** (iOS) copies only the software. Both are good for daily work. Use real phones before a release for camera, battery, real network and speed.
@@ lesson mobile-appium | Appium: automation for Android and iOS | must | 35
**Appium** uses the same WebDriver idea as Selenium, but for apps. Your script talks to the Appium server, and the server uses a **driver**: **UiAutomator2** for Android, **XCUITest** for iOS.

```python
from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.webdriver.common.appiumby import AppiumBy

opts = UiAutomator2Options()
opts.app_package = "com.shoplab"
opts.app_activity = ".MainActivity"
driver = webdriver.Remote("http://localhost:4723", options=opts)

driver.find_element(AppiumBy.ACCESSIBILITY_ID, "login_button").click()
```

For iOS use `XCUITestOptions()`. These settings (`platformName`, `app`, `udid`) are called **capabilities**.

### Locators
1. **Accessibility ID**: works on both systems and helps blind users too
2. `AppiumBy.ID, "com.shoplab:id/login_button"` on Android
3. `-android uiautomator` or `-ios predicate string`
4. XPath is slow on phones. Use it last.

### What our labs do
The labs use a **simulated phone** that answers like a real Appium server. Your script is real, but the phone is not. Real devices also have keyboards that cover buttons, animations and slow starts.

### Try it on a real Android phone
The guide **docs/real-android-phone.md** shows developer mode, `adb devices` and the Appium server.

**Real iOS automation needs a Mac with Xcode.** Without one you can write and check the script here, or use a cloud service such as BrowserStack or Sauce Labs.
@@ lesson mobile-release | Stores, crashes and device choice | should | 20
### Which devices do we test?
Look at the numbers of your users. Choose for example: the most used Android phone, one cheap phone with little memory, one large screen, the newest and the oldest supported version of each system.

### Before the store
- Version number is higher than before
- Update from the last store version keeps login and data
- Permissions have a reason that users understand
- Store texts, screenshots and privacy information are right
- Apple and Google both review apps. A crash at the start or a missing test account is a common reason for rejection.

### After the release
Watch the **crash-free rate**, ANRs ("App not responding" on Android), reviews, and release to a small percentage first (**staged rollout**). You can't roll back an app that users installed. You can only stop the rollout and send a new version. This makes testing before release more important than on the web.

### Crash logs
`adb logcat -b crash` shows the last crash. Look for `FATAL EXCEPTION`, then the first line with the name of your app.
@@ quiz
? What should you check after a phone call during checkout?
+ The cart and typed text are still there
- The ringtone
> Interruption tests find many real bugs.
? What do you need for real iOS automation?
- Any Windows laptop
+ A Mac with Xcode, or a cloud service
- Only an Apple ID
> XCUITest runs only on macOS.
? Which locator works on both Android and iOS?
+ Accessibility ID
- Resource ID
- UiAutomator text
> Ask developers to add them. Blind users profit too.
? You found a crash after the store release. Can you roll back like on the web?
- Yes, in one minute
+ No, stop the rollout and send a new version
> This is why staged rollout is used.
@@ questions
Q[junior]: What do you test on mobile that you do not test on the web?
A: **Interruptions** such as calls, **network** changes, **rotation**, **permissions**, background and lock, **battery**, install and **update**, gestures, and different **devices**.
Q[junior]: What is the difference between an emulator and a simulator?
A: An **emulator** copies **hardware and software** (Android). A **simulator** copies only the **software** (iOS). I use both for daily work and **real devices** before a release.
Q[junior]: What is the difference between native, hybrid and web apps?
A: **Native**: made for one system, installed from the store. **Hybrid**: web technology or one code base inside an app. **Web**: opens in the **browser**.
Q[mid]: How does Appium work?
A: The script sends **WebDriver** commands to the **Appium server**. The server uses **UiAutomator2** on Android or **XCUITest** on iOS. **Capabilities** tell it which device and app to use.
Q[mid]: How do you choose devices for testing?
A: From **analytics**: the most used models and **system versions**. I add one **low-end** phone, one large screen, and the oldest **supported** version. For the rest I use a **device farm**.
Q[mid]: The app crashes. Which information do you collect?
A: **Steps**, device model, system and **app version**, network state, and the crash **log**: **adb logcat** on Android, the Console or Xcode on iOS. A **video** helps too.
Q[mid,scenario]: Payment works on Wi-Fi but fails on mobile data. What do you do?
A: I repeat it on **two phones** and two **networks**. I test **slow** and unstable connections, check the **timeout** and the server log, and look whether the money was **taken twice** after a retry. Then I report it with **times** and network type.
Q[senior]: How do you build a mobile test strategy?
A: **Unit** tests in each app, **API** tests for the shared service, a small set of **Appium** journeys on **two or three** devices per pull request, a bigger **device farm** run at night, and manual **exploratory** tests on real phones before the **staged rollout**.
@@ notes
- Native, hybrid, web. `.apk/.aab` and `.ipa`.
- Checklist: interruptions, network, rotation, permissions, background, update, battery, gestures.
- Emulator = hardware + software. Simulator = software only.
- Appium: UiAutomator2 (Android), XCUITest (iOS, **needs a Mac**).
- Best locator: **accessibility ID**.
- Crash: `adb logcat`, search `FATAL EXCEPTION`.
- No rollback in stores: use **staged rollout**.
