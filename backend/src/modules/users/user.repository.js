
import User from "../../models/user.model.js";

const create = (userData) => User.create(userData);

const findByEmail = (email) =>
  User.findOne({ email }).select("+password");

const findById = (id) => User.findById(id);

const findByIdWithPassword = (id) =>
  User.findById(id).select("+password");

const findByIdWithRefreshToken = (id) =>
  User.findById(id).select("+refreshTokenHash");

const updateRefreshTokenHash = (id, hash) =>
  User.findByIdAndUpdate(
    id,
    { refreshTokenHash: hash },
    { new: true }
  );

const revokeSession = (id) =>
  User.findByIdAndUpdate(id, {
    $set: { refreshTokenHash: null },
  });

const changePassword = (id, hashedPassword) =>
  User.findByIdAndUpdate(
    id,
    {
      $set: { password: hashedPassword },
      $unset: { refreshTokenHash: 1 },
      $inc: { tokenVersion: 1 },
    },
    { new: true }
  );

const updateProfile = (id, profileData) =>
  User.findByIdAndUpdate(
    id,
    {
      $set: Object.fromEntries(
        Object.entries(profileData).map(([key, value]) => [
          `profile.${key}`,
          value,
        ])
      ),
    },
    {
      new: true,
      runValidators: true,
    }
  );

const updateBasicInfo = (id, data) =>
  User.findByIdAndUpdate(
    id,
    { $set: data },
    {
      new: true,
      runValidators: true,
    }
  );

const updateSettings = async (id, settingsData) => {
  const updates = {};

  for (const [section, values] of Object.entries(settingsData)) {
    for (const [field, value] of Object.entries(values)) {
      updates[`settings.${section}.${field}`] = value;
    }
  }

  return User.findByIdAndUpdate(
    id,
    { $set: updates },
    {
      new: true,
      runValidators: true,
    }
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
  updateProfile,
  updateBasicInfo,
  updateSettings,
};

export default userRepository;
