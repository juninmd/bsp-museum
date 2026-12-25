import { DefaultLoadingManager } from "three";

let loads = 0;
DefaultLoadingManager.onProgress = () => {
  loads++;
};

/** Quantas texturas já terminaram de carregar: quando o número muda, a cena precisa ser desenhada de novo. */
export const textureLoads = (): number => loads;
