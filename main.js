import cluster from "cluster";

import { worker } from "./threads/worker.js";
import { master } from "./threads/master.js";

import AppColorLog from "./core/AppColorLog.js";
// import LocalLogs from "./core/LocalLogs.js";

// LocalLogs("WORK", "start server");

process.on("uncaughtException", (err) => {
    console.error(err);
});

process.on("unhandledRejection", (err) => {
    console.error("!!!!!unhandledRejection - ", err);
});

if (process.env.FLAG_ENV === "pm2") {
    AppColorLog.info("MAIN::Project started with PM2");

    worker();
} else if (cluster.isPrimary) {
    AppColorLog.info("MAIN::Project started with - Master");

    master();
} else {
    AppColorLog.info("MAIN::Project started with CLUSTER - Worker");

    worker();
}
