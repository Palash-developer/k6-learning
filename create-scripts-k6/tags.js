import http from "k6/http";

export const options = {
  thresholds: {
    http_req_duration: ["p(95)<1200"],
    "http_req_duration{status:200}": ["p(95)<1200"],
    "http_req_duration{status:201}": ["p(95)<1200"],
  },
};

export default () => {
  http.get("https://f53816e73c6945deaedc4129c14e9ab8.api.mockbin.io/");
  http.get(
    "https://c20aea16114f44b392327fac9a251930.api.mockbin.io?mocky-delay=2s"
  );
};
