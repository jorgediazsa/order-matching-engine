import {
  orderBook,
  getOrderBookLock,
  releaseOrderBookLock,
} from "../entities/orderBook";
import { sleep } from "../utils";
import { Payload, Response } from "../types";

function processSell(newOrder: Payload): Response {
  const { clientId: newClientId, coin, amount } = newOrder;
  const buyOrders = orderBook.BUY[coin];
  const orderState: Response = {
    errors: [],
    orders: [],
  };
  let currentAmount = amount;
  for (let i = 0; i < buyOrders.length; i++) {
    const order = buyOrders[i];
    if (newClientId === order.clientId) {
      continue;
    }
    orderState.orders.push(order);
    if (currentAmount >= order.amount) {
      currentAmount -= order.amount;
      orderBook.BUY[coin].shift();
    } else {
      orderBook.BUY[coin][i] = {
        clientId: order.clientId,
        amount: order.amount - currentAmount,
      };
      currentAmount = 0;
      break;
    }
  }

  if (currentAmount > 0) {
    const i = orderBook.SELL[coin].findIndex(
      (order) => order.clientId === newClientId,
    );
    if (i >= 0) {
      orderBook.SELL[coin][i].amount =
        orderBook.SELL[coin][i].amount + currentAmount;
    } else {
      orderBook.SELL[coin].push({
        clientId: newClientId,
        amount: currentAmount,
      });
    }
  }

  return orderState;
}

function processBuy(newOrder: Payload): Response {
  const { clientId: newClientId, coin, amount } = newOrder;
  const sellOrders = orderBook.SELL[coin];
  const orderState: Response = {
    errors: [],
    orders: [],
  };

  let currentAmount = amount;
  for (let i = 0; i < sellOrders.length; i++) {
    const order = sellOrders[i];
    orderState.orders.push(order);
    if (newClientId === order.clientId) {
      continue;
    }
    if (currentAmount >= order.amount) {
      currentAmount -= order.amount;
      orderBook.SELL[coin].shift();
    } else {
      orderBook.SELL[coin][i] = {
        clientId: order.clientId,
        amount: order.amount - currentAmount,
      };
      currentAmount = 0;
      break;
    }
  }

  if (currentAmount > 0) {
    const i = orderBook.BUY[coin].findIndex(
      (order) => order.clientId === newClientId,
    );
    if (i >= 0) {
      orderBook.BUY[coin][i].amount =
        orderBook.BUY[coin][i].amount + currentAmount;
    } else {
      orderBook.BUY[coin].push({
        clientId: newClientId,
        amount: currentAmount,
      });
    }
  }
  return orderState;
}

export async function processOrder(order: Payload): Promise<Response> {
  if (!getOrderBookLock()) {
    console.error("Not getting the lock, trying again in 50ms");
    await sleep(50);
    return processOrder(order);
  }

  const { orderType } = order;
  let orderState;
  switch (orderType) {
    case "SELL":
      orderState = processSell(order);
      break;
    case "BUY":
      orderState = processBuy(order);
      break;
    default:
      orderState = { errors: ["Unsupported order type."], orders: [] };
  }
  releaseOrderBookLock();

  return orderState;
}

module.exports = { processOrder };
