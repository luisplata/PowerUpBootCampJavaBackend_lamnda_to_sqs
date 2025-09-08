const { EmailService } = require("../services/emailService");

class EmailFacade {
  constructor() {
    this.emailService = new EmailService();
  }

  async sendEmail(to, subject, body) {
    return this.emailService.sendEmail(to, subject, body);
  }
}

const emailFacade = new EmailFacade();

module.exports = { emailFacade };
