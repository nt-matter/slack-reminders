const { buildMessages } = require('./messages')
const { sendMessage } = require('./slack')

// Sends today's reminders to Slack.
exports.checkForReminders = async () => {
	for (const text of buildMessages()) {
		await sendMessage(text)
	}
}
