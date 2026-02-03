type OrderType = "SELL" | "BUY";
type Coin = "BTC" | "ETH" | "XRP" | "LTC" | "ADA";
type ClientId = number;
type Amount = number;
export type Order = {
  clientId: ClientId;
  amount: Amount;
};

export type OrderBook = {
  [type in OrderType]: {
    [coin in Coin]: Order[];
  };
};

export type Payload = {
  clientId: ClientId;
  coin: Coin;
  orderType: OrderType;
  amount: Amount;
};

export type Error = string;

export type Response = {
  errors: Error[];
  orders: Order[];
};
