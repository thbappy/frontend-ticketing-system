import { defineStore } from "pinia";
import api from "../axios";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: JSON.parse(localStorage.getItem("user")) || null,
    token: localStorage.getItem("token") || null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === "admin",
    isCustomer: (state) => state.user?.role === "customer",
  },

  actions: {
    async register(data) {
      const response = await api.post("/register", data);
      this.setAuth(response.data);
      return response.data;
    },

    async login(credentials) {
      const response = await api.post("/login", credentials);
      this.setAuth(response.data);
      return response.data;
    },

    async logout() {
      try {
        await api.post("/logout");
      } catch (error) {
        console.error("Logout error:", error);
      } finally {
        this.clearAuth();
      }
    },

    async fetchUser() {
      try {
        const response = await api.get("/me");
        this.user = response.data;
        localStorage.setItem("user", JSON.stringify(response.data));
      } catch (error) {
        this.clearAuth();
      }
    },

    setAuth(data) {
      this.token = data.access_token;
      this.user = data.user;
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));
    },

    clearAuth() {
      this.token = null;
      this.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});
