import { Fetch } from "@/hooks/Fetch";
import type { IEditableUser, IUser } from "@/types/User";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

interface initialStateType {
  isLoading: boolean;
  users: IUser[];
  singleUser: IUser | null;
  error: string | null;
}

const initialState: initialStateType = {
  isLoading: true,
  users: [],
  singleUser: null,
  error: null,
};

export const getAllUsers = createAsyncThunk<
  IUser[],
  void,
  { rejectValue: string }
>("TeamSlice/getAllUsers", async (_, { rejectWithValue }) => {
  try {
    const res = await Fetch("/users?limit=100");
    return res.data.users;
  } catch (err: any) {
    return rejectWithValue(err.message as string);
  }
});

export const getSingleUser = createAsyncThunk<
  IUser,
  number,
  { rejectValue: string }
>("TeamSlice/getSingleUser", async (id, { rejectWithValue }) => {
  try {
    const res = await Fetch(`/users/${id}`);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.message as string);
  }
});

export const updateMember = createAsyncThunk<
  IUser,
  { id: number; updatedUser: Partial<IEditableUser> },
  { rejectValue: string }
>(
  "TeamSlice/updateMember",
  async ({ id, updatedUser }, { rejectWithValue }) => {
    console.log(updatedUser);
    try {
      const res = await Fetch.put(`/users/${id}`, updatedUser);
      console.log(res.data);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.message as string);
    }
  }
);

export const deleteMember = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("TeamSlice/deleteMember", async (id, { rejectWithValue }) => {
  try {
    await Fetch.delete(`/users/${id}`);
    return id;
  } catch (err: any) {
    return rejectWithValue(err.message as string);
  }
});

export const TeamSlice = createSlice({
  name: "TeamSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getAllUsers.fulfilled,
        (state, action: PayloadAction<IUser[]>) => {
          state.isLoading = false;
          state.users = action.payload;
        }
      )
      .addCase(
        getAllUsers.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.error =
            action.payload ?? "Error is happened in getting all user data.";
        }
      )
      .addCase(getSingleUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getSingleUser.fulfilled,
        (state, action: PayloadAction<IUser>) => {
          state.isLoading = false;
          state.singleUser = action.payload;
        }
      )
      .addCase(
        getSingleUser.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.error =
            action.payload ?? "Error is happened in getting single user data.";
        }
      )
      .addCase(deleteMember.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        deleteMember.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.isLoading = false;
          state.users = state.users.filter(
            (user) => user.id !== action.payload
          );
        }
      )
      .addCase(
        deleteMember.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.error =
            action.payload ?? "Error is happened in getting single user data.";
        }
      )
      .addCase(updateMember.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        updateMember.fulfilled,
        (state, action: PayloadAction<IUser>) => {
          state.isLoading = false;
          const updatedMember = action.payload;
          const index = state.users.findIndex(
            (member) => member.id === updatedMember.id
          );
          if (index !== -1) {
            state.users[index] = {
              ...state.users[index],
              ...updatedMember,
            };
          }

          // كمان لو المستخدم اللي رجعته API هو نفس اللي مفتوح في singleUser
          if (state.singleUser?.id === updatedMember.id) {
            state.singleUser = {
              ...state.singleUser,
              ...updatedMember,
            };
          }
        }
      )

      .addCase(
        updateMember.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.error =
            action.payload ?? "Error is happened in updating the user data.";
        }
      );
  },
});

export default TeamSlice.reducer;
