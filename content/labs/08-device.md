@@ lab device-lock | device | Smart lock: which test finds the bug? | exercise | must | 15
@@ brief
A smart door lock has these rules:

- A code has **4 to 8 digits**.
- After **5 wrong codes** the lock waits for **10 minutes**.
- Below **10%** battery it gives a warning, but it must still open.
- Without internet the keypad must still work.

Answer like a tester.
@@ ask
? What is the shortest code that must be accepted? (number of digits)
= 4
> The lower limit is part of the rule.
? Somebody types a wrong code 5 times and then the right code at once. What must happen?
- The door opens
+ The lock still waits
- The lock deletes all codes
> After 5 wrong codes it waits for 10 minutes, also for the right code.
? The router is off. Which way must still open the door?
+ The keypad
- The app from another city
- No way
> The rule says that the keypad works without internet.
? The battery is at 9%. What do you expect?
+ A warning, and the door opens
- No warning, and the door opens
- A warning, and the door stays locked
> Nobody should stand outside because of a weak battery.
? The app shows "locked". What is your proof?
- The text in the app
+ Pull the door, and look at the log of the lock
- A new login
> The app can show an old state.
@@ hint
Read each rule again and look for the numbers.
@@ hint
Two rules say what must **still** work. These words are important.
@@ hint
The shortest code has 4 digits. The waiting time counts for everybody, also for the right code.
@@ solution
The numbers 4, 8, 5 and 10 are boundaries, so test on both sides of each one. The most important tests for a lock are the bad situations: no internet, weak battery, many wrong codes.

**Common mistake:** testing only the app, and never the door.
@@ lab device-log | device | Find the broken fridge sensor | terminal | must | 20
@@ brief
Three fridges with medicine send their temperature each ten minutes. The file `fridge.csv` has the columns `time,device,temp`. A fridge must stay between **2 and 8** degrees.

Write three lines into `answer.txt`:

1. How many readings are **outside** 2 to 8?
2. Which device has the most of them?
3. Which device **stopped** sending before 10:50?
@@ file fridge.csv
time,device,temp
10:00,fridge-a,4.1
10:00,fridge-b,7.8
10:00,fridge-c,5.0
10:10,fridge-a,4.3
10:10,fridge-b,8.0
10:10,fridge-c,5.1
10:20,fridge-a,4.2
10:20,fridge-b,8.4
10:20,fridge-c,5.2
10:30,fridge-a,1.9
10:30,fridge-b,9.7
10:30,fridge-c,5.2
10:40,fridge-a,4.0
10:40,fridge-b,11.2
10:50,fridge-a,4.1
10:50,fridge-b,12.5
@@ hint
`awk -F,` cuts each line at the comma. `$3` is the temperature. Skip the first line with `NR>1`.
@@ hint
`awk -F, 'NR>1 && ($3<2 || $3>8)' fridge.csv` shows the bad readings. Exactly 8.0 is still okay.
@@ hint
For question 3 look at the last time of each device: `grep 10:50 fridge.csv`. Who is missing?
@@ solution
Five readings are outside: one is too cold, four are too warm. `fridge-b` gets warmer and warmer, so it is probably broken. `fridge-c` is silent since 10:30.

**Common mistake:** looking only for high values. A sensor that sends nothing is just as dangerous, because nobody gets an alarm.
@@ solve
awk -F, 'NR>1 && ($3<2 || $3>8)' fridge.csv | wc -l > answer.txt
awk -F, 'NR>1 && ($3<2 || $3>8) {print $2}' fridge.csv | sort | uniq -c | sort -rn | head -1 | awk '{print $2}' >> answer.txt
echo fridge-c >> answer.txt
cat answer.txt
@@ check
[ -f answer.txt ] || { echo "There is no answer.txt yet."; exit 1; }
l() { sed -n "$1p" answer.txt | tr -d '[:space:]'; }
[ "$(l 1)" = 5 ] || { echo "Line 1 is not right. 8.0 is inside the limit, 1.9 is outside."; exit 1; }
[ "$(l 2)" = fridge-b ] || { echo "Line 2 is not right. Write only the name of the device."; exit 1; }
[ "$(l 3)" = fridge-c ] || { echo "Line 3 is not right. Which device has no line at 10:40 and 10:50?"; exit 1; }
[ "$(grep -c . answer.txt)" = 3 ] || { echo "answer.txt must have exactly three lines."; exit 1; }
@@ lab device-thermostat | device | Test the brain of a heater | code | must | 25
@@ opts
{"run":"pytest -q","noRunCheck":true,"entry":"test_heater.py"}
@@ brief
`heater.py` decides if a heater is on. The rules:

- The sensor gives no value (`None`): **off**, for safety.
- **1 degree or more below** the target: on.
- **1 degree or more above** the target: off.
- Between these two: it **stays** as it was. Otherwise it would switch on and off all the time.

Write tests in `test_heater.py`. We will put **five broken versions** behind your tests.
@@ file heater.py
def heater(temp, target, is_on):
    """Returns True if the heater must be on."""
    if temp is None:
        return False
    if temp <= target - 1:
        return True
    if temp >= target + 1:
        return False
    return is_on
@@ file test_heater.py
from heater import heater

def test_cold_room():
    assert heater(15, 20, False) is True

# Write more tests here
@@ hint
Which values sit exactly on a limit when the target is 20? Test 19 and 21.
@@ hint
In the middle (20) you need two tests: the heater was on, and the heater was off.
@@ hint
The safety test: `assert heater(None, 20, True) is False`.
@@ solution
Six short tests are enough: a cold room, 19, 21, the middle twice, and the missing sensor.

The zone in the middle is called **hysteresis**. Testers often forget it, because the result depends on what happened before.

**Common mistake:** no test for a broken sensor. That is the dangerous one: the heater stays on for ever.
@@ solved test_heater.py
from heater import heater

def test_cold_room():
    assert heater(15, 20, False) is True

def test_exactly_one_below_is_on():
    assert heater(19, 20, False) is True

def test_exactly_one_above_is_off():
    assert heater(21, 20, True) is False

def test_middle_stays_on():
    assert heater(20, 20, True) is True

def test_middle_stays_off():
    assert heater(20, 20, False) is False

def test_broken_sensor_is_off():
    assert heater(None, 20, True) is False
@@ check
d=$(mktemp -d); cp test_heater.py $d/; cd $d
t() { printf "def heater(t, g, on):\n    if t is None: return $1\n    if t $2 g - 1: return True\n    if t $3 g + 1: return False\n    return $4\n" > heater.py; pytest -q test_heater.py > out.txt 2>&1; }
t False '<=' '>=' on || { tail -15 out.txt; echo "Your tests fail with the correct heater."; exit 1; }
t on '<=' '>=' on && { echo "A broken version survived: no sensor, and the heater stays on. This one is dangerous."; exit 1; }
t False '<' '>=' on && { echo "A broken version survived: exactly 1 degree below does not switch it on."; exit 1; }
t False '<=' '>' on && { echo "A broken version survived: exactly 1 degree above does not switch it off."; exit 1; }
t False '<=' '>=' False && { echo "A broken version survived: in the middle it always goes off."; exit 1; }
t False '<=' '>=' True && { echo "A broken version survived: in the middle it always goes on."; exit 1; }
rm -rf $d
@@ lab device-update-code | device | May this update be installed? | code | should | 25
@@ opts
{"run":"pytest -q","noRunCheck":true,"entry":"test_update.py"}
@@ brief
`update.py` decides if a device may install new firmware. All three must be true:

- The battery is **30% or more**.
- The checksum is right.
- The new version is **newer** than the current one. `1.10` is newer than `1.9`.

Write tests in `test_update.py`. They must catch **four broken versions**.
@@ file update.py
def number(version):
    """'1.10' becomes [1, 10], so that it can be compared."""
    return [int(x) for x in version.split(".")]

def may_update(battery, checksum_ok, new, current):
    return battery >= 30 and checksum_ok and number(new) > number(current)
@@ file test_update.py
from update import may_update

def test_normal_update():
    assert may_update(80, True, "1.3", "1.2")

# Write more tests here
@@ hint
Change one thing in each test, and keep the rest good. Then you know what was refused.
@@ hint
Battery: 29 and 30. Version: the same version, and an older one.
@@ hint
The trap: `assert may_update(80, True, "1.10", "1.9")`.
@@ solution
Change only **one** condition in each test. If the battery is low and the checksum is wrong too, you do not know which rule worked.

**Common mistake:** testing only versions with one digit. As text, "1.10" comes before "1.9", and the device never gets the update.
@@ solved test_update.py
from update import may_update

def test_normal_update():
    assert may_update(80, True, "1.3", "1.2")

def test_battery_on_the_limit():
    assert may_update(30, True, "1.3", "1.2")

def test_battery_below_the_limit():
    assert not may_update(29, True, "1.3", "1.2")

def test_broken_file():
    assert not may_update(80, False, "1.3", "1.2")

def test_same_version():
    assert not may_update(80, True, "1.2", "1.2")

def test_ten_is_more_than_nine():
    assert may_update(80, True, "1.10", "1.9")
@@ check
d=$(mktemp -d); cp test_update.py $d/; cd $d
t() { printf "def number(v):\n    return [int(x) for x in v.split('.')]\ndef may_update(b, ok, new, cur):\n    return $1\n" > update.py; pytest -q test_update.py > out.txt 2>&1; }
t "b >= 30 and ok and number(new) > number(cur)" || { tail -15 out.txt; echo "Your tests fail with the correct function."; exit 1; }
t "b > 30 and ok and number(new) > number(cur)" && { echo "A broken version survived: a battery of exactly 30 is refused."; exit 1; }
t "b >= 30 and number(new) > number(cur)" && { echo "A broken version survived: it installs a damaged file."; exit 1; }
t "b >= 30 and ok and number(new) >= number(cur)" && { echo "A broken version survived: it installs the same version again."; exit 1; }
t "b >= 30 and ok and new > cur" && { echo "A broken version survived: it compares versions as text, so 1.10 is older than 1.9."; exit 1; }
rm -rf $d
@@ lab device-robot-plan | device | Robot arm: is it safe to go on? | exercise | should | 15
@@ brief
A robot arm packs boxes. Yesterday you measured the emergency stop. The rule: it must stand still within **500 ms**.

| Speed | Load | Stop time |
|---|---|---|
| 25% | empty | 120 ms |
| 25% | 10 kg | 180 ms |
| 100% | empty | 390 ms |
| 100% | 10 kg | 640 ms |

Also seen: after releasing the stop button, the arm moved on **by itself**.
@@ ask
? How many of the four measurements break the rule?
= 1
> Only 640 ms is above 500 ms.
? Which situation is the most dangerous for the emergency stop?
- Slow and empty
+ Fast and with a heavy load
- It is always the same
> More speed and more weight need a longer way to stop.
? The arm moved on by itself after the button was released. What is this?
- Good, it saves time
- A small cosmetic bug
+ A serious safety bug
> After an emergency stop a person must start it again.
? The manager asks for a test next to people today. What do you say?
+ No. First both safety bugs must be fixed and tested again
- Yes, but quickly
- Yes, with an empty arm
> Testing near people is the last step, after all safety tests passed.
? Where do you repeat the test after the fix?
- Directly near people
+ First in the simulation, then behind the fence
- Nowhere, the developer tested it
> After a change the order starts again from the beginning.
@@ hint
Compare each stop time with 500.
@@ hint
Two things are wrong: one number, and one behaviour.
@@ hint
With open safety bugs nobody stands next to the robot.
@@ solution
There are two findings: 640 ms at full speed with load, and the restart by itself. Each one alone is enough to stop the tests near people. Report both as blockers, with the video and the measurements.
