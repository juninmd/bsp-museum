/**
 * Fila de gravação: uma por vez, sempre com o estado mais recente. Pedidos feitos durante uma
 * gravação viram uma só gravação depois dela, então a última a terminar nunca é a mais antiga.
 */
export function saveQueue(save: () => Promise<void>): () => Promise<void> {
  let running: Promise<void> | null = null;
  let next: Promise<void> | null = null;
  const start = () => (running = save().finally(() => (running = null)));
  return () => {
    if (next) return next;
    if (!running) return start();
    const again = () => {
      next = null;
      return start();
    };
    return (next = running.then(again, again));
  };
}
