// Context/actions.js
import * as ApiPath from '../constants/ApiUriPath';

export async function loginUser(dispatch, loginPayload) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(loginPayload),
  };

  try {
    dispatch({ type: 'REQUEST_LOGIN' });
    let response = await fetch(ApiPath.getUri(ApiPath.USER_LOGIN), requestOptions);
     console.log('response stauts -',response.status);
    let data = await response.json();
    console.log("Data - ",data);

    if (data.user) {
      dispatch({ type: 'LOGIN_SUCCESS', payload: data });
      localStorage.setItem('currentUser', JSON.stringify(data));
      localStorage.setItem('token', JSON.stringify(data.token));
      // console.log(data);
      return {status:response.status, user:data.user};
    }

    dispatch({ type: 'LOGIN_ERROR', error: data.errors[0] });
    return {status:response.status, error:data.errors[0]};
  } catch (error) {
    dispatch({ type: 'LOGIN_ERROR', error: error });
    // console.log("error ",error);
  }
}

export async function logout(dispatch) {
  dispatch({ type: 'LOGOUT' });
  localStorage.removeItem('currentUser');
  localStorage.removeItem('token');
  return {status:'LOGOUT_OK'};
}    
