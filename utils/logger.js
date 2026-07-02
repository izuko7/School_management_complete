// Gestion des logs

const logger = {
    info: (message) => {
        console.log(`[INFO] ${new Date().toLocaleTimeString()} - ${message}`);
    },

    sucess: (message) => {
        console.log(`[SUCESS] ${new Date().toLocaleTimeString()} - ${message}`)
    },

    error: (message) => {
        console.log(`[ERROR] ${new Date().toLocaleTimeString()} - ${message}`)
    },

    warn: (message) => {
        console.log(`[WARN] ${new Date().toLocaleTimeString()} - ${message}`)
    }
};


export default logger;