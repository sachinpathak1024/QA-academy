# The lab container. Learner commands and tests run here, never on the laptop itself.
#   core = Linux, Git, SQL, Python, API tests, CI runner          (small)
#   full = core + Java, Maven, Chromium, Selenium, Cypress, Playwright, k6  (big)
FROM node:24-trixie-slim AS core
RUN apt-get update && apt-get install -y --no-install-recommends \
      bash bash-completion ca-certificates curl git jq less man-db nano vim-tiny procps psmisc \
      python3 python3-venv python3-pip sqlite3 tree unzip util-linux file \
    && rm -rf /var/lib/apt/lists/*
COPY requirements.txt /opt/lab/requirements.txt
RUN python3 -m venv /opt/venv && /opt/venv/bin/pip install --no-cache-dir -r /opt/lab/requirements.txt
ENV PATH=/opt/lab/tools:/opt/venv/bin:/opt/lab/node_modules/.bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
COPY agent.mjs files.mjs /opt/lab/
COPY tools /opt/lab/tools
COPY sim /opt/lab/sim
RUN chmod -R a+rX /opt/lab && chmod a+x /opt/lab/tools/* && mkdir -p /home/learners
ENV LAB_TIER=core
EXPOSE 4100
CMD ["node", "/opt/lab/agent.mjs"]

FROM core AS full
RUN apt-get update && apt-get install -y --no-install-recommends \
      chromium chromium-driver openjdk-21-jdk-headless maven xvfb xauth fonts-noto-core \
      libgtk-3-0t64 libgbm1 libnotify4 libnss3 libxss1 libasound2t64 libxtst6 \
    && rm -rf /var/lib/apt/lists/*
COPY --from=grafana/k6:1.3.0 /usr/bin/k6 /usr/local/bin/k6
ENV CYPRESS_CACHE_FOLDER=/opt/cypress PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 NODE_PATH=/opt/lab/node_modules \
    CHROME_BIN=/usr/bin/chromium SE_OFFLINE=true SE_AVOID_STATS=true K6_NO_USAGE_REPORT=true
COPY package.json /opt/lab/package.json
RUN cd /opt/lab && npm install --no-audit --no-fund && npx cypress verify && chmod -R a+rX /opt/cypress /opt/lab
COPY warm-pom.xml /opt/warm/pom.xml
# Download every Maven file now, so the Java labs work without internet later.
RUN mkdir -p /opt/warm/src/test/java && cd /opt/warm \
    && printf 'import org.testng.annotations.Test; public class WarmTest { @Test public void ok() {} }' > src/test/java/WarmTest.java \
    && mvn -q -B -Dmaven.repo.local=/opt/m2 test && chmod -R a+rX /opt/m2 && rm -rf /opt/warm
ENV LAB_TIER=full
