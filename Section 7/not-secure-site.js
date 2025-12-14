import http from 'k6/http';
import { sleep } from 'k6';


export default function () {
    http.get('https://self-signed.badssl.com/');
    sleep(1);
}

//  k6 run .\not-secure-site.js --vus 1 --duration 10s --iterations 1 --insecure-skip-tls-verify
//  --insecure-skip-tls-verify => bypass the secure ssl certificate checking  