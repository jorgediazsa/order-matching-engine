import { mockOrderBook } from "../mock";
import { processOrder } from "../../controllers/exchangeController";
import { Payload } from "../../types";

jest.mock("../../entities/orderBook", () => ({
  orderBook: mockOrderBook,
  getOrderBookLock: () => true,
  releaseOrderBookLock: () => {},
}));

describe("ExchangeController", () => {
  test("should handle a SELL order correctly", async () => {
    const sellOrder: Payload = {
      orderType: "SELL",
      clientId: 2,
      coin: "BTC",
      amount: 50,
    };

    const result = await processOrder(sellOrder);

    expect(result.errors).toHaveLength(0);
    expect(mockOrderBook.SELL.BTC).toHaveLength(1);
  });

  test("should handle a BUY order correctly", async () => {
    const buyOrder: Payload = {
      orderType: "BUY",
      clientId: 1,
      coin: "ETH",
      amount: 50,
    };

    const result = await processOrder(buyOrder);

    expect(result.errors).toHaveLength(0);
    expect(mockOrderBook.BUY.ETH).toHaveLength(1);
  });

  test("should make a transaction correctly", async () => {
    const buyOrder: Payload = {
      orderType: "SELL",
      clientId: 2,
      coin: "ETH",
      amount: 50,
    };

    const result = await processOrder(buyOrder);

    expect(result.errors).toHaveLength(0);
    expect(mockOrderBook.BUY.ETH).toHaveLength(0);
  });
});
