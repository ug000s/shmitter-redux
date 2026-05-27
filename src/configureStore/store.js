import { legacy_createStore as createStore } from 'redux';
import { rootReducer } from '../reducer/rootReducer';

// higher priority initial state vs reducer defaults
const initialState = {
    user: {
        avatar: 'https://gravatar.com/avatar/000?d=mp',
        name: 'Monster'
    },
    stats: {
        followers: 0,
        following: 0
    }
}

export const store = createStore(rootReducer, initialState);
