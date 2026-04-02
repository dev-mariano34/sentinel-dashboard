import { analyzeAlertAI } from "./openaiService.js";
import { logEvent } from "../utils/logger.js";

export const processAlert = async (data) => {
  const { source, message } = data;

  const severity = await analyzeAlertAI(message);

  const event = {
    source,
    message,
    severity
  };

  logEvent(event);

  return event;
};