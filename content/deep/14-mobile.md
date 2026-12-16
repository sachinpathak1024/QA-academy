{"module":"mobile"}
@@ deep mobile-basics
### One feature on the phone: the cart
On the web you test quantities and totals. On the phone the same cart has these extra tests:

| What happens | What must be true |
|---|---|
| A call comes while you type the address | After the call the text is still there |
| You turn the phone | Cart, text and scroll position stay |
| You go into a lift (no network) | A clear message, no endless circle, and it works again outside |
| You press Home and open ten other apps | Android may close your app. When you return, the cart is there |
| Battery saver is on | The app is slower, but works |
| Very large text in the settings | The Pay button is still reachable |
| The keyboard is open | It doesn't cover the field or the button |
| The phone has 100 MB left | A clear message, no crash |

Learn the groups and not the list: **interruption, network, rotation, background, settings, hardware**. With them you can answer "How do you test a mobile app?" for any app.

### How to simulate it without a lab
- Slow network: the emulator has a setting, or use the developer options and a proxy.
- Kill the app like Android does: `adb shell am kill com.shoplab` while it is in the background.
- Dark mode, font size, language: in the settings of the phone.
- Call and SMS: the emulator can send them from its menu.

### Native or hybrid: how can you see it?
In Android switch on *Developer options → Show layout bounds*. Native screens show many small boxes. A web page inside the app is **one** big box (a *WebView*). It matters for automation: for a WebView you must change the **context** in Appium.

### Android versions
Not everybody has the newest one. A typical app supports the last five or six versions. The differences are mostly in permissions, notifications and background work. So choose the oldest supported version, the newest one, and the most used one.

### iPhone details
Back gesture from the left edge, notch and Dynamic Island, permission texts that can be asked only once (if the user says no, they must go to the settings), and backup by iCloud. TestFlight versions expire after 90 days.
@@ yaad mobile-basics
- Mobile ke groups: **Interruption, Network, Rotation, Background, Permission, Battery/Storage, Update** (I-N-R-B-P-B-U).
- **Native** = Kotlin/Swift, **Hybrid** = ek code dono ke liye, **Mobile web** = browser mein.
- **Emulator** (Android) = hardware + software ki nakal. **Simulator** (iOS) = sirf software ki.
- Android file = **.apk / .aab**, iOS file = **.ipa**.
- Call aayi, phone ghumaya, lift mein network gaya: **cart bachna chahiye**.
- Release se pehle **asli phone** par zaroor test karo.
@@ deep mobile-appium
### What happens at each step
```
test (Python) → Appium server (port 4723) → UiAutomator2 driver → phone
```
The server speaks the same W3C protocol as Selenium. So your knowledge of waits, page objects and pytest stays useful.

### Start on your own computer
```
npm install -g appium
appium driver install uiautomator2
adb devices                    # is the phone there?
appium                         # start the server
```

### Capabilities, explained
| Capability | Meaning |
|---|---|
| `platformName` | Android or iOS |
| `appium:automationName` | UiAutomator2 or XCUITest |
| `appium:app` | Path of the .apk, if it must be installed |
| `appium:appPackage` / `appActivity` | Which installed app, and which first screen |
| `appium:udid` | Which phone, if several are connected |
| `appium:noReset` | `true` keeps the data of the app |
| `appium:autoGrantPermissions` | Android: says yes to all permissions |

`noReset` is a common reason for strange failures. With `true` the test starts with the login of yesterday. With `false` it starts clean, but slower.

### Find the locators
**Appium Inspector** is a free program that shows the screen and the elements. The accessibility ID is `content-desc` on Android and the accessibility identifier on iOS. If it is missing, ask the developers: one change helps your automation *and* blind users.

### Waits and gestures
```python
wait = WebDriverWait(driver, 15)
wait.until(EC.element_to_be_clickable((AppiumBy.ACCESSIBILITY_ID, "login_button"))).click()

driver.execute_script("mobile: scrollGesture", {       # Android
    "left": 100, "top": 400, "width": 800, "height": 1000,
    "direction": "down", "percent": 0.8})
```
Old examples use `TouchAction`. It was removed. Use `mobile:` commands or W3C actions.

### WebView inside the app
```python
print(driver.contexts)                 # ['NATIVE_APP', 'WEBVIEW_com.shoplab']
driver.switch_to.context("WEBVIEW_com.shoplab")
driver.find_element(By.CSS_SELECTOR, "#pay").click()
driver.switch_to.context("NATIVE_APP")
```
"The element is visible, but Appium can't find it" → think of a WebView first.
@@ yaad mobile-appium
- Rasta: **Test → Appium server (4723) → UiAutomator2 / XCUITest → phone**. Selenium ka bhai hai.
- **Capabilities** = kaunsa phone, kaunsi app, kaise start.
- Locator number 1: **Accessibility ID** (Android mein content-desc).
- `noReset=true` = purana data rahega. Ajeeb fail ka common kaaran.
- App ke andar web page? **Context switch**: NATIVE_APP → WEBVIEW.
- `TouchAction` purana ho gaya, `mobile: scrollGesture` use karo.
@@ deep mobile-release
### Update tests, the most forgotten ones
Your test phone always gets a fresh app. Real users update. So test like this:
1. Install the version that is in the **store** now.
2. Log in, put something in the cart, change settings, switch on notifications.
3. Install the new version over it: `adb install -r new.apk`.
4. Is the user still logged in? Is the cart there? Are the settings kept?
5. Repeat it from a version that is a year old.

A wrong change in the local database crashes the app for exactly the users who trusted you the longest.

### Read a crash step by step
```
FATAL EXCEPTION: main
Process: com.shoplab, PID: 9123
java.lang.NullPointerException: Attempt to invoke virtual method
  'int com.shoplab.Cart.getTotal()' on a null object reference
    at com.shoplab.CheckoutActivity.onResume(CheckoutActivity.kt:57)
    at android.app.Activity.performResume(Activity.java:8051)
```
Line 3: *what* happened: something was empty (null). Line 5: the first line with **your app's name** says *where*: CheckoutActivity, line 57, in `onResume`. `onResume` runs when the user comes back to the screen. So you already have an idea how to repeat it: open the checkout, go to another app, come back.

### Numbers after the release
- **Crash-free users**: 99.5% sounds good, but with one million users, 5000 people had a crash.
- **ANR**: the app did not react for 5 seconds (Android).
- **Start time**: more than about 2 seconds, and people leave.
- Reviews with one star: read them each day in the first week.

### Why a staged rollout
1% → 5% → 20% → 100%, with a look at the numbers between the steps. If something is wrong, you stop, and only 1% had the problem. Feature flags help even more, because you can switch a function off without a new version in the store.
@@ yaad mobile-release
- Sabse bhoola test: **store wali purani version se update**. Login, cart, settings bachne chahiye.
- Crash log mein dhoondho: **FATAL EXCEPTION** → phir **apni app ke naam wali pehli line** = kahan toota.
- App ko rollback **nahi** kar sakte. Isliye **staged rollout**: 1% → 5% → 20% → 100%.
- **Crash-free rate** aur **ANR** (5 sec freeze) par nazar rakho.
- Device choose karo: sabse zyada use hone wala + sasta phone + sabse purani version.

@@ lesson mobile-adb | adb: control an Android phone from the terminal | must | 30
**adb** (Android Debug Bridge) comes with the Android platform tools. With ten commands you work like a professional mobile tester.

### Connect
Switch on the developer options (tap seven times on the build number), then *USB debugging*.
```
adb devices              # must show "device", not "unauthorized"
adb -s R58M123 shell     # choose one, if there are several
```
*unauthorized* means: look at the phone and allow the connection.

### Apps
```
adb install app.apk
adb install -r app.apk               # update, keep the data
adb uninstall com.shoplab
adb shell pm list packages | grep shop   # how is the package called?
adb shell pm clear com.shoplab       # delete all data of the app, like new
adb shell am start -n com.shoplab/.MainActivity
adb shell am force-stop com.shoplab
```

### Proof for your bug report
```
adb shell screencap -p /sdcard/s.png && adb pull /sdcard/s.png
adb shell screenrecord /sdcard/v.mp4     # stop with Ctrl+C, then pull
adb logcat -c                            # empty the log
#  ... repeat the bug now ...
adb logcat -d > bug.log                  # save it
adb logcat -b crash -d                   # only crashes
```
Emptying the log first is a small trick with a big effect: the file contains only your bug.

### Create difficult situations
```
adb shell svc wifi disable
adb shell svc data disable
adb shell cmd battery unplug && adb shell cmd battery set level 4
adb shell cmd battery reset
adb shell settings put system font_scale 1.3
adb shell am kill com.shoplab            # like Android in the background
adb shell input text "hello"
adb shell input keyevent KEYCODE_BACK
```

### Random test
```
adb shell monkey -p com.shoplab -v 5000
```
5000 random taps and swipes. If the app crashes, the log shows it. Run it overnight on a test phone, and never on a phone with your real accounts.

### Information for the report
```
adb shell getprop ro.product.model
adb shell getprop ro.build.version.release
adb shell dumpsys package com.shoplab | grep versionName
```
Three lines, and the environment in your bug report is exact.

For iPhones there is no adb. Use Xcode, the Console app on a Mac, or the tools of *libimobiledevice*.
@@ yaad mobile-adb
- `adb devices` = phone juda hai? "unauthorized" aaye to **phone par allow** karo.
- `adb install -r` = update, data rahega. `pm clear` = app ekdum nayi jaisi.
- Bug ke liye: **`logcat -c` (saaf) → bug repeat karo → `logcat -d > bug.log`**.
- Screenshot: `screencap`, video: `screenrecord`.
- `monkey -p app 5000` = 5000 random tap, crash dhoondhne ke liye.
- Wifi band, battery 4%, bada font: sab adb se ho sakta hai.

@@ lesson mobile-strategy | Planning mobile tests and cloud devices | should | 25
### What runs where?
| Level | Where | When |
|---|---|---|
| Unit tests | Computer, no phone | Each pull request |
| API tests | Server | Each pull request |
| UI smoke (5 to 10 journeys) | 1 emulator, 1 simulator | Each pull request |
| UI regression | 5 to 8 real devices in the cloud | Each night |
| Exploration | Real phones in your hand | Each sprint |

The mistake of many teams: 300 Appium tests on one phone, which need six hours. Most of these checks belong in API tests.

### Choose devices with a table
Take the analytics of the app. Example for India:

| Device | Why |
|---|---|
| A popular mid-range phone, Android 14 | Biggest group |
| A cheap phone with 3 GB, Android 12 | Memory and speed |
| A phone with its own Android look (for example Xiaomi) | Battery saver closes apps |
| A Samsung phone with the newest Android | Newest rules |
| iPhone with the newest iOS | Biggest iOS group |
| Older small iPhone, oldest supported iOS | Layout |

Six devices cover often more than 80% of the typical problems. Check the list every six months.

### Device clouds
BrowserStack, Sauce Labs, AWS Device Farm and Firebase Test Lab rent real phones by the minute. You upload the app, change the address of the Appium server and some capabilities, and get a video and logs back. Costs are per minute and per parallel phone, so send only tests that need real devices.

Before you upload: does your company allow the unreleased app on a foreign server? Ask first.

### Tests only a person can do
Is it comfortable with one hand? Can you read it in the sun? Does it get hot? Does the video run on the train? Does the fingerprint work with wet fingers? Take the phone outside. A walk of 20 minutes with the app finds bugs that no emulator will ever show.

### A charter for a mobile session
> **Explore** the checkout **with** changing networks (Wi-Fi → mobile → none) **to discover** lost or double orders. 40 minutes, with a screen recording.
@@ yaad mobile-strategy
- Har PR: unit + API + 5-10 UI tests **emulator** par. Har raat: **asli phones** cloud par.
- 300 Appium test ek phone par = galat plan. Zyada tar check **API** mein daalo.
- Devices **analytics** se chuno: popular + sasta + Samsung/Xiaomi + naya iPhone + purana iPhone.
- Cloud = BrowserStack, Sauce Labs, Firebase. Upload se pehle **company ki permission**.
- Phone le ke **bahar jao**: dhoop, train, ek haath. Emulator yeh nahi pakdega.

@@ quiz
? What do you do before you repeat a crash, to get a clean log?
- adb reboot
+ adb logcat -c
- adb uninstall
> Then the saved log contains only your bug.
? A real user updates the app and loses the cart. Which test was missing?
+ Update from the store version with existing data
- A test with a new installation
- A load test
> Fresh test phones never show this problem.
? Appium can't find a button that you can see. What do you check first?
- If the phone is charged
+ If the button is inside a WebView, so the context must change
- If the app is in the store
> Print driver.contexts.
@@ questions
Q[junior]: Which adb commands do you use?
A: **adb devices** to check the connection, **install -r** to update, **logcat** for logs, **screencap** and screenrecord for proof, and **pm clear** to start with a fresh app.
Q[mid]: How do you test an app update?
A: I install the **store** version, log in and create **data**. Then I install the **new** version over it and check login, data and **settings**. I repeat it from an **old** version, because of changes in the local **database**.
Q[mid]: How do you automate a hybrid app?
A: I print the **contexts**, switch from **NATIVE_APP** to **WEBVIEW** for the web part, use web **locators** there, and switch **back**. The app must be built so that the WebView can be **debugged**.
Q[mid,scenario]: Users say that the app drains the battery. How do you test it?
A: I compare the **old** and the new version on the same **real** phone with the same steps for one hour. I look at **background** work, location, network calls and **wake locks** with the battery statistics, and I test with the screen **off**.
@@ why mobile-1
Use the groups and one example for each. Interruption: a call during the payment. Network: from Wi-Fi to mobile data in the lift. Rotation: typed text is lost. Background: Android closes the app. Permissions: camera denied. Installation: update keeps the data. Hardware: cheap phone with little memory.

Finish with: "And I go outside with it." It is simple, and interviewers remember it.
Yaad: I-N-R-B-P-B-U: Interruption, Network, Rotation, Background, Permission, Battery, Update.
@@ why mobile-2
An emulator imitates the hardware too, so it can run the real Android system, but it is slower. A simulator only imitates how iOS behaves. It is fast, but uses the processor and the memory of your Mac. So performance numbers from a simulator mean nothing.

Both can't show: real camera, battery, heat, fingerprint with a wet finger, real networks, brand-specific battery savers.
Yaad: Emulator = hardware + software. Simulator = sirf software. Battery, camera, speed = asli phone.
@@ why mobile-3
Give one known type of app for each: native for games and cameras, cross-platform (Flutter, React Native) for many shops and delivery apps, mobile web for news.

What it means for you: native means two apps and two test runs. Cross-platform means one code, but still two systems with different behavior. Mobile web means browser tests. A PWA is a website that can be installed and can work offline.
Yaad: Native = do app, do baar test. Hybrid = ek code, phir bhi dono par test. Web = browser test.
@@ why mobile-4
Draw the chain, and say that it is a client-server design: the server can run on another computer, and the test can be written in any language. Appium uses the tools of the makers inside: UiAutomator2 from Google and XCUITest from Apple. You test the *same* app that goes to the store, without changes.

Follow-up: "Why is XPath slow in Appium?" Because the whole screen must be turned into a big XML first.
Yaad: Client → Server → Driver → Phone. App mein koi badlav nahi. XPath slow.
@@ why mobile-5
Begin with the data of your own users, not with world statistics. In India the mix is different from the US. Then add risk: a cheap phone (memory), the oldest version (missing functions), the newest (new rules), a brand with a strong battery saver.

If the app is new and has no data: use public market numbers, and change the list after three months.
Yaad: Apne users ka analytics. Popular + sasta + purana + naya + Xiaomi/Samsung.
@@ why mobile-6
Explain the trick with the clean log: `adb logcat -c`, repeat the bug, `adb logcat -d > bug.log`. Then look for FATAL EXCEPTION and the first line with the name of the app.

Useful extras: free memory, free storage, was it the first start or after an update, how often out of ten. For users outside, tools such as Firebase Crashlytics collect the crashes automatically.
Yaad: Model + OS + app version + steps + network + log + video. logcat -c pehle.
@@ why mobile-7
Think about differences: mobile data is slower, has longer delays, changes the IP address, often uses IPv6, and some providers block ports. Possible causes: a timeout that is too short, a server that only allows certain networks (your office Wi-Fi!), or a certificate problem.

Test: second phone, other provider, Wi-Fi from a hotspot. If the hotspot of the same provider fails too, it is the network and not the phone. Look at the server log: did the request arrive at all?
Yaad: Doosra phone, doosri SIM, hotspot. Server log mein request pahunchi ya nahi?
@@ why mobile-8
Use the table: what runs at each pull request, at night, and before a release. Explain the *why*: feedback under 15 minutes for developers, wide coverage at night, human eyes before a release.

Include things that people forget: update tests, store rules, crash monitoring after the release, staged rollout, and feature flags, because a rollback is impossible on phones.
Yaad: PR = emulator + API, Raat = cloud real devices, Release = haath se + staged rollout + monitoring.
@@ why mobile-9
Connect each command with a moment in your work: "Before I repeat a bug, I empty the log. To test an update I use `install -r`. To start like a new user I use `pm clear`, which is faster than uninstalling." This shows real use and not a learned list.
Yaad: devices, install -r, logcat, screencap, pm clear. Har command ke saath ek situation bolo.
@@ why mobile-10
Make it concrete: "Version 3.1 saved prices as whole numbers, and 3.2 as decimals. New installations worked. Users with old data had a crash at the start." That is why fresh installations are not enough.

Include: notifications still on, login still valid, downloaded files still there, and the case that the user stops the update in the middle.
Yaad: Store version → data banao → naya install -r → sab bacha? Phir ek saal purani version se bhi.
@@ why mobile-11
Typical sign: the Inspector shows one big element with the class `android.webkit.WebView`. Developers must switch on `setWebContentsDebuggingEnabled(true)` for test builds, or Appium doesn't see the context. And the version of chromedriver must match the WebView on the phone. This is the most frequent error message in hybrid projects.
Yaad: contexts print karo → WEBVIEW mein jao → CSS locator → wapas NATIVE_APP.
@@ why mobile-12
Show a fair experiment: same phone, same brightness, same steps, battery at 100%, old version against new version, at least one hour. Then the tools: `adb shell dumpsys batterystats`, the energy profiler in Android Studio.

Suspects: location requested each second, network calls in the background, a wake lock that is never released, an endless repeat when the server doesn't answer. The last one is a classic, so also test with the network off.
Yaad: Same phone, purani vs nayi version, 1 ghanta. Shak: GPS, background calls, wake lock, infinite retry.
