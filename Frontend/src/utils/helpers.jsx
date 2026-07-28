


export const formatFileSize = (bytes) => {
  if (!bytes) return "0 KB";
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};


export const getFileExtension = (filename) => {
  if (!filename) return "";
  return filename.split(".").pop().toLowerCase();
};


export const validateFileType = (file, allowedTypes = []) => {
  if (!file) return false;
  const ext = getFileExtension(file.name);
  return allowedTypes.includes(ext);
};


export const validateFileSize = (file, maxSizeMB = 20) => {
  if (!file) return false;
  const maxBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxBytes;
};


export const generateId = () => {
  return Math.random().toString(36).substring(2, 10);
};





export const formatDate = (timestamp) => {
  if (!timestamp) return "";
  return new Date(timestamp).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};


export const formatTime = (timestamp) => {
  if (!timestamp) return "";
  return new Date(timestamp).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};





export const capitalize = (str) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
};


export const formatTitle = (str) => {
  if (!str) return "";
  return str
    .split(/[-_]/g)
    .map((word) => capitalize(word))
    .join(" ");
};





export const isEmpty = (value) => {
  return (
    value === null ||
    value === undefined ||
    value === "" ||
    (Array.isArray(value) && value.length === 0)
  );
};


export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};





export const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));





export const cleanObject = (obj) => {
  const cleaned = {};
  Object.keys(obj).forEach((key) => {
    if (!isEmpty(obj[key])) cleaned[key] = obj[key];
  });
  return cleaned;
};


export const deepClone = (obj) => JSON.parse(JSON.stringify(obj));