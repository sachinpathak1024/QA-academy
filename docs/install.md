# Install on Ubuntu (and Mac)

## What you need

- Ubuntu 22.04, 24.04 or newer
- 8 GB of memory
- 15 GB of free disk space, or 30 GB with an AI model
- Internet for the first start. It downloads several GB.

## The short way

Open a terminal (**Ctrl + Alt + T**) and type these lines one after another:

```bash
sudo apt update && sudo apt install -y git curl   # programs to download things
git clone https://github.com/sachinpathak1024/qa-academy.git qa-academy # copies the app to your laptop
cd qa-academy                                     # go into its folder
./qa install                                      # installs the latest Docker and Docker Compose
./qa start auto                                   # starts everything, with an AI model that fits
```

`./qa install` asks before each change. At the end **log out and log in again**, so that your user may use Docker. Without an AI model, use `./qa start none`.

Then open **http://localhost:4000** and create your account.

## The same by hand

These are the official steps from [docs.docker.com](https://docs.docker.com/engine/install/ubuntu/).

**1. Remove older Docker packages**, if you have some. Your containers stay.

```bash
sudo apt remove $(dpkg --get-selections docker.io docker-compose docker-compose-v2 docker-doc docker-buildx podman-docker containerd runc | cut -f1)
```

**2. Add the address of Docker to Ubuntu.** Copy the complete block.

```bash
sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF

sudo apt update
```

**3. Install Docker and Docker Compose.** Compose is the package `docker-compose-plugin`.

```bash
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

**4. Use Docker without `sudo`.** People in the group `docker` have full control of the computer, so do this only on your own laptop. Afterwards **log out and log in again**.

```bash
sudo usermod -aG docker $USER
```

**5. Check it.**

```bash
docker --version
docker compose version
docker run --rm hello-world     # must print: Hello from Docker!
```

**6. Start the app** in the folder `qa-academy` with **one** of these lines:

| Your laptop | Command | AI model |
|---|---|---|
| **any, without AI** | `docker compose up -d` | none |
| **8 GB** | `docker compose -f ai-8gb.yaml up -d` | Gemma 3, 1B: quick, simple answers |
| **12 GB** | `docker compose -f ai-12gb.yaml up -d` | Llama 3.2, 3B: better with code |
| **16 GB** | `docker compose -f ai-16gb.yaml up -d` | Qwen 3.5, 4B: good answers, also in Hinglish |
| **24 or 32 GB** | `docker compose -f ai-32gb.yaml up -d` | Gemma 4, E4B: the biggest one |

Not sure? Take the first line. You can change it at any time, and your progress stays.

**Update Docker later:** `sudo apt update && sudo apt upgrade`

## Mac

The authors have not tested a Mac. Install [Docker Desktop](https://docs.docker.com/desktop/setup/install/mac-install/), start it, and use the lines from step 6. `./qa install` and `./qa doctor` are made for Linux. On Apple chips Cypress, Chromium and k6 can behave differently. Docker on a Mac cannot use the graphics chip, so a model is faster with your own Ollama: see [AI models](ai-models.md).

## Next

[Docker guide](docker.md): all commands for every day, updates, backup and removing · [AI models](ai-models.md) · [Problems and solutions](troubleshooting.md)
