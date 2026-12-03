const test = require('node:test')
const assert = require('node:assert')
const { facts, intros, randomFunFact } = require('../src/funFacts')

const DAYS_PER_YEAR = 365.2425

test('every fact renders cleanly for ages 18 to 90', () => {
	for (let age = 18; age <= 90; age++) {
		const days = Math.round(age * DAYS_PER_YEAR)

		for (const fact of facts) {
			const text = fact(days)
			assert.doesNotMatch(text, /NaN|undefined|Infinity/, text)
			assert.doesNotMatch(text, /[<>&*_]/, `Slack formatting characters in: ${text}`)
			assert.doesNotMatch(text, /(^|[^\d,.])1 \w+s\b/, `Plural after 1 in: ${text}`)
			assert.doesNotMatch(text, /(^|[^\d,.])1 mil millones/, `"1 mil millones" in: ${text}`)
			assert.doesNotMatch(text, new RegExp(`(^|[^\\d,.])${age}([^\\d,.]|$)`), `Age ${age} given away in: ${text}`)
		}
	}
})

test('intros never use Slack formatting characters', () => {
	for (const intro of intros) assert.doesNotMatch(intro, /[<>&*_]/)
})

test('randomFunFact combines an intro and a fact', () => {
	const text = randomFunFact(15340, () => 0)
	assert.ok(text.startsWith(intros[0]))
	assert.ok(text.endsWith(facts[0](15340)))
})

test('numbers use Spanish separators, also with 4 digits', () => {
	assert.match(facts[2](15340), /1\.534 generaciones/)
	assert.match(facts[15](15340), /1,5 mil millones/)
})
