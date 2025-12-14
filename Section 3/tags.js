import http from 'k6/http';

export const options = {
  thresholds: {
    // Fast ones (200) must be < 1s
    'http_req_duration{status:200}': ['p(95)<1000'],
    // Slow ones (201) allowed up to 5s
    'http_req_duration{status:201}': ['p(95)<1000'],
  },
};

export default function () {
  http.get('http://localhost:3000/test');             // 200 OK, fast
  http.get('http://localhost:3000/test?delay=3000');  // 201 Created, ~3s
}
