import http from 'k6/http';
import { sleep } from 'k6';
import { randomIntBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { uuidv4 } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js';

export const options = {
    vus: 5,
    duration: '5s',
}

export default function () {
    http.get('https://quickpizza.grafana.com/');
    let randomUUID = uuidv4();
    console.log(`uuidv4: ${randomUUID}`);
    sleep(randomIntBetween(1, 5));
}