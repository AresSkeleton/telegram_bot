const instructions = {
    Reset: "\x1b[0m",

    Bright: "\x1b[1m",
    Dim: "\x1b[2m",
    Underscore: "\x1b[4m",
    Blink: "\x1b[5m",
    Reverse: "\x1b[7m",
    Hidden: "\x1b[8m",

    FgBlack: "\x1b[30m",
    FgRed: "\x1b[31m",
    FgGreen: "\x1b[32m",
    FgYellow: "\x1b[33m",
    FgBlue: "\x1b[34m",
    FgMagenta: "\x1b[35m",
    FgCyan: "\x1b[36m",
    FgWhite: "\x1b[37m",

    BgBlack: "\x1b[40m",
    BgRed: "\x1b[41m",
    BgGreen: "\x1b[42m",
    BgYellow: "\x1b[43m",
    BgBlue: "\x1b[44m",
    BgMagenta: "\x1b[45m",
    BgCyan: "\x1b[46m",
    BgWhite: "\x1b[47m",
};
/**
 * Colorize text in console
 * @module AppColorLog
 */
const AppColorLog = {
    /**
     * Printing red text
     * @access public
     * @example
     * import AppColorLog from '../core/AppColorLog.js';
     * AppColorLog.catch("test", "test2");
     */
    catch(...args) {
        const msg = Object.values(args).join(" ");
        console.log(`${instructions.FgRed}${msg}${instructions.Reset}`);
    },

    /**
     * Printing white text on red background
     * @access public
     * @example
     * import AppColorLog from '../core/AppColorLog.js';
     * AppColorLog.error("test", "test2");
     */
    error(...args) {
        const msg = Object.values(args).join(" ");
        console.log(`${instructions.BgRed}${msg}${instructions.Reset}`);
    },

    /**
     * Printing black text on blue background
     * @access public
     * @example
     * import AppColorLog from '../core/AppColorLog.js';
     * AppColorLog.info("test", "test2");
     */
    info(...args) {
        const msg = Object.values(args).join(" ");
        console.log(`${instructions.BgCyan}${instructions.FgBlack}${msg}${instructions.Reset}`);
    },

    /**
     * Printing black text on green background
     * @access public
     * @example
     * import AppColorLog from '../core/AppColorLog.js';
     * AppColorLog.success("test", "test2");
     */
    success(...args) {
        const msg = Object.values(args).join(" ");
        console.log(`${instructions.BgGreen}${instructions.FgBlack}${msg}${instructions.Reset}`);
    },

    /**
     * Printing black text on yellow background
     * @access public
     * @example
     * import AppColorLog from '../core/AppColorLog.js';
     * AppColorLog.warning("test", "test2");
     */
    warning(...args) {
        const msg = Object.values(args).join(" ");
        console.log(`${instructions.BgYellow}${instructions.FgBlack}${msg}${instructions.Reset}`);
    },
};

export default AppColorLog;
