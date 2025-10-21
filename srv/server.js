const cds = require('@sap/cds');

cds.on('bootstrap', app => {
    // Optional: express middleware
    console.log("CAP server bootstrapping...");
});

cds.on('served', () => {
    console.log("EmployeeService is now available at /employee-service");
});

module.exports = cds.server;
