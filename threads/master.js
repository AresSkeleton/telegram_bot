import os from "os";
import cluster from "cluster";

import { startWorkDbInThread } from "./worker.js";

import { cpu, mode } from "../config/system.js";
import AppColorLog from "../core/AppColorLog.js";

const readConfig = () => {
    let numberOfThreads = 1;
    const cpuSetting = cpu || 1;
    const numCPUs = os.cpus().length;

    if (cpuSetting > numCPUs) {
        numberOfThreads = numCPUs;
    } else if (cpuSetting < 0) {
        numberOfThreads = numCPUs + cpuSetting;
    } else {
        numberOfThreads = cpuSetting;
    }

    return numberOfThreads < 1 ? 1 : numberOfThreads;
};

const master = () => {
    let cpus = readConfig();

    if (mode === "cluster") {
        AppColorLog.warning(`MASTER start ${process.pid}`);
        if (cpus > 1) {
            for (let i = 0; i < cpus; i++) {
                cluster.fork();
            }

            cluster.on("exit", (worker) => {
                AppColorLog.warning(`Worker ${worker.process.pid} died`);
                cluster.fork();
            });
        } else {
            cpus = 1;
            startWorkDbInThread();
        }
    } else {
        cpus = 1;
        startWorkDbInThread();
    }

    AppColorLog.info("masterJs:::mode: ", mode ? mode : "SINGLE THREAD");
    AppColorLog.info("masterJs::cpus active: ", cpus);
};

export { master };
