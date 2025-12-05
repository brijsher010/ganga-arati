const fs = require('fs');
const path = require('path');

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// Create log file path
const logFilePath = path.join(logsDir, 'app.log');

// Function to write to file
const writeToFile = (message) => {
  const timestamp = new Date().toLocaleString();
  const logMessage = `[${timestamp}] ${message}\n`;
  
  fs.appendFileSync(logFilePath, logMessage);
};

// Function to get colored console output
const getColoredLog = (message, color = 'reset') => {
  const colors = {
    reset: '\x1b[0m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m',
  };
  return `${colors[color]}${message}${colors.reset}`;
};

// Main logger object
const logger = {
  info: (message) => {
    console.log(getColoredLog(message, 'blue'));
    writeToFile(`[INFO] ${message}`);
  },

  success: (message) => {
    console.log(getColoredLog(message, 'green'));
    writeToFile(`[SUCCESS] ${message}`);
  },

  error: (message) => {
    console.log(getColoredLog(message, 'red'));
    writeToFile(`[ERROR] ${message}`);
  },

  warn: (message) => {
    console.log(getColoredLog(message, 'yellow'));
    writeToFile(`[WARN] ${message}`);
  },

  debug: (message) => {
    console.log(getColoredLog(message, 'cyan'));
    writeToFile(`[DEBUG] ${message}`);
  },

  // Function to get all logs from file
  getLogs: () => {
    try {
      if (fs.existsSync(logFilePath)) {
        return fs.readFileSync(logFilePath, 'utf-8');
      }
      return 'No logs found';
    } catch (error) {
      return `Error reading logs: ${error.message}`;
    }
  },

  // Function to clear log file
  clearLogs: () => {
    try {
      fs.writeFileSync(logFilePath, '');
      console.log('✅ Logs cleared');
    } catch (error) {
      console.log('❌ Error clearing logs:', error.message);
    }
  },
};

module.exports = logger;
