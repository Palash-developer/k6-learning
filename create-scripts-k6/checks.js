import http from "k6/http";
import { sleep, check } from "k6";

const url = "https://test.k6.io";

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
