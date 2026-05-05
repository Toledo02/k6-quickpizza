import http from "k6/http";
import { check, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

export const options = {
    vus: 1,
    duration: "1s",
    thresholds: {
        http_req_failed: ["rate<0.05"],
        http_req_duration: ["p(95)<500"],
    }
};

export default function () {
    const res = http.get(`${BASE_URL}/api/quotes`);
    check(res, {
        "status is 200": (r) => r.status === 200,
    });
    sleep(1);
}

export function handleSummary(data) {
    return {
        "results/smoke.html": htmlReport(data),
    };
}
