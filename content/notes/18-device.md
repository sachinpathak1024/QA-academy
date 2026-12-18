@@ note device
# 🧱 Testing hardware
- **Layers**: hardware (motor, battery, sensor) → firmware (program inside) → cloud → app.
- A bug can live in each layer and between them.
- **Different from a website**: you cannot update every device quickly, it works offline, it can hurt people, and it lives for years.
- **Firmware**: the program inside a device.
fig: device-basics 0
fig: device-basics 1
yaad: Device mein char jagah bug ho sakta hai: hardware, firmware, cloud, app.
# 📡 IoT and MQTT
- **IoT**: devices that talk through the network.
- **MQTT**: a light message system like a post office. **Broker** passes messages, devices **publish** and **subscribe** to **topics**.
- **QoS 0**: at most once. **QoS 1**: at least once (doubles possible). **QoS 2**: exactly once.
- **Pairing**: the first connection between app and device.
- **Offline**: the main function must work without the network.
fig: device-iot 0
fig: device-iot 1
yaad: MQTT = daakghar. QoS 1 mein message do baar aa sakta hai.
# 🔄 Updates and test benches
- **OTA update**: update through the network. Check: **checksum** (complete?), **signature** (from the maker?), **rollback** if it fails.
- **Power loss** during the update must not break the device.
- **Simulator**: all in software. **HIL (hardware in the loop)**: the real board with simulated sensors. **Real device**: radio, heat, battery.
fig: device-update 0
fig: device-bench 0
yaad: Update ke beech bijli gayi to bhi device zinda rehna chahiye.
# 🌧️ Physical tests and robots
- **IP code**: first digit dust (0–6), second digit water (0–9). **IP67**: dust-tight, short time under water.
- **Drop test**, **heat and cold**, **endurance** (thousands of cycles), **EMC** (radio disturbance).
- **Robots**: see → think → move. Break each link and check the safe state.
- **Emergency stop**: works from each position, always wins.
- **Cobot**: a robot that works next to people, with limits for speed and force.
fig: device-methods 0
fig: device-robot 0
yaad: IP67: 6 = dhool bilkul nahi, 7 = thodi der paani mein.
