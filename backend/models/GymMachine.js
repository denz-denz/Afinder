import mongoose from "mongoose";

const gymMachineSchema = new mongoose.Schema(
  {
    gymId: {
      type: String,
      required: true,
    },
    machineId: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["HAS", "DOESNT_HAVE", "UNKNOWN"],
      default: "UNKNOWN",
    },
    lastVerifiedAt: {
      type: Date,
      default: Date.now,
    },
    verificationCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// One record per (gymId, machineId)
gymMachineSchema.index({ gymId: 1, machineId: 1 }, { unique: true });

export default mongoose.model("GymMachine", gymMachineSchema);