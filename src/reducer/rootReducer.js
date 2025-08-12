import { GET_MESSAGE, GET_WEATHER} from "../actions/weatherAction.js";

export const rootReducer = (state, action) => {
    switch (action.type) {
        case GET_MESSAGE:
            return {...state, message: action.payload};
        case GET_WEATHER:
            return {...state, weather: action.payload};
        default:
            return state;
    }
}