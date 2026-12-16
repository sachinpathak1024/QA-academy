# Problems and solutions

First look at what is running, in the folder `qa-academy`:

```bash
docker compose ps -a
docker compose logs --tail 50
```

`app`, `lab` and `shoplab` must be **Up**. `keys` must be **Exited (0)**. On Ubuntu and WSL, `./qa doctor` finds the most common problems and shows the command that fixes them.

## Docker and the first start

| You see | Reason | What to do |
|---|---|---|
| `docker: command not found`, or `The term 'docker' is not recognized` | Docker is not installed, or the window is older than the installation | Open a **new** window. Still there? Follow the guide for [Windows](install-windows.md) or [Ubuntu](install.md). |
| `Cannot connect to the Docker daemon`, or `error during connect` | Docker is not running | Windows: start Docker Desktop and wait for **Engine running**. Ubuntu: `sudo systemctl start docker` |
| `permission denied ... docker.sock` | Your user may not use Docker yet | `sudo usermod -aG docker $USER`, then log out and log in again |
| `no configuration file provided` | You are in the wrong folder | `cd qa-academy`. The folder must contain `compose.yaml`. |
| `unknown shorthand flag: 'f'`, or an error about `include` | Docker Compose is missing or old | Install the latest version: [Windows](install-windows.md), [Ubuntu](install.md) |
| `invalid gateway mode`, or another error about `gateway_mode` | Docker is older than version 28 | Update Docker, or write `LAB_NET_MODE=nat` in a file `.env` |
| `port is already allocated`, or `address already in use` | Another program uses port 4000 or 4001 | Make a file `.env` with the lines `APP_PORT=4100` and `SHOP_PORT=4101`, start again, and open http://localhost:4100 |
| `no space left on device` | The disk is full | `docker system df` shows the use. `docker builder prune` removes old build files and no progress. |
| The first start stands still at `apt-get` or `npm`, or a download fails | Slow or blocked internet inside Docker | Press Ctrl + C and start again. It continues where it stopped. Still slow? Write `BUILD_NETWORK=host` in `.env`. A company VPN can also block it. |
| Docker Desktop says `Virtualization support not detected` | It is switched off in the BIOS | [Windows guide, step 1](install-windows.md) |
| Docker Desktop says `WSL update required` | WSL is too old | PowerShell as administrator: `wsl --update`, then restart |

## The app

| You see | Reason | What to do |
|---|---|---|
| `Wrong username or password` | Forgotten | `docker compose exec app node server/reset-password.mjs --list` shows the names. The same line with a name at the end sets a new password. |
| `Too many tries` | 10 wrong passwords | Wait 10 minutes |
| A lab says `needs the browser and Java tools` | Only the small tool set is installed | Write `LAB_TIER=full` in `.env` and start with `--build` |
| The lab terminal does not react | The connection was lost | Press **New terminal** |
| A lab is broken | Your files in it are wrong | Press **Reset lab** |
| `Your test took too long` | A wait never ends, or little memory | Read the output. Close other programs. |
| Everything is slow on Windows | The folder is on drive C | `cp -r /mnt/c/.../qa-academy ~/` and use the copy |
| `localhost:4000` does not open on Windows | WSL network | In PowerShell `wsl --shutdown`, then start Docker Desktop or Ubuntu again |
| `wsl --install` shows only a help text | WSL is already there | `wsl --install -d Ubuntu` |
| `Virtual machine ... could not be started` | Virtualization is off | [Windows guide, step 1](install-windows.md) |

## The AI mentor

| You see | Reason | What to do |
|---|---|---|
| `The AI model is still downloading` | The first download takes time | See the progress: `docker compose -f ai-8gb.yaml logs -f ai` (use your own file) |
| `No AI model is running` | The app was started without one | Start it with the line for your laptop: [AI models](ai-models.md) |
| The first answer is slow, the next ones are faster | The model is loaded into memory first | Wait. It stays loaded for 15 minutes. |
| `The local AI took too long`, or the laptop is slow | The model is too big for the laptop | Use a smaller one, for example `ai-8gb.yaml`, or no model |
| The part `ai` starts again and again | Not enough memory | The same. On Windows also check `.wslconfig` in the [Windows guide](install-windows.md). |
| An answer is wrong | Small models make mistakes | Trust the lessons and solutions more. The AI never decides if a lab is passed. |
| I have my own Ollama | | [AI models, "Your own Ollama"](ai-models.md) |

Still stuck? Send the output of `docker compose ps -a` and `docker compose logs --tail 50` in an issue. Never send the file `.env`.
