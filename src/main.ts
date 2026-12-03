import './style.css'
import { generateQR } from 'modqr'

const canvas = document.querySelector<HTMLCanvasElement>('#pixel-canvas')
const valueEl = document.querySelector<HTMLParagraphElement>('#qr-value')
const button = document.querySelector<HTMLButtonElement>('#regenerate')

if (!canvas || !valueEl || !button) {
  throw new Error('Missing required element')
}

function randomPayload(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function drawRandomQR(): void {
  const value = randomPayload()
  valueEl.textContent = value

  const qr = generateQR(value, {
    renderer: 'canvas',
    style: 'pixel', // Key point: directly use pixel style
    size: 300,
    foreground: '#000000',
    background: '#ffffff',
  })

  qr.drawCanvas?.(canvas)
}

button.addEventListener('click', drawRandomQR)

// Generate the first QR on page load
drawRandomQR()
