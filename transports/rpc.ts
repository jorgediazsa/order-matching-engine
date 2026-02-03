import util from "util";

const Link = require("grenache-nodejs-link");
const { PeerRPCServer } = require("grenache-nodejs-ws");

import { validatePayload, cleanPayload } from "../config/setup";
import { processOrder } from "../controllers/exchangeController";
import { orderBook } from "../entities/orderBook";
import type { Payload } from "../types";

export function init() {
  const link = new Link({
    grape: "http://127.0.0.1:40001",
  });
  link.start();

  const peer = new PeerRPCServer(link, {});
  peer.init();

  const service = peer.transport("server");
  service.listen(1337);

  setInterval(() => {
    link.announce("exchange", service.port, {});
  }, 1000);

  service.on(
    "request",
    async (rid: string, key: string, payload: Payload, handler: any) => {
      const errors = validatePayload(payload);
      if (errors.length > 0) {
        return handler.reply(null, {
          errors,
        });
      }
      const order = cleanPayload(payload);
      const status = await processOrder(order);
      handler.reply(null, status);
      console.log(util.inspect(orderBook, { showHidden: false, depth: null }));
    },
  );
}
