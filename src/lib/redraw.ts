/** Por quanto tempo a cena continua sendo desenhada depois da última mudança (cobre o contador e a inércia da câmera). */
export const LINGER_MS = 600;

/** Decide quais quadros de uma vista 3D precisam ser desenhados: os outros repetiriam a mesma imagem. */
export class RedrawGate {
  private until = 0;
  private wasAnimating = false;

  /** Algo mudou: desenha a partir de agora. */
  wake(now = performance.now()): void {
    this.until = now + LINGER_MS;
  }

  /** `animating` = a cena se mexe sozinha (primeira pessoa, luz animada, portas…). */
  needed(animating: boolean, now = performance.now()): boolean {
    // quando a animação para, o estado final ainda precisa aparecer
    if (this.wasAnimating && !animating) this.wake(now);
    this.wasAnimating = animating;
    return animating || now < this.until;
  }
}

/** Devolve a mesma API, em que chamar qualquer método também acorda o desenho. */
export function wakeOnCall<T extends object>(api: T, gate: RedrawGate): T {
  return Object.fromEntries(
    Object.entries(api).map(([key, fn]) => [
      key,
      (...args: unknown[]) => {
        gate.wake();
        return (fn as (...a: unknown[]) => unknown)(...args);
      },
    ]),
  ) as T;
}
