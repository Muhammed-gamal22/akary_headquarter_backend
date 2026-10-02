const app = require("../app");
const connectDB = require("../utils/db");
require("dotenv").config({
    path: "./config.env"
});

const handler = async (req, res) => {
    await connectDB(); console.log(process.env.COMPANY_DASHBOARD_URL)

    return app(req, res);
};

module.exports = handler; 