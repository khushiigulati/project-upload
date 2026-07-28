












import axios from "axios";

const API = "http://localhost:5000/api/uploads";

export const uploadFile = async (file) => {
  const fd = new FormData();
  fd.append("file", file);

  const res = await axios.post(API, fd);
  return res.data;
};

export const getUploads = async () => {
  const res = await axios.get(API);
  return res.data;
};
