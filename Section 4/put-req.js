import http from 'k6/http';
import { sleep, check } from 'k6';

const BASE_URL = 'https://dummyjson.com/users/';

export const options = {
    thresholds: {
    // Error rates: less than 1% failed HTTP requests
    http_req_failed: ['rate<0.01'],

    // Latency SLOs (example values — change to your SLOs)
    http_req_duration: ['p(95)<500', 'p(90)<400'],

    // Overall checks success rate
    checks: ['rate>0.99'],

    // Per-check thresholds using a custom tag (see check usage below)
    // These use the tag name "check_tag" that we add to each check call
    'checks{check_tag:get_firstname_check}': ['rate>0.995'],
    'checks{check_tag:put_firstname_check}': ['rate>0.995'],
  },
}

export default function () {
    let id = 2;
    let res = http.get(`${BASE_URL}${id}`);
    let fName = res.json().firstName;
    check(
        res,
        {
            'status is 200': (r) => { return r.status === 200 },
            [`first name should be ${fName}`]: (r) => { return r.json().firstName === fName },
        },
        { check_tag: 'get_firstname_check' },
    );

    let newFirstName = 'Palash';

    res = http.put(
        `${BASE_URL}${id}`,
        JSON.stringify(
            {
                firstName: newFirstName,
            }
        ),
        {
            headers: { 'Content-Type': 'application/json' },
        },
    );

    check(
    res,
    {
      'status is 200 after PUT': (r) => r.status === 200,
      [`After PUT first name should be ${newFirstName}`]: (r) => {
        // response to /users/{id} PUT returns a single user object, not nested
        try {
          return r.json().firstName === newFirstName;
        } catch (e) {
          return false;
        }
      },
    },
    { check_tag: 'put_firstname_check' }
   );
    sleep(2);
}