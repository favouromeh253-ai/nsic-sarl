/**
 * Upload validation for the media library.
 *
 * Type is decided from the file's own bytes, never from the browser-supplied
 * name or MIME header. SVG is deliberately rejected: it can carry script and
 * would be served from our own origin.
 */

export const MAX_UPLOAD_BYTES = Number(process.env.UPLOAD_MAX_BYTES ?? 5 * 1024 * 1024);

export type DetectedImage = {
  readonly mime: string;
  readonly ext: "jpg" | "png" | "webp" | "avif";
  readonly width: number | null;
  readonly height: number | null;
};

function png(bytes: Buffer): DetectedImage | null {
  if (bytes.length < 24) return null;
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (!signature.every((value, index) => bytes[index] === value)) return null;
  return {
    mime: "image/png",
    ext: "png",
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function jpeg(bytes: Buffer): DetectedImage | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;

  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = bytes[offset + 1];
    // Start-of-frame markers carry the dimensions.
    const isSof =
      marker !== undefined &&
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc;

    if (isSof) {
      return {
        mime: "image/jpeg",
        ext: "jpg",
        height: bytes.readUInt16BE(offset + 5),
        width: bytes.readUInt16BE(offset + 7),
      };
    }
    const length = bytes.readUInt16BE(offset + 2);
    if (length < 2) break;
    offset += 2 + length;
  }

  return { mime: "image/jpeg", ext: "jpg", width: null, height: null };
}

function webp(bytes: Buffer): DetectedImage | null {
  if (bytes.length < 30) return null;
  if (bytes.toString("ascii", 0, 4) !== "RIFF") return null;
  if (bytes.toString("ascii", 8, 12) !== "WEBP") return null;

  const format = bytes.toString("ascii", 12, 16);

  // Extended format (VP8X): 24-bit width-1 / height-1 after the flags.
  if (format === "VP8X") {
    const width = 1 + (bytes[24]! | (bytes[25]! << 8) | (bytes[26]! << 16));
    const height = 1 + (bytes[27]! | (bytes[28]! << 8) | (bytes[29]! << 16));
    return { mime: "image/webp", ext: "webp", width, height };
  }

  // Lossy (VP8 ) or lossless (VP8L) carry the size in the bitstream header.
  if (format === "VP8 ") {
    const width = bytes.readUInt16LE(26) & 0x3fff;
    const height = bytes.readUInt16LE(28) & 0x3fff;
    return { mime: "image/webp", ext: "webp", width, height };
  }
  if (format === "VP8L") {
    const bits = bytes.readUInt32LE(21);
    return {
      mime: "image/webp",
      ext: "webp",
      width: 1 + (bits & 0x3fff),
      height: 1 + ((bits >> 14) & 0x3fff),
    };
  }

  return { mime: "image/webp", ext: "webp", width: null, height: null };
}

function avif(bytes: Buffer): DetectedImage | null {
  if (bytes.length < 16) return null;
  if (bytes.toString("ascii", 4, 8) !== "ftyp") return null;
  const brand = bytes.toString("ascii", 8, 12);
  if (brand !== "avif" && brand !== "avis") return null;
  return { mime: "image/avif", ext: "avif", width: null, height: null };
}

export function detectImage(bytes: Buffer): DetectedImage | null {
  return png(bytes) ?? jpeg(bytes) ?? webp(bytes) ?? avif(bytes);
}

export type UploadCheck =
  | { readonly ok: true; readonly image: DetectedImage }
  | { readonly ok: false; readonly reason: "empty" | "too-large" | "unsupported" };

export function checkImageUpload(bytes: Buffer): UploadCheck {
  if (bytes.length === 0) return { ok: false, reason: "empty" };
  if (bytes.length > MAX_UPLOAD_BYTES) return { ok: false, reason: "too-large" };
  const image = detectImage(bytes);
  if (!image) return { ok: false, reason: "unsupported" };
  return { ok: true, image };
}
