// Prints the messages for a date without sending anything to Slack.
// Usage: npm run preview [dd/mm/yyyy]   (defaults to today)
const { buildMessages } = require('../src/messages')

const [d, m, y] = (process.argv[2] || '').split(/[/-]/).map(Number)
const date = d && m ? new Date(y || new Date().getFullYear(), m - 1, d) : new Date()

const messages = buildMessages(date)

console.log(`Mensajes para ${date.toLocaleDateString('es-AR')}:\n`)
console.log(messages.length ? messages.join('\n\n') : '(ninguno)')
