# Install on Windows, step by step

This guide is for people who have never used Docker or Linux. Plan about one hour. Most of it is waiting for downloads.

> The steps follow the official guides of Microsoft and Docker. They have **not yet been tested on a real Windows laptop by the authors**. If something looks different for you, please open an issue.

## What you need

| | |
|---|---|
| Windows | **Windows 11** version 23H2 or newer, or **Windows 10** version 22H2. Press **Windows key + R**, type `winver` and press Enter to see yours. Older? Run Windows Update first. |
| Memory | 8 GB or more |
| Free disk | 20 GB, or 35 GB with an AI model |
| Internet | Only for the first start. It downloads several GB, so do not use mobile data. |

**What is Docker?** A program that runs other programs in closed boxes, called containers. You do not have to install Java, Python, browsers and databases one by one, and your Windows stays clean.

## Choose your way

| | Way A: Docker Desktop | Way B: Ubuntu inside Windows |
|---|---|---|
| Good for | Most people, 16 GB or more | Laptops with 8 GB, because it uses less memory |
| You work in | Windows windows and PowerShell | A Linux terminal, which is also good practice |
| Costs | Free for learning and personal use. Companies with more than 250 people or more than 10 million dollars of yearly revenue need a paid licence. | Free for everybody |

Use only **one** way. Steps 1 and 2 are the same for both.

## Step 1: Check virtualization

1. Press **Ctrl + Shift + Esc**. The Task Manager opens.
2. Click **Performance**, then **CPU**.
3. Look for **Virtualization: Enabled**.

If it says *Disabled*, switch it on in the BIOS:

1. Save your work. Restart the laptop and press the BIOS key again and again. It is often F2, F10, Del or Esc. Search the web for "enter BIOS" and your laptop model.
2. Look for **Intel Virtualization Technology**, **VT-x**, **SVM** or **AMD-V**, and set it to **Enabled**.
3. Choose **Save and exit**. Do not change anything else.

## Step 2: Install WSL

WSL is a part of Windows that runs Linux. Docker needs it.

1. Click Start and type `PowerShell`.
2. Right-click **Windows PowerShell** and choose **Run as administrator**. Press **Yes**.
3. Type this and press Enter:
   ```
   wsl --install
   ```
   It installs WSL and Ubuntu. If it stays at 0.0%, stop it with Ctrl + C and use `wsl --install --web-download -d Ubuntu`.
4. **Restart the laptop.**
5. A black window opens and asks for a new user. If not, click Start and type `Ubuntu`.
   - **Username:** a short name in small letters, for example `asha`.
   - **Password:** you will **not see anything while you type**. This is normal. Press Enter and type it again. Write it down.
6. Open PowerShell as administrator again and type `wsl --update`. Then `wsl --version` must show **2.1.5 or higher**.

Now go to **Way A** or **Way B**.

---

## Way A: Docker Desktop

### A1. Install Docker Desktop

1. Open <https://docs.docker.com/desktop/setup/install/windows-install/> and download **Docker Desktop for Windows**. Almost all laptops need the version **x86_64**.
2. Open the file `Docker Desktop Installer.exe`.
3. If it asks, keep **Use WSL 2 instead of Hyper-V** selected. Finish the installation, and restart if it asks for it.
4. Start **Docker Desktop** from the Start menu and accept the agreement. You can skip the login and the questions.
5. Wait until it says **Engine running** at the bottom left.

Docker Compose is already included. Check both in PowerShell (normal, not administrator):

```powershell
docker --version
docker compose version
docker run --rm hello-world
```

The last line must print **Hello from Docker!**

### A2. Get the app

**With Git** (better, because updates are easy): install it from <https://git-scm.com/download/win> and click **Next** until it is finished. Open a **new** PowerShell window:

```powershell
cd ~
git clone https://github.com/sachinpathak1024/qa-academy.git qa-academy
cd qa-academy
```

**Without Git:** on the page of the project click **Code**, then **Download ZIP**. Right-click the file and choose **Extract All**. Open the folder that contains `compose.yaml`. Click into the address line of the window, type `powershell` and press Enter.

### A3. Start everything with one command

Type **one** of these lines. Choose by the memory of your laptop: **Settings → System → About → Installed RAM**.

| Your laptop | Command | AI model |
|---|---|---|
| **any, without AI** | `docker compose up -d` | none |
| **8 GB** | `docker compose -f ai-8gb.yaml up -d` | Gemma 3, 1B: quick, simple answers |
| **12 GB** | `docker compose -f ai-12gb.yaml up -d` | Llama 3.2, 3B: better with code |
| **16 GB** | `docker compose -f ai-16gb.yaml up -d` | Qwen 3.5, 4B: good answers, also in Hinglish |
| **24 or 32 GB** | `docker compose -f ai-32gb.yaml up -d` | Gemma 4, E4B: the biggest one |

Not sure? Take the first line. You can change it at any time, and your progress stays.

The first start takes 10 to 40 minutes. When you see your prompt again, open **http://localhost:4000** and create your account. An AI model continues to download in the background, and you can already learn.

### Every day with Docker Desktop

1. Start **Docker Desktop** and wait for **Engine running**.
2. Open http://localhost:4000. The app starts together with Docker, unless you stopped it.
3. To stop it: `docker compose stop` in the folder `qa-academy`. To start it again, use the same line as the first time.

All other commands: [Docker guide](docker.md).

---

## Way B: Ubuntu inside Windows, without Docker Desktop

Click Start, type `Ubuntu`, press Enter. To paste into this window, use **Ctrl + Shift + V** or the right mouse button.

### B1. Check that Ubuntu starts services

```bash
ps -p 1 -o comm=
```

If you see `systemd`, go to B2. If you see `init`, run this line:

```bash
printf '[boot]\nsystemd=true\n' | sudo tee -a /etc/wsl.conf
```

Then type `wsl --shutdown` in PowerShell, and open Ubuntu again.

### B2. Get the app and install Docker

```bash
sudo apt update && sudo apt install -y git curl
cd ~
git clone https://github.com/sachinpathak1024/qa-academy.git qa-academy
cd qa-academy
./qa install
```

`./qa install` installs the latest Docker and Docker Compose from docker.com. It asks before each change: type `y` and press Enter. At the end **close the window and open Ubuntu again**.

### B3. Start everything with one command

```bash
cd ~/qa-academy
./qa start auto
```

`auto` looks at your laptop and adds an AI model that fits. Without an AI model use `./qa start none`. Then open **http://localhost:4000** in your normal Windows browser and create your account.

### Every day with Ubuntu

1. Click Start, type `Ubuntu`, press Enter.
2. `cd ~/qa-academy && ./qa start`
3. Open http://localhost:4000
4. When you are finished: `./qa stop`

Keep the app in the Ubuntu folder and not on drive `C:`, because it is much faster there. To see the files in Windows, type `\\wsl$\Ubuntu\home` in the address line of the Explorer.

---

## If the laptop becomes slow

Windows gives WSL and Docker about half of the memory. You can set a limit:

1. In PowerShell (normal) type: `notepad $env:USERPROFILE\.wslconfig`
2. Press **Yes** to make the file, and paste this. For 8 GB use `4GB`, for 16 GB use `8GB`, for 32 GB use `16GB`.
   ```
   [wsl2]
   memory=4GB
   swap=4GB
   ```
3. Save and close. Type `wsl --shutdown`, and start Docker Desktop or Ubuntu again.

Still slow? Start without an AI model. All lessons, labs, hints and solutions work without it.

More help: [Problems and solutions](troubleshooting.md)
