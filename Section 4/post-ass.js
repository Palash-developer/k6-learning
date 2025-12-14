import http from 'k6/http';
import { check } from 'k6';

export default function () {

    const body = JSON.stringify({
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 30,
    });

    let  params = {
        headers: {
            'Content-Type': 'application/json'
        }
    };

    let login = http.post(
        'https://dummyjson.com/auth/login',
        body,
        params,
    );

    let authToken = login.json()['accessToken'];

    params = {
        headers: { 'Authorization': `Bearer ${authToken}` }, 
    };

    let getCurrUser = http.get(
        'https://dummyjson.com/auth/me',
        params,
    );

     // basic checks
    check(login, { 'login status 200': (r) => r.status === 200 });
    check(getCurrUser, { 'me status 200': (r) => r.status === 200 });

    // log only safe fields
    const user = getCurrUser.json();
    console.log(JSON.stringify({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
    }));
}

