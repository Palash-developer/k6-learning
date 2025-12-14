import http from 'k6/http';
import { sleep } from 'k6';
import exec from 'k6/execution';

const BASE_URL = 'https://quickpizza.grafana.local/test.k6.io/';

export const options = {
    vus: 10,
    duration: '60s',
};

export function setup() {
    const res = http.get(BASE_URL + 'health-check');

    // NETWORK errors → error_code != 0
    if (res.error_code !== 0) {
        exec.test.abort(`Network error while calling ${BASE_URL}: ${res.error}`); 
    }

    // HTTP errors → unexpected status codes
    if (res.status !== 200) {
        exec.test.abort(
            `Setup failed when calling ${BASE_URL}. ` +
            `Expected 200 but got ${res.status}. ` +
            `Body: ${res.body}`
        );
    }

    return true;
}

export default function () {
    http.get(BASE_URL + 'some-page');
    sleep(1);
}
