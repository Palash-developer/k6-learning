import http from 'k6/http';
import {check, sleep} from 'k6';

export default function () {
    const res = http.get('https://quickpizza.grafana.com/test.k6.io/');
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
}