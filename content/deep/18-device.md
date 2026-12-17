{"module":"device"}
@@ deep device-basics
### One example: a smart door lock
| Layer | A bug there | How you see it |
|---|---|---|
| Hardware | The motor is too weak for a tight door | It hums, but does not turn |
| Firmware | It counts wrong codes, but never resets | Locked out after a week |
| Cloud | It sends the command late | The door opens two minutes later |
| App | It shows "locked" without asking | The app says locked, the door is open |

The last one is the most dangerous. So compare always **three things**: what the app says, what the log says, and what the device really does.

### A bug report for a device needs more
Add to the normal report: serial number, board version, firmware version, app version, battery level, temperature, distance to the router, and a short video with sound.
@@ yaad device-basics
- Device ke 4 hisse: **Hardware, Firmware, Cloud, App**. Bug kahin bhi ho sakta hai.
- **App pe bharosa mat karo** = app "locked" bole, phir bhi darwaza haath se check karo.
- Website turant fix hoti hai, device customer ke ghar mein hai. Isliye **release se pehle** zyada test.
- Bug report mein **serial number + firmware version + battery** zaroor likho.
@@ deep device-iot
### Test the bad network on purpose
| Situation | What must be true |
|---|---|
| Router off for one hour | The device works alone and saves its values |
| Router comes back | Values are sent once, in the right order |
| Very weak signal | No endless restart, the battery survives |
| New Wi-Fi password | The user can connect again without losing settings |
| Cloud is down | Local buttons still work |

### Time is a classic problem
A device without internet often has a wrong clock. Check the time of the saved values after it comes back, also in another time zone.

### The last message
With MQTT a device can leave a **last will**: a message that the broker sends when the device disappears. The app uses it to show "offline". Pull the plug and check how long that takes.
@@ yaad device-iot
- **MQTT** = post office. **Publish** = chitthi bhejna, **Topic** = pata, **Broker** = postman, **Subscribe** = chitthi lena.
- **QoS 0** = kho sakti hai, **QoS 1** = do baar aa sakti hai, **QoS 2** = sirf ek baar.
- Router band karo: device ka **main kaam chalna chahiye**.
- Purani value bina warning ke dikhana bhi **bug** hai.
@@ deep device-update
### Where can the power fail?
Cut the power at each of these points, and write down what the device does next:

1. During the download
2. After the download, before the check
3. While it writes the new version
4. At the first start of the new version

After each one the device must start, with the old or with the new version. Nothing between is allowed.

### Do not update everybody at once
Send the update first to the own team, then to 1% of the customers, then to more. Watch how many devices come back online after it. If that number falls, stop.
@@ yaad device-update
- **OTA** = network se firmware update. Galat hua toh device **brick** (patthar).
- Check karo: **Battery, Checksum, Signature, Rollback**.
- Update ke beech **bijli kaato**. Device ko phir bhi start hona chahiye.
- **1.10 > 1.9**. Text ki tarah compare kiya toh ulta answer aayega.
@@ deep device-bench
### A small bench for your desk
You can practise with a cheap board such as an ESP32 or a Raspberry Pi, a lamp and a temperature sensor. Write a script that sends values, and check if the lamp reacts. This is a good project for your CV.

### What a simulator does not show
Heat, weak radio, a loose cable, a slow motor, an old battery. If all tests pass in the simulator, you know that the **logic** is right, not that the **product** is right.
@@ yaad device-bench
- **Simulator** = sab nakli. **HIL** = board asli, sensor nakli. **Real device** = sab asli.
- Asli aag roz nahi laga sakte, isliye sensor ko **"300 degree"** bhejo.
- Simulator pass = **logic sahi**. Product sahi hai ya nahi, real device batayega.
- Har result ke saath **device number + version** likho.
@@ deep device-methods
### A drop test, step by step
1. Full function test. Write down the result.
2. Photos of all sides.
3. Choose the height from real life, for example a table or a shirt pocket.
4. Drop it on each side, each edge and each corner. Use a new device if one is already damaged.
5. Photos again, then the same function test.
6. Open it, or shake it: is something loose inside?

### Water classes are not a ladder
IPX7 (under water) does not mean that the device also survives a strong water jet, which is IPX5 or IPX6. If both are promised, both must be tested.
@@ yaad device-methods
- **IP67**: pehla digit **dhool** (6 = bilkul nahi), doosra **paani** (7 = 1 metre, 30 minute).
- Order: pehle **function**, phir **environment**, aur todne wale test **sabse last**.
- Drop ke baad sirf scratch mat dekho, **poora function test** dobara karo.
- **X** = us cheez ka test hua hi nahi.
@@ deep device-robot
### Three ways to stop
| Stop | What happens | Test |
|---|---|---|
| Power off at once | The arm stops hard and may fall a little | Does it hold its load? |
| Brake, then power off | It slows down in a controlled way | How long is the way until it stands? |
| Stop, power stays on | It holds its position | Does it stay still for an hour? |

### Think in "what if"
Take each part and ask: what if it is missing, wrong, slow or frozen? A frozen camera picture is more dangerous than no picture, because the robot believes that the way is free.

### Robots that learn
When a robot decides with AI, you cannot list all cases. Use many situations in the simulator, measure how often it is right, and keep a **simple safety system** next to it that does not use AI.
@@ yaad device-robot
- Robot = **Sensor** (dekhna) → **Controller** (sochna) → **Actuator** (hilna).
- Order: **Simulation → slow → fence ke andar → logon ke paas**.
- **Emergency stop** software hang hone par bhi chalna chahiye.
- Stop ke baad robot **khud se start nahi** hona chahiye.
- **Cobot** = insaan ke saath kaam karne wala robot.
@@ why device-1
Start with the four layers: hardware, firmware, cloud, app. Then say what makes it harder: the environment, the battery, and repairs after the sale. End with safety. An example makes the answer strong: the app shows "locked", but the door is open.
Yaad: App jo bole, device par haath laga ke check karo.
@@ why device-2
The interviewer wants to hear the bad cases: power loss, broken file, low battery, very old version. Say clearly what you expect after each one: the device starts, with the old or with the new version.
Yaad: Update ke beech bijli gayi, phir bhi device start hona chahiye.
@@ why device-3
Use the picture of a post office: the topic is the address, the broker is the post office. Then name the three QoS levels and one test idea: with QoS 1 a message can come twice, so "open the door" must not be done twice.
Yaad: Topic = pata, broker = post office.
@@ why device-4
Do not guess. Cut the chain in the middle: if the keypad opens the lock, motor and battery are fine, and you can look at network, cloud and app. Compare the time of the command in each log. The first log without it shows the place of the bug.
Yaad: Chain ko beech se kaato: keypad chala toh motor theek hai.
@@ why device-5
Say what is real and what is not: the board is real, the sensors are simulated. Then the reason: dangerous, rare and expensive cases can be repeated each night.
Yaad: HIL = asli dimaag, nakli aankhein.
@@ why device-6
Name both digits and one limit: IPX7 says nothing about a strong water jet. This small detail shows that you really worked with it.
Yaad: 6 = dhool, 7 = paani.
@@ why device-7
Safety first: say that you never do it alone, and that the safety person releases the test. Then the order from simulation to full speed. Then numbers: stopping time and distance, compared with the limit in the specification.
Yaad: Pehle simulation, phir slow, phir full speed.
@@ why device-8
This is a question about priorities. Show the three levels (simulator, bench, device), then the order by risk. Mention that destructive tests come last, because afterwards the device is gone.
Yaad: Device kam hain toh logic simulator mein, risk wale test real device par.
