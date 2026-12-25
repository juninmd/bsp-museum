import { describe, expect, test } from "bun:test";
import { saveQueue } from "./save-queue.ts";

/** Gravação falsa: guarda o que recebeu e só termina quando o teste manda. */
function harness() {
  const state = { value: 0 };
  const sent: number[] = [];
  const finish: Array<(error?: Error) => void> = [];
  const save = saveQueue(() => {
    sent.push(state.value);
    return new Promise((ok, fail) => finish.push((e) => (e ? fail(e) : ok())));
  });
  return { state, sent, finish, save };
}

describe("saveQueue", () => {
  test("cliques rápidos viram duas gravações, a última com o estado final", async () => {
    const h = harness();
    const all = [1, 2, 3, 4].map((v) => {
      h.state.value = v;
      return h.save();
    });
    expect(h.sent).toEqual([1]);
    h.finish[0]!();
    await all[0];
    await Promise.resolve();
    expect(h.sent).toEqual([1, 4]);
    h.finish[1]!();
    await Promise.all(all);
    expect(h.sent).toEqual([1, 4]);
  });

  test("uma falha chega a quem pediu e não trava a próxima", async () => {
    const h = harness();
    const first = h.save();
    const second = h.save();
    h.finish[0]!(new Error("disco cheio"));
    await expect(first).rejects.toThrow("disco cheio");
    await Promise.resolve();
    h.finish[1]!();
    await second;
    expect(h.sent).toHaveLength(2);
  });
});
