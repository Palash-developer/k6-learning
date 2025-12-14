import http from 'k6/http';

export default function () {
    const res = http.get("https://quickpizza.grafana.com/test.k6.io/");
    console.log(res.status);
    console.log(res.body);
}
