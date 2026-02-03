import type { OrderBook } from "../types";

const orderBook: OrderBook = {
  SELL: {
    BTC: [],
    ETH: [],
    XRP: [],
    LTC: [],
    ADA: [],
  },
  BUY: {
    BTC: [],
    ETH: [],
    XRP: [],
    LTC: [],
    ADA: [],
  },
};

// boolean to avoid race conditions
let LOCK_DB = false;

function getOrderBookLock() {
  if (LOCK_DB) return false;
  LOCK_DB = true;
  return true;
}

function releaseOrderBookLock() {
  LOCK_DB = false;
}

export { orderBook, getOrderBookLock, releaseOrderBookLock };
