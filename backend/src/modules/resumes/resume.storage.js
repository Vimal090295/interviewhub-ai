import fs from "node:fs/promises";

import fileStorageService from "../../services/fileStorage.service.js";

const getBuffer = (storageKey) => {
  return fs.readFile(fileStorageService.getFilePath(storageKey));
};

const resumeStorage = {
  getBuffer,
};

export default resumeStorage;
