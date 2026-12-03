import './style.css'
import { generateQR } from 'modqr'

function getElement<T extends HTMLElement>(selector: string): T {
  const el = document.querySelector<T>(selector)
  if (!el) {
    throw new Error(`Missing required element: ${selector}`)
  }
  return el
}

const canvas = getElement<HTMLCanvasElement>('#pixel-canvas')
const valueEl = getElement<HTMLParagraphElement>('#qr-value')
const button = getElement<HTMLButtonElement>('#regenerate')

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
