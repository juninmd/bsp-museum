const status = document.getElementById("status");
const canvas = document.getElementById("view");
const scrub = document.getElementById("scrub");
const ctx = canvas.getContext("2d");

let wasmPromise = null;
function loadWasm() {
  wasmPromise ??= WebAssembly.instantiateStreaming(fetch("zp_replay_wasm.wasm"))
    .then(({ instance }) => instance.exports);
  return wasmPromise;
}

let samples = null; // flat [t, x, y, z, ...]
let bounds = null;
let loadId = 0;

function boundsOf(flat) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < flat.length; i += 4) {
    minX = Math.min(minX, flat[i + 1]); maxX = Math.max(maxX, flat[i + 1]);
    minY = Math.min(minY, flat[i + 2]); maxY = Math.max(maxY, flat[i + 2]);
  }
  return { minX, maxX, minY, maxY };
}

// Match the backing store to the displayed size so lines stay crisp on HiDPI screens.
function resizeCanvas() {
  const ratio = Math.max(window.devicePixelRatio || 1, 1);
  const width = Math.round(canvas.clientWidth * ratio);
  const height = Math.round(canvas.clientHeight * ratio);
  if (canvas.width === width && canvas.height === height) return false;
  canvas.width = width;
  canvas.height = height;
  return true;
}

function clearView() {
  samples = null;
  bounds = null;
  scrub.max = "0";
  scrub.value = "0";
  scrub.disabled = true;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function draw(index) {
  if (!samples || !bounds) return;
  const w = canvas.width;
  const h = canvas.height;
  const ratio = w / (canvas.clientWidth || w);
  const n = samples.length / 4;
  const pad = 24 * ratio;

  const scale = Math.min(
    (w - 2 * pad) / (bounds.maxX - bounds.minX || 1),
    (h - 2 * pad) / (bounds.maxY - bounds.minY || 1)
  );
  const px = (x) => pad + (x - bounds.minX) * scale;
  // Y is flipped so north is up, as in the in-game overview.
  const py = (y) => h - pad - (y - bounds.minY) * scale;

  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--muted");
  ctx.lineWidth = ratio;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = px(samples[i * 4 + 1]), y = py(samples[i * 4 + 2]);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();

  const j = index * 4;
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent");
  ctx.beginPath();
  ctx.arc(px(samples[j + 1]), py(samples[j + 2]), 6 * ratio, 0, Math.PI * 2);
  ctx.fill();

  status.textContent = `t=${samples[j].toFixed(2)}s  x=${samples[j + 1].toFixed(0)}  y=${samples[j + 2].toFixed(0)}  (${index + 1}/${n})`;
}

document.getElementById("file").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const id = ++loadId;
  try {
    const wasm = await loadWasm();
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (id !== loadId) return;

    const ptr = wasm.alloc(bytes.length);
    new Uint8Array(wasm.memory.buffer, ptr, bytes.length).set(bytes);
    const count = wasm.parse_origins(ptr, bytes.length);
    wasm.dealloc(ptr, bytes.length);
    if (id !== loadId) return;

    if (count < 0) {
      clearView();
      status.textContent = "Não é um demo GoldSrc válido.";
      return;
    }
    if (count === 0) {
      clearView();
      status.textContent = "Demo válido, mas sem posições do gravador.";
      return;
    }
    // Copy out: the view detaches if memory grows later.
    samples = new Float32Array(wasm.memory.buffer, wasm.samples_ptr(), count * 4).slice();
    bounds = boundsOf(samples);
    scrub.max = count - 1;
    scrub.value = 0;
    scrub.disabled = false;
    resizeCanvas();
    draw(0);
  } catch (err) {
    if (id !== loadId) return;
    clearView();
    status.textContent = `Falha ao carregar o demo: ${err.message}`;
  }
});

scrub.addEventListener("input", () => {
  if (samples) draw(Number(scrub.value));
});

window.addEventListener("resize", () => {
  if (!resizeCanvas()) return;
  if (samples) draw(Number(scrub.value));
  else ctx.clearRect(0, 0, canvas.width, canvas.height);
});
