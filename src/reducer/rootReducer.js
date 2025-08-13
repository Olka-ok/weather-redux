import {GET_MESSAGE, GET_WEATHER} from "../actions/weatherAction.js";

const defaultState = {
    weather: {},
    message: 'Enter city name'
}

export const rootReducer = (state = defaultState, action) => {
    switch (action.type) {
        case GET_MESSAGE:
            return {...state, message: action.payload};
        case GET_WEATHER:
            return {...state, weather: action.payload};
        default:
            return state;
    }
}