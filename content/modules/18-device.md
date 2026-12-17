{"id":"device","title":"Hardware, IoT and robots","icon":"🦾","group":"auto","extra":true,"about":"Smart locks, sensors, watches and robots. Here a bug can open a door or hurt a person."}
@@ lesson device-basics | What is different when you can touch the product | must | 15
A smart bulb is not only an app. It has **hardware** (the parts), **firmware** (the program inside the device), a **cloud** and an **app**. A bug can sit in each of them.

### Three things change
- **You cannot fix it with one click.** A website is repaired in minutes. A device is already in the kitchen of the customer.
- **The world is part of the test.** Heat, water, dust, weak Wi-Fi and an empty battery are normal.
- **Mistakes can hurt.** A heater that does not stop is worse than a page that does not load.

### What a tester of devices does
| Area | Example question |
|---|---|
| Function | Does the lock open with the right code, and only then? |
| Connection | What happens when the Wi-Fi is gone? |
| Power | What happens when the battery is empty while it works? |
| Environment | Does it work at 45 °C on a balcony? |
| Safety | Can it hurt a person if one part breaks? |
| Update | Does it still start after a broken update? |

Your knowledge of test cases, boundary values and bug reports stays useful. You add the physical world.
@@ lesson device-iot | IoT: device, cloud and app | must | 20
**IoT** (Internet of Things) means: things with a network connection. A thermometer sends its value, the cloud saves it, and the app shows it.

### MQTT, the post office of IoT
Many devices do not use normal web requests. They use **MQTT**. A device **publishes** a message to a **topic**, for example `home/kitchen/temp`. A **broker** passes it on to everybody who **subscribed** to this topic.

| Quality level | Meaning | Test idea |
|---|---|---|
| QoS 0 | At most once | A message can get lost. Is that okay here? |
| QoS 1 | At least once | It can arrive twice. Does the door open twice? |
| QoS 2 | Exactly once | Slow. Is it really needed? |

### Five tests for each connected device
1. **Pairing:** first connection, wrong Wi-Fi password, second phone.
2. **Offline:** switch the router off. Does the device still do its main work?
3. **Back online:** are the saved values sent later, with the right time?
4. **Delay:** you press "off" in the app. After how many seconds is it off?
5. **Security:** default password, open ports, data without encryption.

Test also what the app shows when the device is offline. An old value without a warning is a bug.
@@ lesson device-update | Firmware and updates over the air | must | 15
**Firmware** is the program inside the device. An update through the network is called **OTA** (over the air). If it goes wrong, the device may never start again. People call that a **brick**.

### A safe update
1. The device checks the battery and the free memory.
2. It downloads the file and compares the **checksum** (a fingerprint of the file) and the **signature** (who made it).
3. It installs the new version **next to** the old one.
4. It restarts. If the new version does not start, it goes **back to the old one**.

### What to test
- Power off in the middle of the download, and in the middle of the installation
- A file with one wrong byte, and a file without a valid signature
- Battery just below and just above the limit
- From the **oldest** version in the field directly to the new one
- Settings and pairing after the update
- The same version again, and an older version

Version numbers are not normal text. `1.10` is newer than `1.9`, but a text comparison says the opposite.
@@ lesson device-bench | Test without the real device | should | 15
Often the hardware comes late, or the team has only two pieces. So testers use a **test bench**.

### Three steps to the real thing
| Step | What is real? | Good for |
|---|---|---|
| **Simulator** | Nothing, all is software | Logic, errors, each pull request |
| **Hardware in the loop (HIL)** | The control board. Its sensors are simulated | Timing, broken sensors, dangerous cases |
| **Real device** | Everything | Radio, heat, battery, feel |

### Why simulate a sensor?
You cannot make a real fire each night. On the bench you send "300 degrees" to the board and check that it switches off in time.

### Automate the physical part
- A **relay** switches the power on and off, controlled by a script.
- A **camera** reads a display or a lamp.
- A small **robot finger** presses a button ten thousand times.

Write the device number, the board version and the firmware version into each result. Without them nobody can repeat your test.
@@ lesson device-methods | Heat, water, drops: physical tests | should | 15
Physical tests answer one question: **does it survive real life?**

| Test | Real life | What you do |
|---|---|---|
| Drop | It falls from the table | Same height, each side and corner, then a full function test |
| Temperature | A car in summer, a balcony in winter | Cold, hot, and quick changes |
| Vibration | Transport in a truck | Shake it for hours, then look for loose parts |
| Water and dust | Rain, kitchen, beach | Test for the promised IP class |
| Endurance | Three years of use | Thousands of button presses |
| Battery | One long day | Measure real hours, also when it is old |

### The IP code
**IP67** has two digits. The first is for **solid things** (0 to 6): 6 means no dust gets in. The second is for **water** (0 to 9): 7 means one metre deep for 30 minutes. An **X** means "not tested".

Some tests destroy the device. So plan the order: first function, then environment, and destructive tests last. Take photos before and after.
@@ lesson device-robot | Robots: safety comes first | should | 20
A robot has **sensors** (they see), a **controller** (it decides) and **actuators** (they move). A test must check this chain, and also what happens when one link breaks.

### The order of testing
1. **Simulation:** the robot moves only on the screen.
2. **Slow and empty:** real robot, low speed, nobody near it.
3. **Full speed behind a fence.**
4. **Near people,** only when all safety tests passed.

### What you test
- **Emergency stop:** from each position, at each speed, with load. It must also work when the software hangs.
- **Person in the way:** does it slow down and stop in time?
- **Lost sensor:** cover a camera, pull a cable. The robot must go into a **safe state**.
- **Restart:** after a stop it must never start again by itself.
- **Accuracy:** 1000 times to the same point. How far away is it?

A **cobot** works next to people without a fence. Its force and speed are limited. Safety for industrial robots is described in the standard **ISO 10218**.

**Important:** never test a real robot alone and without training. The safety person of the company decides, not the tester.
@@ quiz
? Where does firmware run?
- In the app store
+ Inside the device
- In the browser
> Firmware is the program in the device itself.
? A message can arrive twice (QoS 1). What do you check?
+ That the action happens only once
- That the colour is right
- Nothing, the network does it
> "At least once" means that duplicates are normal.
? The router is off. What should a smart heater do?
- Stop all functions
+ Still keep the room at a safe temperature
- Heat with full power
> The main work and the safety must not depend on the internet.
? The power fails in the middle of an update. What do you expect?
- The device is broken, that is normal
+ It starts with the old version
- It deletes all settings
> A safe update keeps the old version until the new one works.
? Which version is newer?
- 1.9
+ 1.10
> Compare number by number: 10 is more than 9.
? What does the 7 in IP67 describe?
+ Protection against water
- Protection against dust
- The battery class
> First digit: solid things. Second digit: water.
? What is real in a hardware-in-the-loop test?
+ The control board
- The customer
- All sensors
> The board is real, its sensors are simulated.
? The emergency stop was pressed and then released. What may the robot do?
- Go on at once
+ Wait until a person starts it again
- Go to full speed to save time
> Releasing the button must never start the movement.
@@ questions
Q[junior]: What is different when you test hardware and not only software?
A: The **physical world** is part of the test: **temperature**, water, drops, **battery** and network. A bug is hard to repair after the sale, and it can touch **safety**. So I test **firmware**, device, cloud and app together.
Q[junior]: What is firmware, and how do you test an update?
A: **Firmware** is the program inside the device. I test **power loss** during the update, a wrong **checksum**, low **battery**, old versions, and that the device goes **back** to the old version when the new one does not start.
Q[mid]: What is MQTT?
A: A light protocol for IoT. Devices **publish** messages to a **topic**, and a **broker** sends them to everybody who **subscribed**. The **QoS** level says if a message can get lost or arrive **twice**.
Q[mid,scenario]: A smart lock does not open with the app. How do you find the cause?
A: I go along the chain: **app**, **cloud**, **network**, **device**. Does it open with the **keypad**? Is the lock **online**? Did the command reach the **broker** and the lock? I check the **logs** with the time, the **battery** and the firmware version.
Q[mid]: What is hardware in the loop?
A: The **real control board** runs, but its **sensors** are **simulated** by a computer. So I can test **dangerous** and rare cases, such as 300 degrees, safely and **automatically**.
Q[mid]: What does IP67 mean?
A: The first digit is for **solid things**: 6 means **dust-tight**. The second is for **water**: 7 means **one metre** for **30 minutes**.
Q[senior,scenario]: How do you test the emergency stop of a robot?
A: First in **simulation**, then at **low speed** without people. I press it in each **position**, at each speed and with **load**, and measure the **stopping** distance. It must work when the **software** hangs, and the robot must never **restart** by itself.
Q[senior]: You have 500 test cases and only two devices. What do you do?
A: I move **logic** tests to a **simulator**, timing and broken sensors to a **bench**, and keep the **real devices** for radio, battery and feel. I order by **risk**, automate the **power switch**, and do **destructive** tests last.
@@ notes
- Device = hardware + firmware + cloud + app.
- IoT: pairing, offline, back online, delay, security. MQTT: publish, topic, broker, subscribe. QoS 0, 1, 2.
- Update: battery, checksum, signature, power loss, back to the old version. `1.10` is newer than `1.9`.
- Simulator, then hardware in the loop, then the real device.
- IP67: 6 = dust, 7 = water (1 m, 30 min).
- Robot: simulation, slow, fenced, near people. Emergency stop always, restart never by itself.
