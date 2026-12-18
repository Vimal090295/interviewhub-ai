import bcrypt from "bcryptjs";

import userRepository from "../../repositories/user.repository.js";

import ApiError from "../../utils/ApiError.js";

import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  verifyToken,
} from "../../utils/authTokens.js";

const createAuthResponse = (user) => {
  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    accessToken: generateAccessToken(user),
  };
};

const register = async ({ name, email, password }) => {
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    throw new ApiError(409, "Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await userRepository.create({
    name,
    email,
    password: hashedPassword,
  });

  const response = createAuthResponse(user);
  const refreshToken = generateRefreshToken(user);

  await userRepository.updateRefreshTokenHash(
    user._id,
    hashToken(refreshToken)
  );

  return {
    ...response,
    refreshToken,
  };
};

const login = async ({ email, password }) => {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const passwordMatches = await bcrypt.compare(
    password,
    user.password
  );

  if (!passwordMatches) {
    throw new ApiError(401, "Invalid email or password");
  }

  const response = createAuthResponse(user);
  const refreshToken = generateRefreshToken(user);

  await userRepository.updateRefreshTokenHash(
    user._id,
    hashToken(refreshToken)
  );

  return {
    ...response,
    refreshToken,
  };
};

const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(401, "Refresh token required");
  }

  let decoded;

  try {
    decoded = verifyToken(refreshToken);
  } catch {
    throw new ApiError(401, "Invalid or expired refresh token");
  }

  if (decoded.type !== "refresh") {
    throw new ApiError(401, "Invalid refresh token");
  }

  const user = await userRepository.findByIdWithRefreshToken(
    decoded.id
  );

  if (
    !user ||
    user.tokenVersion !== decoded.tokenVersion ||
    !user.refreshTokenHash
  ) {
    throw new ApiError(401, "Session expired");
  }

  const suppliedHash = hashToken(refreshToken);

  if (suppliedHash !== user.refreshTokenHash) {
    await userRepository.revokeSession(user._id);
    throw new ApiError(401, "Invalid refresh token");
  }

  const newAccessToken = generateAccessToken(user);
  const newRefreshToken = generateRefreshToken(user);

  await userRepository.updateRefreshTokenHash(
    user._id,
    hashToken(newRefreshToken)
  );

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

const getMe = async (userId) => {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
};

const logout = async (userId) => {
  await userRepository.revokeSession(userId);
};

const changePassword = async (
  userId,
  { currentPassword, newPassword }
) => {
  const user = await userRepository.findByIdWithPassword(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const matches = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!matches) {
    throw new ApiError(400, "Current password is incorrect");
  }

  if (currentPassword === newPassword) {
    throw new ApiError(
      400,
      "New password must be different"
    );
  }

  const hashedPassword = await bcrypt.hash(newPassword, 12);

  await userRepository.changePassword(
    userId,
    hashedPassword
  );
};

const authService = {
  register,
  login,
  refreshAccessToken,
  getMe,
  logout,
  changePassword,
};

export default authService;