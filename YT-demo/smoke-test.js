import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    vus: 5,
    duration: '20s',
};

export default () => {
    http.get('https://test.k6.io');
    sleep(1);
    http.get('https://test.k6.io/contacts.php');
    sleep(1);
    http.get('https://test.k6.io/news.php');
    sleep(1);
};
