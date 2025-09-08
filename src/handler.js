const { processSqsEvent } = require("./controllers/emailController");

exports.readSqsToEmail = async (event) => {
  try {
    return await processSqsEvent(event);
  } catch (error) {
    console.error("Error en Lambda Handler:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Error interno en Lambda" }),
    };
  }
};
