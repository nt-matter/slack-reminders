// Absurd ways to measure how long someone has been alive.
// Each fact gets the exact days lived and returns a phrase that reads after an intro.
// Biological numbers are averages, so those phrases hedge with "unas" or "más o menos".

const DAYS_PER_YEAR = 365.2425
const MINUTES_PER_DAY = 24 * 60
const SECONDS_PER_DAY = MINUTES_PER_DAY * 60

const intros = [
	'Dato inútil del día:',
	'Para ponerlo en perspectiva:',
	'Dicho de otra forma:',
	'Su edad, en unidades más útiles:',
	'Hagamos cuentas:',
	'Traducido a la ciencia:',
	'Según cálculos que nadie pidió,',
	'En otras palabras:',
	'O sea,',
	'Para que se entienda bien:',
]

// Same separators as es-AR ("1.234,5"), but de-DE also groups 4-digit numbers,
// which es-AR skips. useGrouping: 'always' would fix that, but not on Node 18 (Netlify).
function formatNumber(n, decimals = 0) {
	return n.toLocaleString('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: decimals })
}

// Rounds to a sensible precision so big numbers don't pretend to be exact.
function amount(n) {
	if (n >= 1e9) {
		const billions = formatNumber(n / 1e9, n >= 1e10 ? 0 : 1)
		return billions === '1' ? 'mil millones de' : `${billions} mil millones de`
	}
	if (n >= 1e6) {
		const millions = formatNumber(n / 1e6, n >= 1e7 ? 0 : 1)
		return millions === '1' ? '1 millón de' : `${millions} millones de`
	}
	if (n >= 100) return formatNumber(Math.round(n))
	if (n >= 10) return formatNumber(n)

	return formatNumber(n, 1)
}

const percent = (fraction) => `${formatNumber(fraction * 100, fraction < 0.1 ? 1 : 0)}%`

const years = (days) => days / DAYS_PER_YEAR

const facts = [
	// Bichos
	(days) => `ya vivió unas ${amount(days / 21)} vidas de mariposa adulta 🦋`,
	(days) => `le alcanzó para unas ${amount(days)} vidas completas de efímera, esos bichos que viven un día 🪰`,
	(days) => `vio pasar unas ${amount(days / 10)} generaciones de moscas de la fruta 🍌`,
	(days) => `ya vivió unas ${amount(days / (2.5 * DAYS_PER_YEAR))} vidas de hámster 🐹`,
	(days) => `en ese tiempo entran unos ${amount(days / 645)} embarazos de elefanta, uno atrás del otro 🐘`,
	(days) => `va por el ${percent(years(days) / 150)} de una vida larga de tortuga de Galápagos 🐢`,

	// Espacio
	(days) => `en Marte estaría cumpliendo ${amount(days / 686.98)} años 🔴`,
	(days) => `en Mercurio ya tendría ${amount(days / 87.97)} años, y en Venus vivió apenas ${amount(days / 243.02)} días (allá un día dura más que un año) 🪐`,
	(days) => `en Plutón todavía no cumplió ni el primer año: va por el ${percent(days / 90560)} 🥶`,
	(days) => `completó el ${percent(years(days) / 76)} de una vuelta del cometa Halley ☄️`,
	(days) => `si hubiera vivido en la Estación Espacial, ya le habría dado ${amount((days * MINUTES_PER_DAY) / 92.7)} vueltas a la Tierra 🛰️`,
	(days) => `ya recorrió ${amount((days * 2.572e6 * 1000) / 105)} canchas de fútbol dando vueltas alrededor del Sol 🏟️`,
	(days) => `vio girar la Tierra ${amount(days)} veces y todavía no se mareó 🌍`,
	(days) => `desde que nació, la Luna se alejó ${amount(years(days) * 3.8)} centímetros de la Tierra. No es personal 🌙`,
	(days) => `desde que nació, Sudamérica y África se alejaron unos ${amount(years(days) * 3.5)} centímetros 🌎`,

	// Cuerpo
	(days) => `su corazón latió más o menos ${amount(days * MINUTES_PER_DAY * 70)} veces ❤️`,
	(days) => `si nunca se hubiera cortado el pelo, tendría unos ${amount(years(days) * 0.15)} metros: un ${percent((years(days) * 0.15) / 67.5)} del Obelisco 💇`,
	(days) => `ya parpadeó más o menos ${amount(days * 16 * 60 * 15)} veces 👀`,

	// Cultura general
	(days) => `le daba el tiempo para ver ${amount((days * MINUTES_PER_DAY) / 22)} capítulos de Los Simpson seguidos 📺`,
	(days) => `podría haber escuchado Bohemian Rhapsody ${amount((days * SECONDS_PER_DAY) / 355)} veces seguidas 🎸`,
	(days) => `entran ${amount((days * MINUTES_PER_DAY) / 90)} partidos de fútbol sin alargue ⚽`,
	(days) => `le alcanzaba para hervir ${amount((days * MINUTES_PER_DAY) / 9)} paquetes de fideos al dente 🍝`,
	(days) => `ya pasaron ${amount(days * SECONDS_PER_DAY)} segundos. Este mensaje le gastó otros 5 ⏱️`,
]

const pick = (list, random) => list[Math.floor(random() * list.length)]

// Returns a random absurd comparison for someone who has lived `days` days.
exports.randomFunFact = (days, random = Math.random) => `${pick(intros, random)} ${pick(facts, random)(days)}`

exports.intros = intros
exports.facts = facts
