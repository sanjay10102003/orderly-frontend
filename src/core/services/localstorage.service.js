import config from '../../config/config';


const getKey = (property) => {
    return config.projectKey + '-' + property;
}

const setToken = (token) => {
    return localStorage.setItem(getKey('token'), JSON.stringify(token));
}

const getToken = () => {
    return JSON.parse(localStorage.getItem(getKey('token')));
}

const removeToken = () => {
    return localStorage.removeItem(getKey('token'));
}

const setUser = (user) => {
    return localStorage.setItem(getKey('user'), JSON.stringify(user));
}

const getUser = () => {
    return JSON.parse(localStorage.getItem(getKey('user')));
}

const removeUser = () => {
    return localStorage.removeItem(getKey('user'));
}
const data= {
    getKey,
    setToken,
    getToken,
    removeToken,
    setUser,
    getUser,
    removeUser
};

export default data;