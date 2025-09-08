const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");

class EmailService {
  constructor() {
    this.client = new SESClient({ region: process.env.REGION });
  }

  async sendEmail(to, subject, body) {
    const params = {
      Source: process.env.SOURCE_EMAIL, // correo verificado en SES
      Destination: { ToAddresses: [to] },
      Message: {
        Subject: { Data: subject },
        Body: { Text: { Data: body } },
      },
    };

    const result = await this.client.send(new SendEmailCommand(params));
    console.log("Correo enviado:", result.MessageId);
    return result;
  }
}

module.exports = { EmailService };
