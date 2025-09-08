const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");

// Cliente SES configurado con la región de tu .env
const ses = new SESClient({ region: process.env.REGION });

module.exports.readSqsToEmail = async (event) => {
  try {
    // event.Records contiene los mensajes que vienen de la cola
    console.log("Event: ", JSON.stringify(event, null, 2));
    for (const record of event.Records) {
      const body = JSON.parse(record.body);

      const params = {
        Destination: {
          ToAddresses: [body.to], // destinatario
        },
        Message: {
          Body: {
            Text: {
              Data: body.message, // cuerpo en texto plano
            },
          },
          Subject: {
            Data: body.subject, // asunto
          },
        },
        Source: "luis_plata_11-4@hotmail.com", // correo verificado en SES
      };

      const command = new SendEmailCommand(params);
      await ses.send(command);

      console.log(`Correo enviado a ${body.to}`);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Correos enviados correctamente" }),
    };
  } catch (error) {
    console.error("Error enviando correo:", error);
    throw error;
  }
};
