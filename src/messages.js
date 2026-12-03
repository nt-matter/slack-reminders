const { remindersList } = require('../data/remindersList')
const { handlers } = require('../data/handlers')
const { getAge, getDaysSince, isToday } = require('./dates')
const { randomFunFact } = require('./funFacts')

const templates = {
	bot: ({ age, years }) => `📆 <!everyone>: Un día como hoy hace ${age} ${years} cobraba vida el *EpicBot* 🤖!! 🍰⌛`,
	epicdevs: ({ age, years }) =>
		`📆 <!everyone>: Hoy se cumplen ${age} ${years} desde que arrancó este viaje en *EpicDevs*!! 🎉🍰⌛`,
	// The age is never said: the fun fact hints at it instead.
	birthday: ({ day, handle, days, random }) =>
		`📆 <!everyone>: Hoy *${day}* es el cumple de <${handle}>!! 🥳🎉🎂\n${randomFunFact(days, random)}`,
	anniversary: ({ age, years, day, handle }) =>
		`📆 <!everyone>: Un *${day}* como hoy, hace ${age} ${years}, comenzaba el viaje de <${handle}> en *EpicDevs*!! 💼🚀`,
}

const needsHandle = new Set(['birthday', 'anniversary'])

// Builds today's messages without sending anything. Pure apart from the logs.
exports.buildMessages = (today = new Date(), random = Math.random) => {
	const day = today.toLocaleDateString('es-AR', { month: 'long', day: 'numeric' })
	const messages = []

	for (const reminder of remindersList.filter(({ date }) => isToday(date, today))) {
		const { type, name, date } = reminder
		const template = templates[type]
		const handle = handlers[name]
		const age = getAge(date, today)

		if (!template) {
			console.warn('Skipping reminder with unknown type:', reminder)
			continue
		}

		if (needsHandle.has(type) && !handle) {
			console.warn('Skipping reminder with no Slack handle:', reminder)
			continue
		}

		if (!(age > 0)) continue

		const years = age === 1 ? 'año' : 'años'
		const days = getDaysSince(date, today)

		messages.push(template({ age, years, day, handle, days, random }))
	}

	return messages
}
