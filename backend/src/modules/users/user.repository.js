import User from "../models/user.model.js";

const create = (userData) => {
  return User.create(userData);
};

const findByEmail = (email) => {
  return User.findOne({ email }).select("+password");
};

const findById = (id) => {
  return User.findById(id);
};

const findByIdWithPassword = (id) => {
  return User.findById(id).select("+password");
};

const findByIdWithRefreshToken = (id) => {
  return User.findById(id).select("+refreshTokenHash");
};

const updateRefreshTokenHash = (id, hash) => {
  return User.findByIdAndUpdate(
    id,
    { refreshTokenHash: hash },
    { new: true }
  );
};

const revokeSession = (id) => {
  return User.findByIdAndUpdate(id, {
    $set: { refreshTokenHash: null },
  });
};

const changePassword = (id, hashedPassword) => {
  return User.findByIdAndUpdate(
    id,
    {
      $set: { password: hashedPassword },
      $unset: { refreshTokenHash: 1 },
      $inc: { tokenVersion: 1 },
    },
    { new: true }
  );
};

const userRepository = {
  create,
  findByEmail,
  findById,
  findByIdWithPassword,
  findByIdWithRefreshToken,
  updateRefreshTokenHash,
  revokeSession,
  changePassword,
};

export default userRepository;