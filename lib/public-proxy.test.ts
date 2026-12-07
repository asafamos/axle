import { request } from "node:http";
import { connect } from "node:net";
import { createServer } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  isPublicAddress,
  resolvePublic,
  startPublicOnlyProxy,
} from "./public-proxy";

describe("isPublicAddress", () => {
  it("rejects loopback, private, link-local and mapped addresses", () => {
    for (const address of [
      "127.0.0.1",
      "10.1.2.3",
      "172.31.0.1",
      "192.168.1.1",
      "169.254.169.254",
      "100.64.0.1",
      "0.0.0.0",
      "::1",
      "fd00::1",
      "fe80::1",
      "::ffff:127.0.0.1",
      "::ffff:7f00:1",
    ]) {
      expect(isPublicAddress(address), address).toBe(false);
    }
  });

  it("accepts public addresses", () => {
    expect(isPublicAddress("93.184.216.34")).toBe(true);
    expect(isPublicAddress("2606:4700:4700::1111")).toBe(true);
  });

  it("rejects names and literals that point inwards", async () => {
    for (const host of ["localhost", "127.0.0.1", "[::1]", "2130706433"]) {
      await expect(resolvePublic(host), host).rejects.toThrow();
    }
  });
});

describe("startPublicOnlyProxy", () => {
  let hits = 0;
  const inner = createServer((_req, res) => {
    hits += 1;
    res.end("secret");
  });
  let port = 0;
  let proxy: Awaited<ReturnType<typeof startPublicOnlyProxy>>;

  beforeAll(async () => {
    await new Promise<void>((done) => inner.listen(0, "127.0.0.1", done));
    port = (inner.address() as { port: number }).port;
    proxy = await startPublicOnlyProxy();
  });
  afterAll(() => {
    proxy.close();
    inner.close();
  });

  const proxyPort = () => Number(new URL(proxy.url).port);

  it("drops plain requests to a private address", async () => {
    const outcome = await new Promise<string>((done) => {
      request(
        {
          host: "127.0.0.1",
          port: proxyPort(),
          path: `http://127.0.0.1:${port}/`,
        },
        () => done("answered"),
      )
        .on("error", () => done("dropped"))
        .end();
    });
    expect(outcome).toBe("dropped");
    expect(hits).toBe(0);
  });

  it("refuses tunnels to a private address", async () => {
    const reply = await new Promise<string>((done) => {
      const socket = connect(proxyPort(), "127.0.0.1", () => {
        socket.write(`CONNECT 127.0.0.1:${port} HTTP/1.1\r\n\r\n`);
      });
      socket.once("data", (data) => {
        done(data.toString());
        socket.destroy();
      });
    });
    expect(reply).toContain("403");
    expect(hits).toBe(0);
  });
});
