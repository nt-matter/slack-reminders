// Webhooks come from the Incoming Webhooks app: https://epic-devs.slack.com/marketplace/A0F7XDUAZ-incoming-webhooks?tab=settings
// Netlify injects the env vars in production and `netlify dev` loads .env locally.
const webhookUrl = () =>
	process.env.CONTEXT === 'dev' ? process.env.SLACK_TEST_WEBHOOK_URL : process.env.SLACK_GENERAL_WEBHOOK_URL

// Sends a message to the Slack channel.
exports.sendMessage = async (text) => {
	console.log('--- Sending message ---')
	console.log(text)

	const url = webhookUrl()
	if (!url) return console.error('Missing Slack webhook URL for context:', process.env.CONTEXT)

	try {
		const res = await fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ text }),
		})

		if (!res.ok) console.error(`Slack answered ${res.status}: ${await res.text()}`)
	} catch (error) {
		console.error(error.message)
	}
}
