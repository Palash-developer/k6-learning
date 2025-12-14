import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    vus: 10,
    duration: '60s',
}

export default function () {
    http.get('https://quickpizza.grafana.com/');
    sleep(1);
}

// k6 run .\test.js --vus 1 --duration 10s --iterations 1
// k6 run .\test.js -u 1 -d 10s -i 1