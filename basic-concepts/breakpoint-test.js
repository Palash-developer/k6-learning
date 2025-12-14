import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    stages: [
        { 
            duration: '10s', 
            target: 10 
        },
        { 
            duration: '30s', 
            target: 300 
        },
        { 
            duration: '10s', 
            target: 0 
        },
    ]
}

export default () => {
    http.get('https://test.k6.io');
    sleep(1);
    http.get('https://test.k6.io/contacts.php');
    sleep(1);
    http.get('https://test.k6.io/news.php');
    sleep(1);
}
