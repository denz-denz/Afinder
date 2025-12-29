import mongoose from "mongoose";

const gymSchema = new mongoose.Schema(
  {
    gymId: {
      type: String,
      required: true,
      unique: true, // e.g. "tampines"
    },
    name: {
      type: String,
      required: true, // "Anytime Fitness Tampines"
    },
    lat: {
      type: Number,
      required: true,
    },
    lng: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Gym", gymSchema);