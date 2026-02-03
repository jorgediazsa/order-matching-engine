const { supportedOrderTypes, supportedCoins } = require("../utils");
import type { Error, Payload } from "../types";

export function validatePayload(payload: Payload): Error[] {
  const errors: Error[] = [];

  if (!payload.clientId) {
    errors.push("Missing param clientId");
  }
  if (isNaN(Number(payload.clientId))) {
    errors.push("Invalid clientId");
  }
  if (!payload.orderType) {
    errors.push("Missing param orderType");
  }
  if (!supportedOrderTypes.includes(payload.orderType)) {
    errors.push(
      `Invalid orderType, supported order types: [${supportedOrderTypes.join(
        ",",
      )}]`,
    );
  }
  if (!payload.coin) {
    errors.push("Missing param coin");
  }
  if (!supportedCoins.includes(payload.coin)) {
    errors.push(`Invalid coin, supported coins: [${supportedCoins.join(",")}]`);
  }
  if (!payload.amount) {
    errors.push("Missing param amount");
  }
  const amount = Number(payload.amount);
  if (isNaN(amount)) {
    errors.push("Invalid amount");
  }
  if (amount < 50 || amount > 1000) {
    errors.push("Amount out of range: 50 - 1000");
  }

  return errors;
}

export function cleanPayload(payload: Payload): Payload {
  return {
    clientId: Number(payload.clientId),
    orderType: payload.orderType,
    coin: payload.coin,
    amount: Number(payload.amount),
  };
}

module.exports = {
  validatePayload,
  cleanPayload,
};
