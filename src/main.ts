import './style.css'
import { generateQR } from "modqr";

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) {
  throw new Error('Missing #app')
}

/*
const heading = document.createElement('h1')
heading.textContent = greet(import.meta.env.VITE_APP_TITLE)
app.replaceChildren(heading)
*/

const canvas = document.getElementById("pixel-canvas") as HTMLCanvasElement;
const qr = generateQR("Hello Pixel World", {
  renderer: "canvas",
  style: "pixel", // Key point: directly use pixel style
  size: 300,
  foreground: "#000000",
  background: "#ffffff",
});

// Draw to canvas
qr.drawCanvas?.(canvas);