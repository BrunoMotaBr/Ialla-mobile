import axios from "axios";
import { Platform } from "react-native";

const BASES = {
  androidEmu: "http://10.0.2.2:3333",
  iosSim: "http://localhost:3333",
  redeLocal: "http://192.168.15.152",
};

const baseURL =
  Platform.OS === "android"
    ? BASES.androidEmu
    : BASES.iosSim;


export const api = axios.create({
  baseURL,
  timeout: 10000,
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

api.interceptors.response.use(
  (r) => r,
  (err) => {
    console.log("[API ERRO]", err?.response?.status, err?.response?.data || err?.message);
    return Promise.reject(err);
  }
);
