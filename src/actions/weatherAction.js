import {api_key, base_url} from "../utils/constants.js";

export const GET_WEATHER = 'GET_WEATHER'
export const GET_MESSAGE = 'GET_MESSAGE';

export const getWeather = (weather) => ({
    type: GET_WEATHER,
    payload: weather
})

export const getMessage = (message) => ({
    type: GET_MESSAGE,
    payload: message
})

export const fetchWeather = (city) => {
    return dispatch => {
        dispatch(getMessage('Waiting for Weather...'));
        fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
            .then(res => res.json())
            .then(data => dispatch(getWeather({
                country: data.sys.country,
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString()
            })))
        dispatch(getMessage(''))
            .catch(() => dispatch(getMessage('Enter correct city name')));
    }}