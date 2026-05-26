export const CHANGE_STATS = 'CHANGE_STATS';

// ({}) - returns object directly (implicit return) === return {}
export const changeStats = (statsType, sum) => ({
    type: CHANGE_STATS,
    payload: {statsType, sum}
})
