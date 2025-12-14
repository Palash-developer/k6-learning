import http from 'k6/http';
import { sleep } from 'k6';


export default function () {
    http.get('https://quickpizza.grafana.com/');
    sleep(1);
}
// k6 run .\export-json.js --summary-export=result.json  [not all details are included]
// k6 run .\export-json.js --out json=full_result.json   [all details are included]