@@ art device-basics | 🦾
@@ fig device-basics | stack | One smart lock, four places for a bug | device-1
App | shows "locked"
Cloud | passes the command on
Firmware | the program inside
Hardware | motor, battery, sensor
@@ fig device-basics | versus | Website and device
🌐 Website | Fixed in minutes; Everybody has the new version; A bug is annoying
🔒 Device | Already sold; Old versions everywhere; A bug can hurt
@@ art device-iot | 📡
@@ fig device-iot | flow | MQTT works like a post office | device-3
🌡️ Sensor | publishes 7.5 degrees
📮 Topic | fridge/temp is the address
📬 Broker | passes it on
📱 App | subscribed, so it gets it
@@ fig device-iot | versus | Three levels of care
🍃 QoS 0 | At most once; Can get lost
🔁 QoS 1 | At least once; Can come twice
💎 QoS 2 | Exactly once; Slow
@@ art device-update | 🔄
@@ fig device-update | flow | An update that can't break the device | device-2
🔋 Battery | enough power?
🔏 Check | right file, right maker?
📦 Install | next to the old version
🚀 Restart | does it start?
< No? Back to the old version
@@ art device-bench | 🧰
@@ fig device-bench | pyramid | Most tests run without the real device | device-5 device-8
Real device | radio, heat, battery
Bench | real board, simulated sensors
Simulator | logic, each pull request
@@ art device-methods | 🌧️
@@ fig device-methods | parts | Read the IP code | device-6
IP | protection class
6 | solid things: no dust gets in
7 | water: 1 metre, 30 minutes
@@ fig device-methods | flow | The right order
✅ Function | does it work at all?
🌡️ Environment | heat, cold, water
🔁 Endurance | thousands of times
💥 Destroy | drop it last
@@ art device-robot | 🤖
@@ fig device-robot | flow | See, think, move: break each link | device-4
👀 Sensor | cover the camera
🧠 Controller | let the software hang
🦾 Actuator | give it a heavy load
🛑 Safe state | it must always end here
@@ fig device-robot | time | From the screen to people | device-7
1 | 💻 Simulation | no real robot
2 | 🐢 Slow | nobody near it
3 | 🚧 Full speed | behind a fence
4 | 🤝 Near people | all safety tests passed
