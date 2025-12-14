import http from 'k6/http';
import {check} from 'k6';

export default function () {

    const params = {
        headers: { 'Content-Type': 'application/json' },
    };

    const body = JSON.stringify({
        firstName: 'Palash',
        lastName: 'Dutta Banik',
        age: 26,
    });

    http.post(
        'https://dummyjson.com/users/add',
        body,
        params
    );
}
