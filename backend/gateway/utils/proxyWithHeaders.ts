import type { Request } from "express";
import proxy from "express-http-proxy";

interface ProxyRequestOptions {
  headers?: Record<string, string>;
}

export const proxyWithUser = (serviceUrl: string) => {
  return proxy(serviceUrl, {
    proxyReqOptDecorator: (proxyReqOpts: ProxyRequestOptions, srcReq: Request) => {
      if (srcReq.user) {
        proxyReqOpts.headers = proxyReqOpts.headers ?? {};
        proxyReqOpts.headers["x-user-id"] = srcReq.user.userId;
        proxyReqOpts.headers["x-user-email"] = srcReq.user.email;
        proxyReqOpts.headers["x-user-avatar"] = srcReq.user.avatar ?? "";
      }

      return proxyReqOpts;
    },
  });
};
