
import userRepository from "../../repositories/user.repository.js";
import ApiError from "../../utils/ApiError.js";

const getProfile = async (userId) => {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    profile: user.profile,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

const updateProfile = async (userId, profileData) => {
  const allowedFields = [
    "name",
    "phone",
    "location",
    "designation",
  ];

  const basicInfo = {};
  const profileInfo = {};

  for (const [key, value] of Object.entries(profileData)) {
    if (!allowedFields.includes(key)) continue;

    if (key === "name") {
      basicInfo.name = value;
    } else {
      profileInfo[key] = value;
    }
  }

  let user = null;

  if (Object.keys(basicInfo).length > 0) {
    user = await userRepository.updateBasicInfo(
      userId,
      basicInfo
    );
  }

  if (Object.keys(profileInfo).length > 0) {
    user = await userRepository.updateProfile(
      userId,
      profileInfo
    );
  }

  if (!user) {
    user = await userRepository.findById(userId);
  }

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    profile: user.profile,
  };
};

const getSettings = async (userId) => {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user.settings;
};

const updateSettings = async (userId, settingsData) => {
  const user = await userRepository.updateSettings(
    userId,
    settingsData
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user.settings;
};

const userService = {
  getProfile,
  updateProfile,
  getSettings,
  updateSettings,
};

export default userService;
