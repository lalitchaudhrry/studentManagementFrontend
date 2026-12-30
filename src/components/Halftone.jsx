import { useEffect, useRef } from "react";

/*
  Draws a picture as printed dots: the darker the spot, the bigger the dot.

  1. Shrink the picture so that one pixel stands for one dot.
  2. Read how dark each pixel is.
  3. Draw a black circle of that size on a white cut-out of the picture.

  scene="books" shows the cap on a stack of books, scene="404" puts it on the number.
  When `toss` changes, the cap is thrown in the air.
*/
const VIEW = { books: { w: 1000, h: 1090 }, 404: { w: 1000, h: 640 } };
const CAP_CENTER = { x: 490, y: 320 }; // middle of the cap inside cap.webp

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

const newCanvas = (w, h) => {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w));
  canvas.height = Math.max(1, Math.round(h));
  return canvas;
};

// The same shape as the picture, filled with white
const whiteCutOut = (image) => {
  const canvas = newCanvas(image.width, image.height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(image, 0, 0);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
};

const numberPicture = () => {
  const canvas = newCanvas(1000, 640);
  const ctx = canvas.getContext("2d");
  const shade = ctx.createLinearGradient(0, 200, 0, 640);
  shade.addColorStop(0, "#000");
  shade.addColorStop(1, "#999");
  ctx.fillStyle = shade;
  ctx.font = '500px "Rozha One", serif';
  ctx.textAlign = "center";
  ctx.fillText("404", 500, 610);
  return canvas;
};

const clamp = (n) => Math.min(1, Math.max(0, n));

// Where the cap is, `t` seconds after it was dropped or tossed
const dropHeight = (t) => {
  if (t < 0.45) return -700 * (1 - (t / 0.45) ** 2);
  if (t < 0.75) return -50 * Math.sin(((t - 0.45) / 0.3) * Math.PI);
  return 0;
};
const tossHeight = (t) => -230 * Math.sin(clamp(t / 0.9) * Math.PI);

export default function Halftone({ scene = "books", toss = 0, className = "" }) {
  const canvasRef = useRef(null);
  const tossRef = useRef(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const view = VIEW[scene];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stopped = false;
    let frame = 0;
    let layers = null;
    let motion = { kind: "drop", start: 0 };
    let pointer = null;

    const draw = (now) => {
      frame = 0;
      if (stopped || !layers || !canvas.width) return;

      const t = still ? 99 : (now - motion.start) / 1000;
      const grow = motion.kind === "drop" ? t / 0.8 : 1;
      const capY = motion.kind === "drop" ? dropHeight(t) : tossHeight(t);
      const capTurn = motion.kind === "toss" ? clamp(t / 0.9) * Math.PI * 2 : 0;

      const scale = canvas.width / view.w;
      const gap = view.w / Math.round(Math.max(80, Math.min(130, canvas.clientWidth / 4)));
      const cols = Math.ceil(view.w / gap);
      const rows = Math.ceil(view.h / gap);

      // Paints both layers, on the screen (as white shapes) or on the tiny canvas
      const paint = (target, zoom, base, cap) => {
        target.setTransform(zoom, 0, 0, zoom, 0, 0);
        target.drawImage(base, 0, layers.baseY, 1000, base.height * (1000 / base.width));
        target.translate(CAP_CENTER.x + layers.capX, CAP_CENTER.y + layers.capY + capY);
        target.rotate(capTurn + layers.capTilt);
        target.scale(layers.capSize, layers.capSize);
        target.drawImage(cap, -CAP_CENTER.x, -CAP_CENTER.y, 1000, 1050);
        target.setTransform(1, 0, 0, 1, 0, 0);
      };

      const tiny = newCanvas(cols, rows);
      const tinyCtx = tiny.getContext("2d", { willReadFrequently: true });
      tinyCtx.imageSmoothingQuality = "high";
      paint(tinyCtx, 1 / gap, layers.base, layers.cap);
      const pixels = tinyCtx.getImageData(0, 0, cols, rows).data;

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      paint(ctx, scale, layers.baseWhite, layers.capWhite);

      ctx.globalCompositeOperation = "source-atop"; // keep dots inside the white shapes
      ctx.fillStyle = "#000";
      ctx.beginPath();
      for (let row = 0; row < rows; row++) {
        for (let col = row % 2; col < cols; col += 2) {
          const i = (row * cols + col) * 4;
          if (pixels[i + 3] < 20) continue;
          const dark = 1 - pixels[i] / 255;
          const x = (col + 0.5) * gap;
          const y = (row + 0.5) * gap;
          let size = 1.12 * dark ** 0.8;
          size *= clamp(grow * 2 - (1 - row / rows)); // grows from the bottom up
          if (pointer) {
            const near = clamp(1 - Math.hypot(x - pointer.x, y - pointer.y) / 170);
            size *= 1 - 0.65 * near;
          }
          if (size < 0.08) continue;
          ctx.moveTo((x + size * gap) * scale, y * scale);
          ctx.arc(x * scale, y * scale, size * gap * scale, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      if (t < 1) requestDraw(); // keep going only while something moves
    };

    const requestDraw = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const sharp = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * sharp);
      canvas.height = Math.round((canvas.width * view.h) / view.w);
      requestDraw();
    };

    const onMove = (event) => {
      if (still || event.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      pointer = {
        x: ((event.clientX - box.left) / box.width) * view.w,
        y: ((event.clientY - box.top) / box.height) * view.h,
      };
      requestDraw();
    };
    const onLeave = () => {
      pointer = null;
      requestDraw();
    };

    tossRef.current = () => {
      motion = { kind: "toss", start: performance.now() };
      requestDraw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    Promise.all([
      loadImage("/cap.webp"),
      scene === "books"
        ? loadImage("/stack.webp")
        : document.fonts.load('500px "Rozha One"', "404").then(numberPicture),
    ])
      .then(([cap, base]) => {
        layers = {
          cap,
          base,
          capWhite: whiteCutOut(cap),
          baseWhite: whiteCutOut(base),
          ...(scene === "books"
            ? { baseY: 150, capX: 0, capY: 150, capSize: 1, capTilt: 0 }
            : { baseY: 0, capX: 20, capY: -165, capSize: 0.5, capTilt: 0.16 }),
        };
        motion = { kind: "drop", start: performance.now() };
        requestDraw();
      })
      .catch(() => {}); // the picture is decoration, the page works without it

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [scene]);

  useEffect(() => {
    if (toss > 0) tossRef.current();
  }, [toss]);

  const { w, h } = VIEW[scene];
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    />
  );
}
