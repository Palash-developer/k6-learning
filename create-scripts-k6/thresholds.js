import http from "k6/http";
import { sleep, check } from "k6";

const url = "https://test.k6.io";

export const options = {
  vus: 10,
  duration: "10s",
  thresholds: {
    http_req_duration: ["p(95)<100"],
    http_req_duration: ["max<2000"],
    http_req_failed: ["rate<0.01"],
    http_reqs: ["count>20"],
    http_reqs: ["rate<20"],
  },
  summaryTrendStats: ["min", "med", "avg", "p(90)", "p(95)", "p(99)", "max"],
};

export default () => {
  const res = http.get(url);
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
