# AI models: which one, and how

The **mentor** in the app answers questions, explains a lesson and gives hints. It uses a model that runs on your own laptop with the program **Ollama**. It is free, works without internet after the download, and nothing you write leaves the computer.

**You do not need it.** All labs are checked by fixed rules, and each one has three hints and a full solution.

**You do not install Ollama.** It is part of the Docker stack, and the model downloads by itself.

## Choose by the memory of your laptop

| Laptop | Command | Model | Download | Memory while it answers |
|---|---|---|---|---|
| any | `docker compose up -d` | none | | |
| 8 GB | `docker compose -f ai-8gb.yaml up -d` | `gemma3:1b` | 0.8 GB | about 1.5 GB |
| 12 GB | `docker compose -f ai-12gb.yaml up -d` | `llama3.2:3b` | 2 GB | about 3 GB |
| 16 GB | `docker compose -f ai-16gb.yaml up -d` | `qwen3.5:4b` | 3.4 GB | about 4 GB |
| 24 or 32 GB | `docker compose -f ai-32gb.yaml up -d` | `gemma4:e4b` | 10 GB | about 9 to 10 GB |

The first time, Ollama itself is another download of 3.5 GB, and it needs about 9 GB of disk.

**How do I see my memory?** Windows: Settings → System → About → Installed RAM. Ubuntu: `free -h`, the number under *total*. On Ubuntu and WSL, `./qa start auto` chooses for you.

**Why not the biggest one?** A model must fit into the free memory, next to Windows, the browser and the labs. If it does not fit, the complete laptop becomes slow.

## What to expect

We asked the models the same four QA questions on a laptop processor with 4 cores and without a graphics card (Gemma 4 with 8 cores). This is a small test and not a benchmark.

| Model | Time for one answer | What we saw |
|---|---|---|
| `gemma3:1b` | 3 to 8 seconds | Explains terms simply. Weak with code and with boundary values. Answers Hinglish questions in English. |
| `llama3.2:3b` | 10 to 27 seconds | Correct explicit wait for Selenium, correct boundary values. Its Hinglish is confusing. |
| `qwen3.5:4b` | 22 to 37 seconds | All boundary values and severity/priority combinations correct, useful answer in Hinglish. The best choice for 16 GB. |
| `gemma4:e4b` | 22 to 49 seconds | Correct answers, clear examples. Answered a Hinglish question in Hindi letters. |

The first answer takes longer, because the model is loaded into memory. It stays there for 15 minutes.

**All small models make mistakes.** If the mentor and a lesson say different things, trust the lesson.

## Is the model ready?

Open **Settings** in the app. It shows the model, or says that it is still downloading. To see the progress, use the file that you started with:

```bash
docker compose -f ai-16gb.yaml logs -f ai
```

`The model qwen3.5:4b is ready` means that it is finished. Leave with Ctrl + C. If the internet stops, the download continues by itself later.

## Change or switch off

Use another line from the table. The old model stays on the disk. To see and delete models:

```bash
docker compose -f ai-16gb.yaml exec ai ollama list
docker compose -f ai-16gb.yaml exec ai ollama rm gemma3:1b
```

Switch the AI off and free its memory: `docker compose up -d --remove-orphans`

**Another model** from [ollama.com/library](https://ollama.com/library): make a file `.env` with these two lines, and start with any AI file. The memory should be about 1.5 times the size of the download.

```
QA_MODEL=qwen3.5:9b
QA_AI_MEMORY=11g
```

## Faster with an NVIDIA card

This part is prepared, but the authors could not test it, because they have no NVIDIA card here.

1. Install the newest NVIDIA driver (550 or newer).
2. **Windows with Docker Desktop:** nothing more. **Ubuntu:** install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html), then:
   ```bash
   sudo nvidia-ctk runtime configure --runtime=docker
   sudo systemctl restart docker
   ```
3. Check it. You must see a table with your card:
   ```bash
   docker run --rm --gpus all --entrypoint nvidia-smi ollama/ollama:latest
   ```
4. Start with the extra file: `docker compose -f ai-16gb.yaml -f gpu.yaml up -d`

## Your own Ollama

Only for people who already use Ollama, or who want to use an AMD card on Windows or the graphics chip of a Mac.

1. Install it from [ollama.com/download](https://ollama.com/download). On Ubuntu: `curl -fsSL https://ollama.com/install.sh | sh`
2. Download a model: `ollama pull qwen3.5:4b`
3. Start the app with: `docker compose -f ai-own.yaml up -d`

It takes the first model that it finds. For another one write `QA_MODEL=name` in the file `.env`.

**On Ubuntu** one more step is needed, because Ollama answers only to programs outside Docker:

1. `sudo systemctl edit ollama`, and add these two lines:
   ```
   [Service]
   Environment="OLLAMA_HOST=172.17.0.1"
   ```
2. `sudo systemctl restart ollama`
3. In your own terminal use it like this now: `OLLAMA_HOST=172.17.0.1 ollama list`

Do not use `0.0.0.0`, because then everybody in your network can use your Ollama.

**Docker Model Runner** works too, on Ubuntu and WSL: `./qa ai use`, or with a name: `./qa ai use gemma4`.

## An online AI service instead

You can use an online service with your own key. It must understand the common `/chat/completions` format. Write its address in the file `.env` and start the app again:

```
AI_SERVICE_URL=https://address-of-the-service/v1
```

Then open **Settings**, choose **Online AI service**, and fill in the name of the model and your key. Your questions go to this service over the internet, and it can cost money. Do not paste company data.

## Licences

Qwen 3.5 and Gemma 4 use the Apache 2.0 licence. Gemma 3 has the *Gemma Terms of Use*, and Llama 3.2 the *Llama 3.2 Community License*. The models are downloaded from Ollama and are not part of this project.
