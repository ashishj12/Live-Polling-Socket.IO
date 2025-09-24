import mongoose from "mongoose";

const ResponseSchema = new mongoose.Schema({
  poll: { type: mongoose.Schema.Types.ObjectId, ref: "Poll" },
  questionIndex: Number,
  studentName: String,
  optionIndex: Number,
  createdAt: { type: Date, default: Date.now },
});

ResponseSchema.index(
  { poll: 1, questionIndex: 1, studentName: 1 },
  { unique: false }
);

const Response = mongoose.model("Response", ResponseSchema);
export default Response;