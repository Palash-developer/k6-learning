import http from 'k6/http';
import { sleep, check } from 'k6';

const BASE_URL = 'https://dummyjson.com/users/';
const createUser = 'add';
let deleteUserID;
let firstName = 'Palash';
let lastName = 'Dutta Banik';

export const options = {
    thresholds: {
        // -----------------------------
        // CREATE USER API THRESHOLDS
        // -----------------------------
        'checks{check_tag:create_user_response}': [
            'rate>0.95',             // At least 95% of create-user checks must pass
        ],
        'http_req_duration{check_tag:create_user_response}': [
            'p(90)<300',             // 90% requests must finish <300ms
            'p(95)<500',             // 95% requests must finish <500ms
        ],
        'http_req_failed{check_tag:create_user_response}': [
            'rate<0.01',             // <1% failure rate
        ],

        // -----------------------------
        // DELETE USER API THRESHOLDS
        // -----------------------------
        'checks{check_tag:delete_user_response}': [
            'rate>0.95',             // At least 95% delete checks must pass
        ],
        'http_req_duration{check_tag:delete_user_response}': [
            'p(90)<300',
            'p(95)<500',
        ],
        'http_req_failed{check_tag:delete_user_response}': [
            'rate<0.01',
        ],

        // -----------------------------
        // GLOBAL THRESHOLDS
        // -----------------------------
        'http_req_duration': [
            'avg<400',               // Average of entire test should be under 400ms
        ],
        'http_req_failed': [
            'rate<0.02',             // Global failure rate under 2%
        ],
    },
}


export default function () {
    const createUserResponse = http.post(
        `${BASE_URL}${createUser}`,
        JSON.stringify({
            firstName: firstName,
            lastName: lastName,
        }),
        {
            headers: {
                'Content-Type': 'application/json'
            },
        },
    );

    check(
        createUserResponse,
        {
            'status is 201 - created': (res) => { return res.status === 201 },
            [`storing the created user id`]: (res) => { 
                try {
                    deleteUserID = res.json().id;
                    return deleteUserID;
                } catch (error) {
                    return error;
                }
            },
            [`check for the ${firstName} and ${lastName} are same`]: (res) => {
                try {
                    return res.json().firstName === firstName && res.json().lastName === lastName;
                } catch (error) {
                    return false;
                }
            },
        },
        {
            check_tag: 'create_user_response',
        },
    );

    let deleteResponse = http.del(
        `${BASE_URL}${deleteUserID}`
    );

    check(
        deleteResponse,
        {
            'status is 200 or 404 (acceptable for dummyjson)': (res) => res.status === 200 || res.status === 404,
            'isDeleted flag true when present': (res) => {
                try {
                    const j = res.json();
                    // Only assert isDeleted if the field exists in response
                    if (typeof j.isDeleted !== 'undefined') {
                        return j.isDeleted === true;
                    }
                    // if field not present (e.g. 404 body) - treat as non-failing for dummyjson
                    return true;
                } catch (err) {
                    // if body isn't JSON, do not fail the test for dummyjson
                    return res.status === 404;
                }
            },
        },
        { check_tag: 'delete_user_response' },
    );
    sleep(2);
}