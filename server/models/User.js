import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 6, select: false },
    role: { type: String, enum: ["admin", "employee"], default: "employee" },
    phone: String,
    address: String,
    designation: String,
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      default: null,
    },
    joiningDate: Date,
    salary: {
      amount: { type: Number, default: 0 },
      month: String,
      updatedAt: Date,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_, result) => {
        delete result.password;
        return result;
      },
    },
  },
);

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
userSchema.methods.matchPassword = function matchPassword(password) {
  return bcrypt.compare(password, this.password);
};
export default mongoose.model("User", userSchema);
