const DAY_MS = 24 * 60 * 60 * 1000

// Parses "dd/mm/yyyy" (or "dd-mm-yyyy") into { d, m, y }. Returns null if invalid.
function parseDate(dateString) {
	const [d, m, y] = String(dateString).split(/[/-]/).map(Number)
	const date = new Date(Date.UTC(y, m - 1, d))

	if (isNaN(date.getTime()) || date.getUTCDate() !== d || date.getUTCMonth() !== m - 1) return null

	return { d, m, y }
}

const isLeapYear = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0

// True if the day and month match today. 29/02 fires on 28/02 in non-leap years.
exports.isToday = (dateString, today) => {
	const date = parseDate(dateString)
	if (!date) return false

	const month = today.getMonth() + 1
	const day = today.getDate()

	if (date.m === 2 && date.d === 29 && !isLeapYear(today.getFullYear())) return month === 2 && day === 28

	return date.m === month && date.d === day
}

// Whole years since the date. Only meant for the anniversary day itself.
exports.getAge = (dateString, today) => {
	const date = parseDate(dateString)

	return date ? today.getFullYear() - date.y : NaN
}

// Exact days between the date and today, using UTC to dodge daylight saving jumps.
exports.getDaysSince = (dateString, today) => {
	const date = parseDate(dateString)
	if (!date) return NaN

	const start = Date.UTC(date.y, date.m - 1, date.d)
	const end = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())

	return Math.round((end - start) / DAY_MS)
}
