import pollModel from "../models/poll.model.js";
import questionModel from "../models/question.model.js";
import Response from "../models/Response.model.js";

// Create Poll for teacher
export const createPoll = async (req, res) => {
  try {
    const { title, questions } = req.body;
    const createdQuestions = await questionModel.insertMany(questions);
    const questionIds = createdQuestions.map((q) => q._id);

    const poll = new pollModel({
      title,
      teacher: req.user.id,
      questions: questionIds,
    });

    await poll.save();
    return res.status(201).json({
      message: "Poll created successfully.",
      poll,
      teacher: {
        id: req.user.id,
        email: req.user.email,
        name: req.user.name,
      },
    });
  } catch (error) {
    console.error(`Poll creation error: ${error.message}`);
    return res.status(500).json({ message: "Server error during poll creation" });
  }
};

// Get all polls created by teacher
export const getPolls = async (req, res) => {
  try {
    const polls = await pollModel
      .find({ teacher: req.user.id })
      .populate("questions")
      .sort({ createdAt: -1 });

    return res.status(200).json({ polls });
  } catch (error) {
    console.error(`Get polls error: ${error.message}`);
    return res.status(500).json({ message: "Server error fetching polls" });
  }
};

// Get a single poll by id with populated questions
export const getPollById = async (req, res) => {
  try {
    const pollId = req.params.id;
    const poll = await pollModel
      .findOne({ _id: pollId, teacher: req.user.id })
      .populate("questions");

    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }

    return res.status(200).json({ poll });
  } catch (error) {
    console.error(`Get poll by ID error: ${error.message}`);
    return res.status(500).json({ message: "Server error fetching poll" });
  }
};

// Update a poll title or questions
export const updatePoll = async (req, res) => {
  try {
    const pollId = req.params.id;
    const { title, questions } = req.body;

    const poll = await pollModel.findOne({ _id: pollId, teacher: req.user.id });
    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }

    // Update title if provided
    if (title) poll.title = title;

    // If questions are provided, delete old questions and insert new ones
    if (questions && Array.isArray(questions)) {
      // Delete old questions from DB
      await questionModel.deleteMany({ _id: { $in: poll.questions } });

      // Insert new questions and get their IDs
      const createdQuestions = await questionModel.insertMany(questions);
      poll.questions = createdQuestions.map((q) => q._id);
    }

    await poll.save();

    const updatedPoll = await pollModel.findById(poll._id).populate("questions");

    return res.status(200).json({
      message: "Poll updated successfully",
      poll: updatedPoll,
    });
  } catch (error) {
    console.error(`Update poll error: ${error.message}`);
    return res.status(500).json({ message: "Server error updating poll" });
  }
};

// Delete a poll and its associated questions
export const deletePoll = async (req, res) => {
  try {
    const pollId = req.params.id;

    const poll = await pollModel.findOne({ _id: pollId, teacher: req.user.id });
    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }

    // Delete associated questions
    await questionModel.deleteMany({ _id: { $in: poll.questions } });

    // Delete the poll itself
    await poll.deleteOne();

    return res.status(200).json({ message: "Poll deleted successfully" });
  } catch (error) {
    console.error(`Delete poll error: ${error.message}`);
    return res.status(500).json({ message: "Server error deleting poll" });
  }
};

//live polling results for teacher
// export const getLiveResults = async (req, res) => {
//   try {
//     const pollId = req.params.pollId;
//     const poll = await pollModel.findOne({ _id: pollId, teacher: req.user.id });

//     if (!poll) {
//       return res.status(404).json({ message: "Poll not found" });
//     }

//     const questionIndex = poll.currentQuestionIndex;

//     if (questionIndex === -1) {
//       return res.status(400).json({ message: "No question is currently active." });
//     }

//     const responses = await Response.find({
//       poll: pollId,
//       questionIndex,
//     });

//     // Group response counts per optionIndex
//     const results = {};
//     responses.forEach((res) => {
//       results[res.optionIndex] = (results[res.optionIndex] || 0) + 1;
//     });

//     return res.status(200).json({
//       questionIndex,
//       results,
//       totalResponses: responses.length,
//     });
//   } catch (error) {
//     console.error(`Live results error: ${error.message}`);
//     return res.status(500).json({ message: "Server error getting live results" });
//   }
// };


// //ask next questions
// export const askNextQuestion = async (req, res) => {
//   try {
//     const pollId = req.params.pollId;
//     const poll = await pollModel.findOne({ _id: pollId, teacher: req.user.id });

//     if (!poll) {
//       return res.status(404).json({ message: "Poll not found" });
//     }

//     const totalQuestions = poll.questions.length;
//     const currentIndex = poll.currentQuestionIndex;

//     // No question has been asked yet
//     if (currentIndex === -1) {
//       poll.currentQuestionIndex = 0;
//       await poll.save();
//       return res.status(200).json({ message: "First question activated", currentQuestionIndex: 0 });
//     }

//     // Wait for all participants to answer
//     const studentCount = poll.participants.length;
//     const responses = await Response.find({
//       poll: pollId,
//       questionIndex: currentIndex,
//     });

//     if (responses.length < studentCount) {
//       return res.status(400).json({
//         message: `Not all students have answered yet. (${responses.length}/${studentCount})`,
//       });
//     }

//     // Move to next question
//     if (currentIndex + 1 >= totalQuestions) {
//       return res.status(400).json({ message: "No more questions left." });
//     }

//     poll.currentQuestionIndex += 1;
//     await poll.save();

//     return res.status(200).json({
//       message: "Next question activated",
//       currentQuestionIndex: poll.currentQuestionIndex,
//     });
//   } catch (error) {
//     console.error(`Ask next question error: ${error.message}`);
//     return res.status(500).json({ message: "Server error updating current question" });
//   }
// };
