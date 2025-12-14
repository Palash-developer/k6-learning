import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter, Trend } from 'k6/metrics';


const counter = new Counter('counter_metric');
const trend = new Trend('trend_metric');


export const options = {
    vus: 5,
    duration: '5s',
    thresholds: {
        'http_req_duration': ['p(95)<250'],
        'counter_metric': ['count>9'],
        'trend_metric': ['p(95)<300', 'p(99)<250'],
    },
    summaryTrendStats: ['avg', 'min', 'med', 'max', 'p(90)', 'p(95)', 'p(99)', 'max', 'min'],
}

export default function () {
   let res = http.get('https://quickpizza.grafana.com/test.k6.io/');
   counter.add(1);
   sleep(1);
   res = http.get('https://quickpizza.grafana.com/news.php');
   trend.add(res.timings.duration);
   sleep(1);
}