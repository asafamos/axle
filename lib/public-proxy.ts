/**
 * A tiny forward proxy that lets the hosted scanner's browser reach public
 * addresses only.
 *
 * Checking the URL a visitor typed is not enough: the page can redirect, load
 * a frame or call fetch() towards localhost or a private network. Sending the
 * whole browser through this proxy checks every connection it makes, and the
 * proxy connects to the exact address it checked, so DNS cannot change under it.
 */

import { lookup } from "node:dns/promises";
import { createServer, request } from "node:http";
import { BlockList, connect, isIP, type Socket } from "node:net";

const reserved = new BlockList();
for (const [net, bits] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4],
] as const) {
  reserved.addSubnet(net, bits, "ipv4");
}
// IPv4-mapped IPv6 addresses are matched against the IPv4 rules above.
for (const [net, bits] of [
  ["::", 128],
  ["::1", 128],
  ["64:ff9b::", 96],
  ["fc00::", 7],
  ["fe80::", 10],
  ["ff00::", 8],
] as const) {
  reserved.addSubnet(net, bits, "ipv6");
}

export function isPublicAddress(address: string): boolean {
  const family = isIP(address);
  if (!family) return false;
  return !reserved.check(address, family === 6 ? "ipv6" : "ipv4");
}

/**
 * Resolve a hostname to an address that is safe to connect to. The error texts
 * mimic Chromium's so the scan route can explain them the same way.
 */
export async function resolvePublic(hostname: string): Promise<string> {
  const host = hostname.replace(/^\[|\]$/g, "");
  const addresses = isIP(host)
    ? [{ address: host, family: isIP(host) }]
    : await lookup(host, { all: true }).catch(() => []);
  if (addresses.length === 0) throw new Error("net::ERR_NAME_NOT_RESOLVED");
  if (!addresses.every((a) => isPublicAddress(a.address))) {
    throw new Error("net::ERR_ADDRESS_UNREACHABLE (not a public address)");
  }
  return (addresses.find((a) => a.family === 4) ?? addresses[0]).address;
}

export async function startPublicOnlyProxy(
  resolve: (hostname: string) => Promise<string> = resolvePublic,
): Promise<{ url: string; close: () => void }> {
  const sockets = new Set<Socket>();

  // Plain http: the browser sends the absolute URL.
  const server = createServer(async (req, res) => {
    try {
      const target = new URL(req.url ?? "");
      const upstream = request(
        {
          host: await resolve(target.hostname),
          port: target.port || 80,
          method: req.method,
          path: target.pathname + target.search,
          headers: req.headers,
        },
        (reply) => {
          res.writeHead(reply.statusCode ?? 502, reply.headers);
          reply.pipe(res);
        },
      );
      upstream.on("error", () => res.destroy());
      req.pipe(upstream);
    } catch {
      // Drop the connection so the browser reports a load error instead of
      // scanning an error page of ours.
      req.socket.destroy();
    }
  });

  // https and websockets: the browser asks for a tunnel.
  server.on("connect", async (req, client: Socket, head: Buffer) => {
    client.on("error", () => {});
    try {
      const target = new URL(`http://${req.url}`);
      const port = Number(/:(\d+)$/.exec(req.url ?? "")?.[1] ?? 443);
      const upstream = connect(port, await resolve(target.hostname), () => {
        client.write("HTTP/1.1 200 Connection Established\r\n\r\n");
        upstream.write(head);
        upstream.pipe(client);
        client.pipe(upstream);
      });
      upstream.on("error", () => client.destroy());
      client.on("close", () => upstream.destroy());
    } catch {
      client.end("HTTP/1.1 403 Forbidden\r\n\r\n");
    }
  });

  server.on("connection", (socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
  });

  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  const { port } = server.address() as { port: number };

  return {
    url: `http://127.0.0.1:${port}`,
    close: () => {
      for (const socket of sockets) socket.destroy();
      server.close();
    },
  };
}
