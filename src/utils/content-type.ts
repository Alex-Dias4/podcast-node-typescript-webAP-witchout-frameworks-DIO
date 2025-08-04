export enum contentType {
  // 📄 Texto e dados estruturados
  JSON = "application/json",
  TEXT = "text/plain",
  HTML = "text/html",
  XML = "application/xml",
  FORM_URLENCODED = "application/x-www-form-urlencoded",
  MULTIPART_FORM_DATA = "multipart/form-data",

  // 📁 Arquivos e mídia
  PDF = "application/pdf",
  CSV = "text/csv",
  ZIP = "application/zip",
  GZIP = "application/gzip",

  // 🖼️ Imagens
  JPEG = "image/jpeg",
  PNG = "image/png",
  GIF = "image/gif",
  SVG = "image/svg+xml",
  WEBP = "image/webp",
  ICO = "image/x-icon",

  // 🎵 Áudio e vídeo
  MP3 = "audio/mpeg",
  MP4 = "video/mp4",
  MPEG = "video/mpeg",
  OGG_AUDIO = "audio/ogg",
  OGG_VIDEO = "video/ogg",
  WEBM_AUDIO = "audio/webm",
  WEBM_VIDEO = "video/webm",

  // 🧠 Outros úteis
  OCTET_STREAM = "application/octet-stream", // binário genérico
  NDJSON = "application/x-ndjson", // JSON por linha
  JAVASCRIPT = "application/javascript",
  CSS = "text/css"
}