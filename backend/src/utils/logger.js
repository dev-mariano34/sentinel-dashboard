export const logEvent = (event) => {
  const log = {
    timestamp: new Date().toISOString(),
    source: event.source,
    severity: event.severity,
    message: event.message
  };

  console.log("📊 SIEM LOG:", JSON.stringify(log, null, 2));
};