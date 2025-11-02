import { User } from "../models/user.model.js";
import bcrypt, { hash } from "bcrypt";

const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res
      .status(400)
      .JSON({ message: "Username and Password is Required" });
  }
  try {
    const user = await User.find({ username });
    if (!user) {
      return res
        .status(httpStatus.NOT_FOUND)
        .JSON({ message: "User not Found" });
    }
    if (bcrypt.compare(password, user.password)) {
      let token = crypto.randomBytes(20).toString("hex");
      user.token = token;
      await user.save();
      return res.status(httpStatus.OK).JSON({ token: token });
    }
  } catch (error) {
    return res.status(500).JSON({ message: "Something went Wrong" });
  }
};

const register = async (req, res) => {
  const { name, username, password } = req.body;
  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res
        .status(httpStatus.FOUND)
        .JSON({ message: "User Already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name: name,
      username: username,
      password: hashedPassword,
    });
    await newUser.save();
    res.status(httpStatus.CREATED).JSON({ message: "User Registered" });
  } catch (e) {
    res.JSON({ message: `Something Went Wrong ${e}` });
  }
};

export { login, register };
