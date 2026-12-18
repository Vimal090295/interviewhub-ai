
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";
import ApiError from "../../../utils/ApiError.js";

const MAX_TEXT_LENGTH = 40000;

export const extractResumeText = async ({ buffer, mimeType }) => {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new ApiError(422, "Resume file is empty or unavailable");
  }

  let text = "";

  try {
    if (mimeType === "application/pdf") {
      const parser = new PDFParse({ data: buffer });

      try {
        const result = await parser.getText();
        text = result.text || "";
      } finally {
        await parser.destroy();
      }
    } else if (
      mimeType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({ buffer });
      text = result.value || "";
    } else {
      throw new ApiError(422, "Only PDF and DOCX resumes are supported");
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;

    throw new ApiError(422, "Unable to extract text from this resume");
  }

  const cleanedText = text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (cleanedText.length < 100) {
    throw new ApiError(
      422,
      "No readable resume text was found. The PDF may be scanned or image-based."
    );
  }

  return cleanedText.slice(0, MAX_TEXT_LENGTH);
};
