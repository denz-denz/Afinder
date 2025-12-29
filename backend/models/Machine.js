import mongoose from "mongoose";

const machineSchema = new mongoose.Schema(
  {
    machineId: {
      type: String,
      required: true,
      unique: true, // e.g. "life_fitness_lateral_raise"
    },
    brand: {
      type: String,
      required: true,
      enum: ["Life Fitness", "Precor", "Hammer Strength", "Panatta"],
    },
    name: {
      type: String,
      required: true, // e.g. "Lateral Raise"
    },
  },
  { timestamps: true }
);

export default mongoose.model("Machine", machineSchema);