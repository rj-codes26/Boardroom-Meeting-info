import * as Constants from './Constants';

export const USER_LOGIN = "LOGIN_USER";
export const GET_BOOKINGS = "GET_BOOKINGS";
export const REGISTER_USER = "REGISTER_USER";

export const getUri=(target)=>{

    if(target  == GET_BOOKINGS){
        return Constants.API_PATH+'/bookings';
    }
    else if(target == USER_LOGIN){
        return Constants.API_PATH + '/login';
    }
    else if(target == REGISTER_USER){
        return Constants.API_PATH + '/register';
    }

} 