# Try Appium on a real Android phone

The labs use a simulated phone. Here you run the same kind of script on your own phone. You do this on your **computer**, not in the lab container.

> The authors have not tested these steps on every phone. Menu names differ between brands.

## 1. Prepare the phone
1. Settings → About phone → tap **Build number** seven times.
2. Settings → System → Developer options → switch on **USB debugging**.
3. Connect the USB cable. Press **Allow** on the phone.

## 2. Prepare the computer
**Windows users:** WSL does not see USB devices by itself. The easiest way is to install Node.js, Python and the Android *platform-tools* in Windows, and to run these commands in PowerShell.

```bash
adb devices                  # must show your phone with the word "device"
npm install -g appium
appium driver install uiautomator2
python3 -m venv venv && . venv/bin/activate    # an own folder for Python packages (Windows: venv\Scripts\activate)
pip install Appium-Python-Client
appium                       # leave this window open
```

Set the variable `ANDROID_HOME` to your Android SDK folder first. `appium driver doctor uiautomator2` shows what is missing.

## 3. A first test: the Settings app
```python
from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.webdriver.common.appiumby import AppiumBy

opts = UiAutomator2Options()
opts.app_package = "com.android.settings"
opts.app_activity = ".Settings"
driver = webdriver.Remote("http://localhost:4723", options=opts)
try:
    items = driver.find_elements(AppiumBy.CLASS_NAME, "android.widget.TextView")
    print([i.text for i in items])
    assert items
finally:
    driver.quit()
```

## 4. ShopLab on the phone
```bash
adb reverse tcp:4001 tcp:4001
```
Now open `http://localhost:4001/m?os=android` in Chrome on the phone. This is the healthy demo copy of the shop, without planted bugs and without the simulator buttons. To test the copy of your lab, open the link "Shop rules" in the phone lab, and use the same address with `m?os=android` in place of `rules`.

## When it does not work
- `adb devices` is empty: use another cable. Many cables can only charge.
- `unauthorized`: unlock the phone and press Allow.
- Crash logs: `adb logcat -b crash`

## iPhone
Real automation needs a Mac with Xcode, a developer account and the driver `xcuitest`. Cloud services such as BrowserStack or Sauce Labs are another way.
