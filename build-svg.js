import fs from 'fs'

// Bubble widths in px. Adjust these if you change the text in template.svg.
const widths = { w1: 150, w2: 372, w3: 370, w4: 520, w5: 315 }
const dayWidths = {
  Monday: 235, Tuesday: 235, Wednesday: 260, Thursday: 245,
  Friday: 220, Saturday: 245, Sunday: 230,
}

const todayDay = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
}).format(new Date())

const values = {
  ...widths,
  todayDay,
  dayBubbleWidth: dayWidths[todayDay],
}

const svg = fs
  .readFileSync('template.svg', 'utf-8')
  .replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match)

fs.writeFileSync('chat.svg', svg)
fs.writeFileSync('profile.svg', svg)
console.log('Updated chat.svg')
