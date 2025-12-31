import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../core/services/api.service";
import localstorageService from "../core/services/localstorage.service";

const initialState = {
  accessToken: localstorageService.getToken()?.access,
  refreshToken: localstorageService.getToken()?.refresh,
  userInfo: localstorageService.getUser(),
  permissions: [],
  isLoading: false,
};

export const currentUserAsync = createAsyncThunk(
  "user/currentUser",
  async () => {
    const response = await api.get(`api/users/current-user`);
    // The value we return becomes the `fulfilled` action payload
    if (response.status === 200) {
      return response;
    }
  }
);

export const loginAsync = createAsyncThunk(
  "user/login",
  async (user, { rejectWithValue }) => {
    try {
      const header = {
        auth: { username: user.email, password: user.password },
      };
      const response = await api.post("api/auth/login", {}, header);
      if (response.status === 200) {
        return response;
      }
    } catch (err) {
      return rejectWithValue(err.response.status);
    }
  }
);

export const logoutAsync = createAsyncThunk("user/logout", async () => {
  const response = await api.post(`api/users/logout`, {});
  // The value we return becomes the `fulfilled` action payload
  if (response.status === 200) {
    return response;
  }
});

export const userSlice = createSlice({
  name: "user",
  initialState,
  // The `reducers` field lets us define reducers and generate associated actions
  reducers: {
    addUserInfo: (state, action) => {
      const data = action.payload?.data;
      state.userInfo = data?.user;
      state.accessToken = data?.token?.access;
      state.refreshToken = data?.token?.refresh;
      localstorageService.setToken(data?.token);
      localstorageService.setUser(data?.user);
    },
    removeUserInfo: (state, action) => {
      state.userInfo = "";
      state.accessToken = "";
      state.refreshToken = "";
      localstorageService.removeToken();
      localstorageService.removeUser();
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(currentUserAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(currentUserAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        const item = action.payload?.data.item;
        state.userInfo = item;
      })
      .addCase(currentUserAsync.rejected, (state) => {
        state.isLoading = false;
      });
    builder
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        const data = action.payload?.data;
        state.userInfo = data?.user;
        state.accessToken = data?.token?.access;
        state.refreshToken = data?.token?.refresh;
        localstorageService.setToken(data?.token);
        localstorageService.setUser(data?.user);
      })
      .addCase(loginAsync.rejected, (state) => {
        state.isLoading = false;
      });
    builder
      .addCase(logoutAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userInfo = "";
        state.accessToken = "";
        state.refreshToken = "";
        localstorageService.removeToken();
        localstorageService.removeUser();
      })
      .addCase(logoutAsync.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { addUserInfo, removeUserInfo } = userSlice.actions;

// The function below is called a selector and allows us to select a value from
// the state. Selectors can also be defined inline where they're used instead of
// in the slice file. For example: `useSelector((state: RootState) => state.counter.value)`
export const selectUser = (state) => state.user.userInfo;

export const selectAccessToken = (state) => state.user.accessToken;

export const selectIsLoading = (state) => state.user.isLoading;

export default userSlice.reducer;
