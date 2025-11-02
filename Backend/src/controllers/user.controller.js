import { User } from "../models/user.model";
import bcrypt, { hash } from "bcrypt";
const register = async (req, res) => {
  const { name, username, password } = req.body;
  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res
        .status(httpStatus.FOUND)
        .JSON({ message: "User Already exists" });
    }
    const hashedPassword = await bcrypt.hash(password);
  } catch (error) {
    console.error(error);
  }
};
