import { Fetch } from "@/hooks/Fetch";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

export interface IAuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken:string;
}

interface IAuthState {
  user: IAuthUser | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: IAuthState = {
  user: null,
  isLoading: false,
  error: null,
};

export const loginAuth = createAsyncThunk<
  IAuthUser,
  { username: string; password: string },
  { rejectValue: string }
>(
  "AuthSlice/loginAuth",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const res = await Fetch.post("/auth/login", { username, password });
      return res.data as IAuthUser;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);


const addToLocalStorage = ({ id, token }: { id: number, token: string }) => {
    const user ={id , token}
  localStorage.setItem("user", JSON.stringify(user));
};

const removeFromLocalStorage = () => {
  localStorage.removeItem("user");
};

export const AuthSlice = createSlice({
  name: "AuthSlice",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      removeFromLocalStorage();
    },
    // loadUserFromStorage: (state) => {
    //   const user = localStorage.getItem("user");
    //   if (user) {
    //     state.user = JSON.parse(user) as IAuthUser;
    //   }
    // },
  },
  extraReducers(builder) {
    builder
      .addCase(loginAuth.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        loginAuth.fulfilled,
        (state, action: PayloadAction<IAuthUser>) => {
          state.isLoading = false;
            state.user = action.payload;
            const userStoraged = {
                id: action.payload.id,
                token : action.payload.accessToken
            }
          addToLocalStorage(userStoraged);
        }
      )
      .addCase(loginAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? "Error when fetching login";
      });
  },
});

export const { logout, } = AuthSlice.actions;
export default AuthSlice.reducer;
