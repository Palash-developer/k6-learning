import http from 'k6/http';
import { sleep } from 'k6';
import { randomIntBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { SharedArray } from 'k6/data';

const userCredentials = new SharedArray(
    'user credentials',
    function () {
        return JSON.parse(open('./data.json')).users;
    }
);

// console.log(userCredentials);

export const options = {
    vus: 5,
    duration: '5s',
}

export default function () {

    userCredentials.forEach(
        (item) => {
            const creds = {
                username: item.username,
                password: item.password
            }
            http.get('https://quickpizza.grafana.com/');
            console.log(`<----- ${JSON.stringify(creds.username)}: ${JSON.stringify(creds.password)} ----->`);
        },
    );


    sleep(randomIntBetween(1, 5));
}