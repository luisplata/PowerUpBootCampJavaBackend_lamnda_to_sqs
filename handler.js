const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");

const ses = new SESClient({ region: process.env.REGION });

exports.readSqsToEmail = async (event) => {
  console.log("Event: ", JSON.stringify(event, null, 2));
  
  for (const record of event.Records) {
    const body = JSON.parse(record.body);

    try {
      const params = {
        Source: "luis_plata_11-4@hotmail.com", // debe estar verificado en SES
        Destination: {
          ToAddresses: [body.to], // destinatario del mensaje
        },
        Message: {
          Subject: { Data: body.subject },
          Body: {
            Text: { Data: body.body },
          },
        },
      };

      const result = await ses.send(new SendEmailCommand(params));
      console.log("Correo enviado:", result.MessageId);
    } catch (err) {
      console.error("Error enviando correo:", err);
    }
  }

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Mensajes procesados correctamente" }),
  };
};
