/**
 * 8-bit звук через Web Audio API (чистая функция для воспроизведения).
 */

let audioCtx = null

const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

/**
 * Воспроизводит короткий 8-bit beep (square wave).
 * @param {number} frequency - частота в Гц (по умолчанию 440)
 * @param {number} duration - длительность в мс (по умолчанию 80)
 */
export const play8bitBeep = (frequency = 440, duration = 80) => {
  try {
    const ctx = getAudioContext()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = 'square'
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.8, ctx.currentTime + duration / 1000)

    gainNode.gain.setValueAtTime(0.15, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration / 1000)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + duration / 1000)
  } catch (_) {
    /* Audio недоступен */
  }
}
