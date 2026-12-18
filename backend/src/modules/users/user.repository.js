
import User from "../../models/user.model.js";

const create = (userData) => {
  return User.create(userData);
};

const findByEmail = (email) => {
  return User.findOne({ email }).select("+password");
};

const findById = (id) => {
  return User.findById(id);
};

const userRepository = {
  create,
  findByEmail,
  findById,
};

export default userRepository;
