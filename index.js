require("dotenv").config();

const axios = require("axios");
const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/polo-bot-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text: `Available Commands:
/polo-bot-ping - Check bot latency
/polo-bot-catfact - Get a cat fact
/polo-bot-joke - Get a joke
/polo-bot-quote - Get an inspirational quote
/polo-bot-advice - Get a random life advice
/polo-bot-dogfact - Get a dog fact`
  });
});

app.command("/polo-bot-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/polo-bot-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

app.command("/polo-bot-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
    await respond({
      text: `${response.data.setup}\n\n${response.data.punchline}`
    });
  } catch (err) {
    await respond({ text: "Failed to fetch a joke." });
  }
});

app.command("/polo-bot-quote", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://zenquotes.io/api/random");
    const quote = Array.isArray(response.data) && response.data[0];
    await respond({
      text: quote
        ? `Quote:\n${quote.q} — ${quote.a}`
        : "Failed to fetch a quote."
    });
  } catch (err) {
    await respond({ text: "Failed to fetch a quote." });
  }
});

app.command("/polo-bot-advice", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://api.adviceslip.com/advice");
    await respond({ text: `Advice:\n${response.data.slip.advice}` });
  } catch (err) {
    await respond({ text: "Failed to fetch advice." });
  }
});

app.command("/polo-bot-dogfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://dogapi.dog/api/v2/facts?limit=1");
    const fact = response.data?.data?.[0]?.attributes?.body;
    await respond({
      text: fact ? `Dog Fact:\n${fact}` : "Failed to fetch a dog fact."
    });
  } catch (err) {
    await respond({ text: "Failed to fetch a dog fact." });
  }
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();
