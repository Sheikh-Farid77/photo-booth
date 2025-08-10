import { useEffect } from "react";
import { api } from "../api";
import useAuth from "./useAuth";
import axios from "axios";

export default function useAxios() {
  const { auth, setAuth } = useAuth();
  useEffect(() => {
    // add a request interceptor
    const requestIntercept = api.interceptors.request.use(
      (config) => {
        const authToken = auth?.authToken;
        if (authToken) {
          config.headers.Authorization = `Bearer ${authToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    //add a response interceptor

    const responseIntercept = api.interceptors.response.use(
      (response) => response, // ✅ just return the response
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          // 401 makes sense here, not 200
          originalRequest._retry = true;

          try {
            const refreshToken = auth?.refreshToken;
            const res = await axios.post(
              `${import.meta.env.VITE_BASE_URL}/api/auth/refresh-token`,
              { refreshToken }
            );
            const { token } = res.data;

            setAuth({ ...auth, authToken: token });
            originalRequest.headers.Authorization = `Bearer ${token}`;

            return api(originalRequest); // use same axios instance if possible
          } catch (err) {
            return Promise.reject(err);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.request.eject(requestIntercept);
      api.interceptors.response.eject(responseIntercept);
    };
  }, [auth.authToken]);

  return { api };
}
