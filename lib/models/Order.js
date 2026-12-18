import mongoose from "mongoose";

// A PAID order is the enrollment: user + course.
const OrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    course: { type: String, required: true },
    amount: { type: Number, required: true }, // INR, copied from programs.json at purchase time
    orderId: { type: String, required: true, unique: true },
    status: { type: String, enum: ["CREATED", "PAID"], default: "CREATED" },
    paidAt: Date,
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
