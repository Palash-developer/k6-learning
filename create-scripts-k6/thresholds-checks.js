import http from "k6/http";
import { sleep, check } from "k6";
import exec from "k6/execution";

const url = "https://quickpizza.grafana.com/test.k6.io/";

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
  sleep(1);
};
