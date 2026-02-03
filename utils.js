async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = {
  supportedOrderTypes: ["SELL", "BUY"],
  supportedCoins: ["BTC", "ETH", "XRP", "LTC", "ADA"],
  sleep,
};
