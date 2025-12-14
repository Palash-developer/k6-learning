import http from 'k6/http';
import {check, sleep} from 'k6';
import exac from 'k6/execution';

export const options = {
    vus: 10,
    duration: '10s',
    thresholds: {
        'http_req_duration': ['p(95)<200', 'max<2000'],
        'http_req_failed': ['rate<0.01'],
        'http_reqs': ['count>20', 'rate>4'], // first one is the primary threshold and second one is the secondary threshold metrix
        'vus': ['value>9'], //Gauge threshold metrix
        'checks': ['rate>=0.98'],
    }
}

export default function () {
    const res = http.get('https://quickpizza.grafana.com/test.k6.io/' + (exac.scenario.iterationInTest === 3 ? 'foo' : ''));
    check(
        res,
        {
            'status should be 200': (res) => {
               return  res.status === 200;
            },
            'response body contains text QuickPizza Legacy': (res) => {
                return res.body.includes('QuickPizza Legacy');
            },
        }
    );
    sleep(2);
}