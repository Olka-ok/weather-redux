import Form from "./Form.jsx";
import Weather from "./Weather.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchWeather} from "../actions/weatherAction.js";

const Data = () => {
    const {weatherInfo} = useSelector(state => state.weather);
    const {message} = useSelector(state => state.message);
    const dispatch = useDispatch();


    const getWeather = (city) => {
        dispatch(fetchWeather(city));
    }

    return (
        <div>
            <Form getWeather={getWeather}/>
            <Weather weather={weatherInfo} message={message}/>
        </div>
    );
};

export default Data;