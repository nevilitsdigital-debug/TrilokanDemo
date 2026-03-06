import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userList: [],
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserList(state, action) {
      state.userList = action?.payload.map((user: any) => ({ ...user, liked: false }));
    },
    toggleLiked(state, action) {
      const user = state.userList.find((u: any) => u.id === action.payload);
      if (user) {
        user.liked = !user.liked;
      }
    },
  },
});

export const { setUserList, toggleLiked } = userSlice.actions;
export default userSlice.reducer;
