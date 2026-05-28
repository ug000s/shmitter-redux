import { createSlice } from "@reduxjs/toolkit";

// Type definition
/**
 * @typedef {Object} ChangeStatsPayload
 * @property {'followers' | 'following'} statsType
 * @property {number} sum
 */

const statsSlice = createSlice({
    name: 'stats',
    initialState: {
        followers: 0,
        following: 0
    },
    reducers: {
        changeStats: {
            reducer: (state, action) => {
                const res = state[action.payload.statsType] + action.payload.sum;
                state[action.payload.statsType] = res < 0 ? 0 : res;
            },
            prepare: (statsType, sum) => ({
                payload: { statsType, sum }
            })
        }
    }
});

// Action creators
export const { changeStats } = statsSlice.actions;
export default statsSlice.reducer;