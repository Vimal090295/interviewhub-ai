
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import { env } from "../config/env.js";

const storageDirectory = path.resolve(
  process.cwd(),
  env.UPLOAD_DIR
);

const ensureStorageDirectory = async () => {
  await fs.mkdir(storageDirectory, { recursive: true });
};

const saveFile = async (buffer, extension) => {
  await ensureStorageDirectory();

  const storageKey = `${randomUUID()}.${extension}`;
  const filePath = path.join(storageDirectory, storageKey);

  await fs.writeFile(filePath, buffer, { flag: "wx" });

  return storageKey;
};

const getFilePath = (storageKey) => {
  // Only accept generated UUID filenames.
  if (!/^[0-9a-f-]{36}\.(pdf|docx)$/i.test(storageKey)) {
    throw new Error("Invalid storage key");
  }

  return path.join(storageDirectory, storageKey);
};

const deleteFile = async (storageKey) => {
  const filePath = getFilePath(storageKey);

  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
};

const fileStorageService = {
  saveFile,
  getFilePath,
  deleteFile,
};

export default fileStorageService;
