import { CHANGE_AVATAR, CHANGE_NAME } from "../actions/userActions";

/**
 * type State = {
 *  avatar: string;
 *  name: string;
 * }
 * 
 * User reducer
 * @param {Object} state - Current state
 * @param {Object} action - Action to dispatch
 * @returns {Object} - New state
 */

const initialState = {
    avatar: 'https://gravatar.com/avatar/000?d=monsterid',
    name: 'Monster'
};

export const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {
                ...state,
                avatar: action.payload || state.avatar
            };
        case CHANGE_NAME:
            return {
                ...state,
                name: action.payload || state.name
            };
        default:
            return state;
    }
}
