import http from "k6/http";
import { sleep, check } from "k6";
import exec from "k6/execution";
import { Counter, Trend } from "k6/metrics";

// import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// export function handleSummary(data) {
//   return {
//     "summary.html": htmlReport(data),
//   };
// }

const url = "https://quickpizza.grafana.com/test.k6.io/";

const cou = new Counter("counter_metric");
const news_page_response_time = new Trend("news_page_response_time");

export const options = {
  vus: 10,
  duration: "10s",
  thresholds: {
    http_req_duration: ["p(95)<100"],
    http_req_duration: ["max<2000"],
    http_req_failed: ["rate<0.02"],
    http_reqs: ["count>20"],
    http_reqs: ["rate<20"],
    checks: ["rate>0.98"],
    counter_metric: ["count>=5"],
    news_page_response_time: ["p(95)<300", "p(99)<250"],
  },
  summaryTrendStats: ["min", "med", "avg", "p(90)", "p(95)", "p(99)", "max"],
};

export default () => {
  const res = http.get(
    url + (exec.scenario.iterationInTest == 3 ? "/news.php" : "")
  );
  check(res, {
    "status is 200": (res) => {
      return res.status === 200;
    },
    "body contains QuickPizza in page title": (res) => {
      return res.body.includes("QuickPizza");
    },
  });
  cou.add(1);
  news_page_response_time.add(res.timings.duration);
  sleep(1);
};
