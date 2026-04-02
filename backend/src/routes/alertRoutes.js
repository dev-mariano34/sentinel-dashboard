import express from "express";
import {
  createAlert,
  getAlerts,
  deleteAlert,
  getStats
} from "../controllers/alertController.js";

const router = express.Router();

router.get("/stats", getStats);       // GET  /api/alerts/stats
router.get("/",      getAlerts);      // GET  /api/alerts?page=1&limit=20&severity=high
router.post("/",     createAlert);    // POST /api/alerts
router.delete("/:id", deleteAlert);   // DELETE /api/alerts/:id

export default router;
