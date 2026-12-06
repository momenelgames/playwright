FROM mcr.microsoft.com/playwright:v1.65.1-noble

WORKDIR /projectHome

COPY . .

RUN apt-get update &&\
    apt-get install -y openjdk-17-jre-headless &&\
    npm install --global pnpm@10 && \
    pnpm install --frozen-lockfile

ENV JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64

ENV commandToRun="pnpm exec playwright test"

CMD [ "sh" , "-c" , "$commandToRun"]

