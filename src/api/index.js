import axios from "axios";
import consts from '../utils/consts';

const $host = axios.create({
    baseURL: `${consts.SERVER_URL}/api/`
});

const $authHost = axios.create({
    baseURL: `${consts.SERVER_URL}/api/`
});

const authInterceptor = config => {
    config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
    return config;
};

$authHost.interceptors.request.use(authInterceptor);

export {
    $host,
    $authHost
};