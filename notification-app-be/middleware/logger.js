const { Log, setToken } = require("../../logging-middleware");

// Load your access token once
setToken(process.env.ACCESS_TOKEN);

module.exports = Log;