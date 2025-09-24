import Teacher from "../models/teacher.model.js";
import { generateTokens } from "../utils/generateToken.js";
import { teacherSchemaValidator,teacherLoginValidator } from "../validations/teacher.validation.js";

//register teacher
export const registerTeacher = async (req, res) => {
  try {
    // Validate request data
    const { error, value } = teacherSchemaValidator(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    let { name, email, password } = value;

    // Convert email to lowercase
    email = email.toLowerCase();

    // Check if user already exists or not
    const existingUser = await Teacher.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "user is already exists" });
    }

    // Create new teacher data
    const teacher = new Teacher({
      email,
      password,
      name,
    });

    // Save teacher to database
    await teacher.save();
    console.log(`New teacher registered: ${email}`);

    // Generate tokens
    const tokens = await generateTokens(teacher);

    // Return success response
    return res.status(201).json({
      message: "Registration successful",
      user: {
        id: teacher._id,
        email: teacher.email,
        name: teacher.name,
      },
      ...tokens,
    });
  } catch (error) {
    console.log(`Registration error: ${error.message}`);
    return res
      .status(500)
      .json({ message: "Server error during registration" });
  }
};

// login teacher
export const loginTeacher = async (req, res, next) => {
  try {
    // Validate request data
    const { error, value } = teacherLoginValidator(req.body);
    console.log("Login request body:", req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { email, password } = value;

    // Find teacher by email
    const teacher = await Teacher.findOne({ email });
    if (!teacher) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare password
    const isPasswordValid = await teacher.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate tokens
    const tokens = await generateTokens(teacher);
    console.log(`teacher logged in successfully: ${email}`);

    // Return success response
    return res.status(200).json({
      message: "Login successful",
      user: {
        id: teacher._id,
        email: teacher.email,
        name: teacher.name,
      },
      ...tokens,
    });
  } catch (error) {
    console.error(`Login error: ${error.message}`);
    next(error);
  }
};
