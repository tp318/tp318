import fs from 'fs'

// Mumbai
const LATITUDE = 19.076
const LONGITUDE = 72.8777
const TIMEZONE = 'Asia/Kolkata'

const emojis = {
  0: '☀️', 1: '🌤', 2: '⛅', 3: '☁️', 45: '🌫', 48: '🌫',
  51: '🌧', 53: '🌧', 55: '🌧', 56: '🌧', 57: '🌧',
  61: '🌧', 63: '🌧', 65: '🌧', 66: '🌧', 67: '🌧',
  71: '🌨', 73: '🌨', 75: '❄️', 77: '🌨',
  80: '🌦', 81: '🌦', 82: '🌧', 85: '🌨', 86: '❄️',
  95: '⛈', 96: '⛈', 99: '⛈',
}

// Bubble widths in px. Adjust these if you change the text in template.svg.
const widths = { w1: 150, w2: 395, w3: 372, w4: 370, w5: 315 }
const dayWidths = {
  Monday: 235, Tuesday: 235, Wednesday: 260, Thursday: 245,
  Friday: 220, Saturday: 245, Sunday: 230,
}

async function weather() {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&daily=temperature_2m_max,weather_code&timezone=${TIMEZONE}`
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const { daily } = await res.json()
    const degC = Math.round(daily.temperature_2m_max[0])
    const degF = Math.round((degC * 9) / 5 + 32)
    const emoji = emojis[daily.weather_code[0]] || '🌡'
    return [
      'I live in Mumbai, where it’s supposed to be',
      `${degC}° C (${degF}° F) and <tspan class="emoji">${emoji}</tspan> today.`,
    ]
  } catch (err) {
    console.warn('Weather unavailable:', err.message)
    return ['I live in Mumbai, where it’s usually', 'warm and humid.']
  }
}

const todayDay = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  timeZone: TIMEZONE,
}).format(new Date())

const [weather1, weather2] = await weather()
const values = {
  ...widths,
  w2: weather2.includes('today') ? widths.w2 : 310,
  weather1,
  weather2,
  todayDay,
  dayBubbleWidth: dayWidths[todayDay],
}

const svg = fs
  .readFileSync('template.svg', 'utf-8')
  .replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match)

fs.writeFileSync('chat.svg', svg)
console.log('Updated chat.svg')
