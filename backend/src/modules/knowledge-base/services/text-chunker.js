
import { env } from "../../../config/env.js";

const normalizeText = (text) => {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

export const chunkText = (input) => {
  const text = normalizeText(input);

  const chunkSize = env.RAG_CHUNK_SIZE;
  const overlap = env.RAG_CHUNK_OVERLAP;

  if (!text) {
    return [];
  }

  if (
    chunkSize <= 0 ||
    overlap < 0 ||
    overlap >= chunkSize
  ) {
    throw new Error("Invalid RAG chunk configuration");
  }

  const chunks = [];
  let start = 0;

  while (start < text.length) {
    let end = Math.min(start + chunkSize, text.length);

    if (end < text.length) {
      const boundary = text.lastIndexOf(" ", end);

      if (boundary > start + chunkSize * 0.7) {
        end = boundary;
      }
    }

    const content = text.slice(start, end).trim();

    if (content) {
      chunks.push({
        chunkIndex: chunks.length,
        content,
      });
    }

    if (end >= text.length) {
      break;
    }

    start = end - overlap;
  }

  return chunks;
};
