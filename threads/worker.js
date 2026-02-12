import cluster from "cluster";

// import { createDbs } from "../core/Db";
import { initBot } from "../core/BotLaunch.js";
// import { initGlobalVariables } from "../core/Global";

import AppColorLog from "../core/AppColorLog.js";

const startWorkDbInThread = async () => {
    try {
        // await createDbs();
        // await initGlobalVariables();
        // await initApi();
        await initBot();
    } catch (err) {
        AppColorLog.error(err.stack);
    }
};

const worker = () => {
    AppColorLog.info(`Worker: pid - ${process.pid}, id - ${cluster.worker.id}`);

    startWorkDbInThread();
};

export { worker, startWorkDbInThread };
