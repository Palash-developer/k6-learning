import http from 'k6/http';
import { sleep, check } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { Rate, Trend, Counter } from 'k6/metrics';

// Custom metrics for detailed graphs
const errorRate = new Rate('errors');
const responseTime = new Trend('response_time');
const requestRate = new Rate('request_rate');
const totalRequests = new Counter('total_requests');
const homeResponseTime = new Trend('home_response_time');
const contactsResponseTime = new Trend('contacts_response_time');
const newsResponseTime = new Trend('news_response_time');

export const options = {
    stages: [
        { 
            duration: '10s', 
            target: 10 
        },
        { 
            duration: '30s', 
            target: 30 
        },
        { 
            duration: '10s', 
            target: 0 
        },
    ],
    thresholds: {
        'http_req_duration': ['p(95)<2000'],
        'errors': ['rate<0.1'],
        'response_time': ['p(95)<2000'],
    },
    summaryTrendStats: ['min', 'med', 'avg', 'p(90)', 'p(95)', 'p(99)', 'max'],
}

export default () => {
    // Test homepage
    const homeResponse = http.get('https://test.k6.io');
    check(homeResponse, {
        'homepage status is 200': (r) => r.status === 200,
    });
    errorRate.add(homeResponse.status !== 200);
    responseTime.add(homeResponse.timings.duration);
    homeResponseTime.add(homeResponse.timings.duration);
    requestRate.add(1);
    totalRequests.add(1);
    sleep(1);

    // Test contacts page
    const contactsResponse = http.get('https://test.k6.io/contacts.php');
    check(contactsResponse, {
        'contacts page status is 200': (r) => r.status === 200,
    });
    errorRate.add(contactsResponse.status !== 200);
    responseTime.add(contactsResponse.timings.duration);
    contactsResponseTime.add(contactsResponse.timings.duration);
    requestRate.add(1);
    totalRequests.add(1);
    sleep(1);

    // Test news page
    const newsResponse = http.get('https://test.k6.io/news.php');
    check(newsResponse, {
        'news page status is 200': (r) => r.status === 200,
    });
    errorRate.add(newsResponse.status !== 200);
    responseTime.add(newsResponse.timings.duration);
    newsResponseTime.add(newsResponse.timings.duration);
    requestRate.add(1);
    totalRequests.add(1);
    sleep(1);
}

export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
  };
}
