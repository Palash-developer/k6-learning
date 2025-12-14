import http from 'k6/http';
import { sleep, check, group } from 'k6';

const BASE_URL = 'https://quickpizza.grafana.com/test.k6.io/';

export const options = {
    thresholds: {
        'http_req_duration': ['p(95)<250'],
        'group_duration{group:::Home Page}': ['p(95)<200'],
        'group_duration{group:::Home Page::Home Page Assets}': ['p(95)<200'],
        'group_duration{group:::News Page}': ['p(95)<200'],
    },
};

export default function () {

    group('Home Page', () => {
        let res = http.get(BASE_URL);
        check(res, {
            'home status is 200': (r) => r.status === 200,
        });

        group('Home Page Assets', () => {
            let cssRes = http.get(BASE_URL + 'site.css');
            check(cssRes, {
                'css loaded': (r) => r.status === 200,
            });
        });
    });

    group('News Page', () => {
        let newsRes = http.get(BASE_URL + 'news.php');
        check(newsRes, {
            'news status is 200': (r) => r.status === 200,
        });
    });

    sleep(1);
}
