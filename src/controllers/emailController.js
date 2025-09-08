const { emailFacade } = require("../facades/emailFacade");

async function processSqsEvent(event) {
  console.log("Event recibido:", JSON.stringify(event, null, 2));

  for (const record of event.Records) {
    const body = JSON.parse(record.body);

    if (!body.to || !body.subject || !body.body) {
      console.warn("Mensaje inválido:", body);
      continue;
    }

    await emailFacade.sendEmail(body.to, body.subject, body.body);
  }

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Mensajes procesados correctamente" }),
  };
}

module.exports = { processSqsEvent };
