const cluster = require("cluster");

const { worker } = require("./threads/worker");
const { master } = require("./threads/master");

const AppColorLog = require("./core/AppColorLog");
const LocalLogs = require("./core/LocalLogs");

LocalLogs("WORK", "start server");

process.on("uncaughtException", (err) => {
    console.error(err);
});

process.on("unhandledRejection", (err, promise) => {
    console.error("!!!!!unhandledRejection - ", err);
});

if (process.env.FLAG_ENV === "pm2") {
    AppColorLog.info("MAIN::Project started with PM2");

    worker();
} else if (cluster.isMaster) {
    AppColorLog.info("MAIN::Project started with - Master");

    master();
} else {
    AppColorLog.info("MAIN::Project started with CLUSTER - Worker");

    worker();
}
