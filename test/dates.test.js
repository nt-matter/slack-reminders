const test = require('node:test')
const assert = require('node:assert')
const { isToday, getAge, getDaysSince } = require('../src/dates')

test('isToday matches day and month only', () => {
	const today = new Date(2026, 11, 3)
	assert.equal(isToday('03/12/1984', today), true)
	assert.equal(isToday('04/12/1984', today), false)
	assert.equal(isToday('garbage', today), false)
})

test('29/02 birthdays fire on 28/02 in non-leap years', () => {
	assert.equal(isToday('29/02/1996', new Date(2027, 1, 28)), true)
	assert.equal(isToday('29/02/1996', new Date(2028, 1, 28)), false)
	assert.equal(isToday('29/02/1996', new Date(2028, 1, 29)), true)
})

test('getAge and getDaysSince', () => {
	const today = new Date(2026, 11, 3)
	assert.equal(getAge('03/12/1984', today), 42)
	assert.equal(getDaysSince('03/12/1984', today), 15340)
	assert.equal(getDaysSince('02/12/2026', today), 1)
})
