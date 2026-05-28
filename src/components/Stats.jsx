import Avatar from "./Avatar.jsx";
import {useSelector} from "react-redux";
import {useDispatch} from "react-redux";
import {changeStats} from "../features/stats/statsSlice.js";
// import {shallowEqual} from "react-redux";

const Stats = () => {
    const {name} = useSelector(state => state.user);
    const {followers, following} = useSelector(state => state.stats);
    // shallowEqual is used to compare the previous and next values of the state. If they are the same, the component will not re-render.
    // const {user, stats} = useSelector(state => ({
    //     user: state.user,
    //     stats: state.stats
    // }),shallowEqual);

    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar />
                {name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => dispatch(changeStats({statsType: 'followers', sum: 1}))}
                    onContextMenu={e => {
                        e.preventDefault();
                        dispatch(changeStats({statsType: 'followers', sum: -1}))
                    }}
                >Followers: {followers}</div>
                <div
                    onClick={() => dispatch(changeStats({statsType: 'following', sum: 1}))}
                    onContextMenu={e => {
                        e.preventDefault();
                        dispatch(changeStats({statsType: 'following', sum: -1}))
                    }}
                >Following: {following}</div>
            </div>
        </div>
    )
}

export default Stats;