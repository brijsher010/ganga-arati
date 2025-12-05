/**
 * Client-side Logger
 * Logs को localStorage में save करता है ताकि console clear होने के बाद भी available रहें
 */

const MAX_LOGS = 500; // Maximum logs to keep in localStorage
const STORAGE_KEY = 'app_logs';

const clientLogger = {
  // Add log to localStorage
  addLog: (level, message) => {
    try {
      const timestamp = new Date().toLocaleString();
      const logEntry = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
      
      // Get existing logs
      let logs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      
      // Add new log
      logs.push(logEntry);
      
      // Keep only recent logs (prevent storage overflow)
      if (logs.length > MAX_LOGS) {
        logs = logs.slice(-MAX_LOGS);
      }
      
      // Save to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch (error) {
      console.error('Error saving log to localStorage:', error);
    }
  },

  // Log info message
  info: (message) => {
    console.log(`ℹ️ [INFO] ${message}`);
    clientLogger.addLog('info', message);
  },

  // Log success message
  success: (message) => {
    console.log(`✅ [SUCCESS] ${message}`);
    clientLogger.addLog('success', message);
  },

  // Log error message
  error: (message) => {
    console.error(`❌ [ERROR] ${message}`);
    clientLogger.addLog('error', message);
  },

  // Log debug message
  debug: (message) => {
    console.log(`🔍 [DEBUG] ${message}`);
    clientLogger.addLog('debug', message);
  },

  // Get all logs
  getAllLogs: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
      console.error('Error retrieving logs:', error);
      return [];
    }
  },

  // Get logs as formatted string
  getLogsFormatted: () => {
    const logs = clientLogger.getAllLogs();
    return logs.join('\n');
  },

  // Clear all logs
  clearLogs: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      console.log('✅ Logs cleared from localStorage');
    } catch (error) {
      console.error('Error clearing logs:', error);
    }
  },

  // Export logs as JSON file
  exportLogs: () => {
    const logs = clientLogger.getAllLogs();
    const dataStr = JSON.stringify(logs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `logs-${new Date().getTime()}.json`;
    link.click();
    console.log('✅ Logs exported');
  },

  // Print all logs to console
  printAll: () => {
    console.log('%c===== ALL LOGS =====', 'color: blue; font-weight: bold; font-size: 14px;');
    const logs = clientLogger.getAllLogs();
    logs.forEach((log) => {
      if (log.includes('[ERROR]')) {
        console.error(log);
      } else if (log.includes('[SUCCESS]')) {
        console.log('%c' + log, 'color: green;');
      } else if (log.includes('[DEBUG]')) {
        console.log('%c' + log, 'color: cyan;');
      } else {
        console.log(log);
      }
    });
    console.log('%c===== END LOGS =====', 'color: blue; font-weight: bold; font-size: 14px;');
  },
};

export default clientLogger;
