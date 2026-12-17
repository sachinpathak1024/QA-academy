@@ easy device-basics
You test a thing with parts, a program, a cloud and an app.
- **Hardware**: motor, battery, sensor.
- **Firmware**: the program inside.
- **Cloud and app**: send and show.
- **Environment**: heat, water, weak Wi-Fi.
- **Safety**: a bug can hurt a person.
Example: The app shows "locked", but the door is open.
? What do you trust most when you test a smart lock?
- The text in the app
+ The door itself
- The colour of the icon
> The app can be wrong. Check what the device really does.
@@ easy device-iot
IoT means things with a network, so test them with a bad network.
- **Pairing**: wrong password, second phone.
- **Offline**: the main work goes on.
- **Back online**: values arrive once, with the right time.
- **MQTT**: publish, topic, broker, subscribe.
- **QoS 1**: a message can come twice.
Example: The router is off. The heater must still keep the room safe.
? "Open the door" arrives twice. What is right?
+ The door opens once
- The door opens twice
- The lock deletes the user
> With QoS 1 duplicates are normal, so the device must handle them.
@@ easy device-update
A safe update can always go back to the old version.
- **Battery**: enough before it starts.
- **Checksum**: the file is complete.
- **Signature**: the file is from the maker.
- **Power loss**: cut it in the middle.
- **Rollback**: the old version starts again.
Example: The power fails at 60%. The lock starts with the old version.
? Which update file must be refused?
- A newer version with a good signature
+ A file with one wrong byte
- A small file
> The checksum does not match, so the file is damaged.
@@ easy device-bench
Test the logic on a computer, and only the rest on the real device.
- **Simulator**: all is software.
- **HIL**: real board, simulated sensors.
- **Real device**: radio, heat, battery.
- **Relay**: a script switches the power.
Example: Send "300 degrees" to the board. No real fire is needed.
? What can a simulator not show?
- A wrong calculation
- A missing error message
+ A battery that gets too hot
> Heat is physical. For that you need the real device.
@@ easy device-methods
Physical tests ask if the device survives real life.
- **Drop**: each side and corner.
- **Temperature**: cold, hot, quick change.
- **Water and dust**: the promised IP class.
- **Endurance**: thousands of presses.
- **Order**: destructive tests last.
Example: After the drop test you do the full function test again.
? What does IP67 promise about water?
+ One metre deep for 30 minutes
- Any depth for ever
- Only a few drops
> The 7 stands for one metre and 30 minutes.
@@ easy device-robot
With robots, safety comes before everything else.
- **Simulation**: always first.
- **Slow and empty**: then the real robot.
- **Emergency stop**: from each position.
- **Lost sensor**: it goes into a safe state.
- **Restart**: never by itself.
Example: You cover the camera. The robot must stop and not guess.
? Where do you test a new robot movement first?
- Next to a colleague
+ In the simulation
- At full speed
> On the screen nobody can get hurt.
@@ easy device-1
With hardware, the real world is part of each test.
- **Environment**: heat, water, drops.
- **Power**: battery and power loss.
- **Repair**: hard after the sale.
- **Safety**: a bug can hurt.
Example: A website is fixed in minutes. A lock hangs on a door.
@@ easy device-2
Firmware is the program in the device, and its update must be safe.
- **Power loss**: in the middle of the update.
- **Checksum**: refuse a broken file.
- **Battery**: just below the limit.
- **Rollback**: back to the old version.
Example: Pull the plug at 60%. It must still start.
@@ easy device-3
MQTT is a light post office for devices.
- **Publish**: send a message.
- **Topic**: the address.
- **Broker**: passes it on.
- **Subscribe**: get the messages.
- **QoS**: lost, twice, or exactly once.
Example: A fridge sends its temperature, and the app gets it.
@@ easy device-4
Follow the command from the app to the lock.
- **Keypad**: if it works, the motor is fine.
- **Online**: is the lock connected?
- **Logs**: compare the times.
- **Battery**: too low to turn?
Example: The cloud log has the command, the lock log does not: network.
@@ easy device-5
The board is real, but its sensors are simulated.
- **Safe**: no real fire is needed.
- **Repeatable**: the same each night.
- **Rare cases**: a sensor that breaks.
Example: Send 300 degrees, and check that the heater goes off.
@@ easy device-6
IP67: no dust gets in, and it survives one metre of water.
- **6**: dust-tight.
- **7**: one metre, 30 minutes.
- **X**: not tested.
- **Careful**: a strong water jet is another class.
Example: A watch with IP67 survives a fall into a sink.
@@ easy device-7
Test it from each position, first slowly and without people.
- **Simulation**: first on the screen.
- **Slow**: nobody near the robot.
- **Full speed and load**: behind the fence.
- **Measure**: time and distance until it stands.
- **No restart**: not by itself.
Example: The software hangs, and the button must still stop the arm.
@@ easy device-8
Put each test on the cheapest place that can find the bug.
- **Simulator**: logic.
- **Bench**: timing and broken sensors.
- **Real device**: radio, battery, feel.
- **Risk**: dangerous cases first.
- **Destructive**: last.
Example: 400 tests in the simulator, 80 on the bench, 20 on the device.
