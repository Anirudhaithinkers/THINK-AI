declare module "express-http-proxy" {
  import type { Request } from "express";

  interface ProxyOptions {
    proxyReqOptDecorator?: (
      proxyReqOpts: { headers?: Record<string, string> },
      srcReq: Request
    ) => { headers?: Record<string, string> };
  }

  function proxy(serviceUrl: string, options?: ProxyOptions): import("express").RequestHandler;
  export default proxy;
}

declare module "razorpay" {
  export default class Razorpay {
    constructor(options: { key_id: string; key_secret: string });
    orders: {
      create(options: {
        amount: number;
        currency: string;
        receipt: string;
      }): Promise<{ id: string; currency: string }>;
    };
  }
}
