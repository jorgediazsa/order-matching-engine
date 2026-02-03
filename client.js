const { PeerRPCClient } = require("grenache-nodejs-ws");
const Link = require("grenache-nodejs-link");

const { supportedCoins, supportedOrderTypes } = require("./utils");

let peer;
function setup() {
  const link = new Link({
    grape: "http://127.0.0.1:30001",
    requestTimeout: 10000,
  });
  link.start();

  peer = new PeerRPCClient(link, {});
  peer.init();
}

function main() {
  setInterval(() => {
    const payload = {
      clientId: Math.ceil(Math.random() * 10),
      orderType: supportedOrderTypes[Math.ceil(Math.random() * 2) - 1],
      coin: supportedCoins[Math.ceil(Math.random() * 5) - 1],
      amount: Math.floor(Math.random() * (1000 - 50 + 1)) + 50,
    };
    console.log(payload);

    peer.request("exchange", payload, { timeout: 100000 }, (err, result) => {
      if (err) throw err;
      console.log(result);
    });
  }, 200);
}

setup();
main();
