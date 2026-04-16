import { check } from "k6";
import http from "k6/http";
import { Rate } from "k6/metrics";
import { resolveProfile } from "../config/profiles.js";
import { defaultThresholds } from "../config/thresholds.js";
import { randomCredential } from "../lib/credentials.js";

const BASE_URL = __ENV.BASE_URL || "https://fakestoreapi.com";
const LOGIN_ENDPOINT = "/auth/login";
const URL = `${BASE_URL}${LOGIN_ENDPOINT}`;
const profile = resolveProfile();
const errorRate = new Rate("error_rate");

export const options = {
    scenarios: {
        login: profile.scenario,
    },
    thresholds: {
        http_req_duration: defaultThresholds.http_req_duration,
        checks: defaultThresholds.checks,
        http_req_failed: defaultThresholds.http_req_failed,
        error_rate: ["rate<0.03"],
        // Objetivo de throughput del ejercicio: al menos 20 TPS
        http_reqs: ["rate>20"],
    },
};

export function setup() {
    console.log(
        `Perfil activo: ${profile.name}. ${profile.description} URL objetivo: ${URL}`
    );
}

export default function () {
    const credential = randomCredential();
    const payload = JSON.stringify({
        username: credential.username,
        password: credential.password,
    });

    const response = http.post(URL, payload, {
        headers: { "Content-Type": "application/json" },
        tags: { scenario: profile.name },
    });

    const is201 = response.status === 201;

    if (__VU === 1 && __ITER < 3 && !is201) {
        console.log(
            `Login NO-201. status=${response.status} body=${String(response.body).slice(0, 300)}`
        );
    }

    // Alimenta la metrica `error_rate` para validar el umbral rate<0.03
    errorRate.add(!is201);

    check(response, {
        "status es 201": (r) => r.status === 201,
        "response time < 1.5s": (r) => r.timings.duration < 1500,
    });
}
