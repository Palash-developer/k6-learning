import http from 'k6/http';
import { sleep } from 'k6';
import { randomIntBetween } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { randomItem } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';

export const options = {
    vus: 5,
    duration: '10s',
}

const names = ['John', 'Jane', 'Bert', 'Ed'];

export default function () {
    http.get('https://quickpizza.grafana.com/');
    console.log(`${randomItem(names)}`);
    sleep(randomIntBetween(1, 5));
}