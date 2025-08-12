import {applyMiddleware, createStore} from "redux";
import {loggerEnhancer} from "../enhancers/loggerEnhancer.js";
import {thunkEnhancer} from "../enhancers/thunkEnhancer.js";
import {rootReducer} from "../reducer/rootReducer.js";


const initialState = {
    weather: {},
    message: 'Enter city name'
};
export const store = createStore(rootReducer, initialState,
    applyMiddleware(thunkEnhancer, loggerEnhancer));