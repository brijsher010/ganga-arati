import React from 'react';
import { Container, Button, Card, Alert } from 'react-bootstrap';
import clientLogger from '../utils/clientLogger';

const ClientLogs = () => {
  const [logs, setLogs] = React.useState([]);

  React.useEffect(() => {
    // Refresh logs every 2 seconds
    const interval = setInterval(() => {
      setLogs(clientLogger.getAllLogs());
    }, 2000);

    // Initial load
    setLogs(clientLogger.getAllLogs());

    return () => clearInterval(interval);
  }, []);

  const handleExport = () => {
    clientLogger.exportLogs();
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all logs?')) {
      clientLogger.clearLogs();
      setLogs([]);
    }
  };

  const handlePrintAll = () => {
    clientLogger.printAll();
  };

  return (
    <Container className="mt-5 mb-5">
      <Card>
        <Card.Header className="bg-info text-white">
          <h3>📋 Client Logs (localStorage)</h3>
        </Card.Header>
        <Card.Body>
          <Alert variant="info">
            💾 These logs are stored in localStorage and persist across page refreshes!
          </Alert>

          <div className="mb-3">
            <Button variant="primary" onClick={handlePrintAll} className="me-2">
              🖨️ Print All in Console
            </Button>
            <Button variant="success" onClick={handleExport} className="me-2">
              📥 Export as JSON
            </Button>
            <Button variant="danger" onClick={handleClear}>
              🗑️ Clear Logs
            </Button>
          </div>

          <div
            style={{
              backgroundColor: '#1e1e1e',
              color: '#00ff00',
              padding: '15px',
              borderRadius: '5px',
              fontFamily: 'monospace',
              fontSize: '12px',
              maxHeight: '600px',
              overflowY: 'auto',
              border: '1px solid #333',
            }}
          >
            {logs.length === 0 ? (
              <div style={{ color: '#888' }}>No logs yet...</div>
            ) : (
              logs.map((log, index) => (
                <div
                  key={index}
                  style={{
                    color: log.includes('[ERROR]')
                      ? '#ff4444'
                      : log.includes('[SUCCESS]')
                      ? '#44ff44'
                      : log.includes('[DEBUG]')
                      ? '#44ddff'
                      : '#00ff00',
                  }}
                >
                  {log}
                </div>
              ))
            )}
          </div>

          <div className="mt-3">
            <small className="text-muted">
              Total Logs: {logs.length} | Last updated: {new Date().toLocaleTimeString()}
            </small>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ClientLogs;
