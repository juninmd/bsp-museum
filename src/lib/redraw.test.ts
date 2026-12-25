import { describe, expect, test } from "bun:test";
import { LINGER_MS, RedrawGate, wakeOnCall } from "./redraw.ts";

describe("RedrawGate", () => {
  test("parada, a cena deixa de ser desenhada; uma mudança a traz de volta", () => {
    const g = new RedrawGate();
    g.wake(1000);
    expect(g.needed(false, 1000)).toBe(true);
    expect(g.needed(false, 1000 + LINGER_MS - 1)).toBe(true);
    expect(g.needed(false, 1000 + LINGER_MS)).toBe(false);
    g.wake(5000);
    expect(g.needed(false, 5001)).toBe(true);
  });

  test("com animação desenha sempre, e mostra o estado final quando ela para", () => {
    const g = new RedrawGate();
    expect(g.needed(true, 10_000)).toBe(true);
    expect(g.needed(true, 90_000)).toBe(true);
    expect(g.needed(false, 90_016)).toBe(true);
    expect(g.needed(false, 90_016 + LINGER_MS)).toBe(false);
  });

  test("qualquer chamada na API acorda o desenho e mantém argumentos e retorno", () => {
    const g = new RedrawGate();
    const api = wakeOnCall({ soma: (a: number, b: number) => a + b }, g);
    expect(g.needed(false)).toBe(false);
    expect(api.soma(2, 3)).toBe(5);
    expect(g.needed(false)).toBe(true);
  });
});
