import http from 'k6/http';
import { sleep } from 'k6';

export default function () {
    http.get(`${__ENV.BASE_URL}/login`);
    sleep(2);
}

// this is the k6 global label variables. 
// run command: k6 run -e BASE_URL=https://quickpizza.grafana.com env-ver.js
// this will automatically set the BASE URL in global variables and we can retrive that with __ENV.BASE_URL
// another way we can define a const veriable in javascript and define the base url