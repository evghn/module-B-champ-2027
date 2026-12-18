import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { clearErrors, errorsApi, fetchApi, token } from "@/config";

export const useUserStore = defineStore("user", () => {
  const user = ref(null);

  const isAuth = computed(() => Boolean(token.value));

  const login = async (form) => {
    try {
      const data = await fetchApi("login", form, {
        method: "POST",
      });

      if (data.success) {
        user.value = data.user;
        token.value = data.token;
        localStorage.setItem("token", token.value);
        return true;
      } else {
        clearErrors(data.errors);
        return false;
      }
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const clearUser = () => {
    user.value = null;
    token.value = null;
    localStorage.clear();
  };

  const logout = async () => {
    try {
      const data = await fetchApi("logout", null, {
        method: "POST",
      });
      // console.log(data);
      if (data.success) {
        clearUser();
        return true;
      } else {
        if (data.status === 401) {
          clearUser();
        }
        return false;
      }
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const getUser = async () => {
    try {
      const _token = localStorage.getItem("token");
      if (_token) {
        token.value = _token;
        const res = await fetchApi("user");
        if (res.ok) {
          user.value = res;
          return;
        }
      }
      await logout();
    } catch {}
  };

  return {
    user,
    isAuth,
    login,
    logout,
    getUser,
  };
});
