import express from "express";
import GymMachine from "../models/GymMachine.js";

const router = express.Router();

//for users to report the presence of a machine at a specific gym
router.post("/api/reports/machine", async (req, res) => {
    const { gymId, machineId, status } = req.body;
  
    const record = await GymMachine.findOneAndUpdate(
      { gymId, machineId },
      {
        $set: { status, lastVerifiedAt: new Date() },
        $inc: { verificationCount: 1 },
      },
      { upsert: true, new: true }
    );
  
    res.json({ ok: true, record });
  });

export default router;