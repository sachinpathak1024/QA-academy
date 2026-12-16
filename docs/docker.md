# Docker guide: all commands in one place

Use these commands in the folder `qa-academy`. They are the same in PowerShell, Ubuntu and on a Mac. If Docker is not installed yet: [Windows](install-windows.md) · [Ubuntu](install.md).

## Start the complete app

Choose **one** line by the memory of your laptop.

| Your laptop | Command | AI model |
|---|---|---|
| **any, without AI** | `docker compose up -d` | none |
| **8 GB** | `docker compose -f ai-8gb.yaml up -d` | Gemma 3, 1B: quick, simple answers |
| **12 GB** | `docker compose -f ai-12gb.yaml up -d` | Llama 3.2, 3B: better with code |
| **16 GB** | `docker compose -f ai-16gb.yaml up -d` | Qwen 3.5, 4B: good answers, also in Hinglish |
| **24 or 32 GB** | `docker compose -f ai-32gb.yaml up -d` | Gemma 4, E4B: the biggest one |

Not sure? Take the first line.

On Ubuntu and WSL there is a short form that remembers your choice: `./qa start 16gb`, `./qa start none`, or `./qa start auto`.

**What happens?** Docker builds the app and the lab tools, makes random secrets, and starts everything. The first time this takes 10 to 40 minutes, and later some seconds. The AI model downloads in the background: you can learn without waiting for it.

**Change your mind?** Use another line from the table. Your accounts and progress stay. To go back to "without AI" type:

```bash
docker compose up -d --remove-orphans
```

`--remove-orphans` also stops the AI part, which the normal file does not know.

## What runs

```
your browser ──> app      http://localhost:4000   lessons, labs, tickets, plans
             ──> shoplab  http://localhost:4001   the practice shop with planted bugs
                 lab      no address              terminal, browsers, Java, Cypress, Playwright
                 ai       no address, optional    the AI mentor (Ollama with one model)
                 keys     runs for one second     makes the secrets, then stops ("Exited (0)" is correct)
```

Only your own computer can open the two addresses. The lab has no internet, so practice code cannot send anything out.

| Part | Memory limit | Disk |
|---|---|---|
| app | 300 MB | 0.3 GB |
| shoplab | 200 MB | 0.3 GB |
| lab, all tools | 1800 MB | 4 GB |
| ai | see [AI models](ai-models.md) | 9 GB + the model |

## Commands for every day

| I want to | Command |
|---|---|
| see what is running | `docker compose ps -a` |
| stop the app, and keep everything | `docker compose stop` |
| start it again | the same line as the first time |
| see messages of a part | `docker compose logs --tail 50 app` (or `lab`, `shoplab`) |
| see the download of the AI model | `docker compose -f ai-8gb.yaml logs -f ai`, leave it with Ctrl + C |
| see how much memory is used | `docker stats`, leave it with Ctrl + C |
| see all usernames | `docker compose exec app node server/reset-password.mjs --list` |
| set a new password | `docker compose exec app node server/reset-password.mjs NAME` |

If you started with an AI file, use the same file to stop the AI part too, for example `docker compose -f ai-16gb.yaml stop`.

## Update to a new version

```bash
git pull
docker compose up -d --build
```

With an AI model: `docker compose -f ai-16gb.yaml up -d --build`. Make a backup first.

## Backup

This saves the accounts and progress in the file `qa-backup.tar.gz`. Keep the file private.

```bash
docker compose stop app
docker run --rm -v qa-academy_data:/data -v "${PWD}:/backup" node:24-alpine tar czf /backup/qa-backup.tar.gz -C /data .
docker compose start app
```

Bring it back. This **replaces** all accounts and progress:

```bash
docker compose stop app
docker run --rm -v qa-academy_data:/data -v "${PWD}:/backup" node:24-alpine sh -c "rm -rf /data/* && tar xzf /backup/qa-backup.tar.gz -C /data"
docker compose start app
```

Files that you wrote in the labs are in another place (`qa-academy_homes`) and are not part of this backup.

## Settings

You do not need any. To change a port, the memory or the tool set, copy `.env.example` to a file with the name `.env`, change a line, and start the app again. Each setting is explained there.

**Little disk space or slow internet?** Write `LAB_TIER=core` in `.env`. The tool set is then 0.7 GB and not 4 GB. The labs for browsers, Java and k6 do not work until you change it to `full` and start with `--build`.

## Remove everything

This deletes the containers, the AI models of the app, **and all accounts and progress**:

```bash
docker compose -f ai-8gb.yaml down -v --remove-orphans
docker image rm qa-academy-app qa-academy-shoplab qa-academy-lab:full
```

Then delete the folder.

Something does not work? [Problems and solutions](troubleshooting.md)
