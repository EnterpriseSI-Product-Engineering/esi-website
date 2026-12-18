import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    password: { type: String, required: true }, // scrypt "salt:hash"
    refreshHash: String, // sha256 of the live refresh token: one session per user
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
