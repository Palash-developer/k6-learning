import http from 'k6/http';
import { sleep } from 'k6';
import { Counter, Trend } from 'k6/metrics';

export const options = {
    vus: 5,
    duration: '5s',
    thresholds: {
        http_req_duration: ['p(95)<500'],
        my_counter: ['count>=5'],
        response_time: ['p(95)<300', 'p(99)<250'],
    },
    summaryTrendStats: ['min', 'med', 'avg', 'p(90)', 'p(95)', 'p(99)', 'max'],
};

const myCounter = new Counter('my_counter');
const myTrend = new Trend('response_time');

export default () => {
    http.get('https://test.k6.io/');
    myCounter.add(1);
    sleep(2);
    let response = http.get('https://test.k6.io/news.php');
    myTrend.add(response.timings.duration);
    sleep(2);
};
