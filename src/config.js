import { ref } from "vue";

const MAIN_URL = "https://uikrsgz-m15.prof.ru";
export const URL_API = `${MAIN_URL}/api`;
// export const URL_API = `/recipe-api`;
export const token = ref(null);
export const errorsApi = ref({});
export const title = "· RecipeFlow";

export const fetchApi = async (url = "", data = null, settings = null) => {
  try {
    errorsApi.value = null;
    const config = ref({});

    if (data) {
      config.value = {
        body: JSON.stringify(data),
      };
    }

    if (settings) {
      const _settings = {
        ...settings,
        headers: {
          "Content-Type": "application/json",
        },
      };
      if (token.value) {
        _settings.headers.Authorization = `Bearer ${token.value}`;
      }
      config.value = {
        ...config.value,
        ..._settings,
      };
    }

    const res = await fetch(`${URL_API}/${url}`, config.value);
    if (!res.ok) {
      return res;
    }

    const _data = await res.json();
    return _data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const clearErrors = (_errors) => {
  errorsApi.value = {};
  for (const error in _errors) {
    errorsApi.value[error] = _errors[error][0];
  }

  return true;
};

export const formatCoockTime = (time) => {
  const h = Math.trunc(time / 60);
  const m = time % 60;
  return `${h ? h + " часа " : ""} ${m ? m + " минут" : ""}`;
};

export const formatTime = (time) => {
  return new Date(time).toLocaleString().replace(",", "");
};
