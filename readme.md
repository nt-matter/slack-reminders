# EpicDevs Slack Reminders

Custom integration for EpicDevs internal slack reminders

![gatito](https://media.giphy.com/media/fQZX2aoRC1Tqw/giphy.gif)

## Cómo funciona

- `data/remindersList.js`: fechas (`dd/mm/yyyy`) de cumpleaños (`birthday`), aniversarios en EpicDevs (`anniversary`) y extras (`bot`, `epicdevs`).
- `data/handlers.js`: handle de Slack de cada persona.
- `netlify/functions/dailyReminders.js`: corre todos los días a las 11:00 UTC (`netlify.toml`) y manda los mensajes al webhook.
- `src/funFacts.js`: comparaciones absurdas que se suman, al azar, a los cumpleaños.

## Node

Node 24, fijado en `.nvmrc`. Netlify usa esa versión para el build y las funciones.

## Probar sin mandar nada

```sh
npm run preview            # mensajes de hoy
npm run preview 17/06      # mensajes de una fecha
npm test
```

`npm run preview` nunca toca Slack. Para mandar al canal de prueba, usar `netlify dev` con `SLACK_TEST_WEBHOOK_URL` en `.env`.
