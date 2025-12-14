import http from 'k6/http';
import { check, sleep } from 'k6';
import { urls, options } from './config.js';

// Export the options from config.js
export { options };

export default () => {
    const responseHome = http.get(urls.baseurl);
    console.log("Status: ", responseHome.status);
    check(responseHome, {
        'Status was 200 for Home': (res) => res.status === 200,
        'Page contains title for Home': (res) => res.body.includes('k6'),
    });

    sleep(1);

    const responseContacts = http.get(urls.baseurl + urls.contacts);
    console.log("Status: ", responseContacts.status);
    check(responseContacts, {
        'Status was 200 for Contacts': (res) => res.status === 200,
        'Page contains title for Contacts': (res) => res.body.includes('Contact us'),
    });

    sleep(3);
}