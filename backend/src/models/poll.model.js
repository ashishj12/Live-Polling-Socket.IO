import mongoose from "mongoose";
import Question from "./question.model.js";

const PollSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },
    questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
      },
    ],
    currentQuestionIndex: { type: Number, default: -1 },
    participants: [{ name: String, socketId: String }],
    history: [
      {
        questionId: { type: mongoose.Schema.Types.ObjectId },
        results: { type: mongoose.Schema.Types.Mixed },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Poll", PollSchema);
