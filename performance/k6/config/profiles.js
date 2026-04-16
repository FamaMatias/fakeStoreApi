const DEFAULT_TEST_TYPE = "load";

const TEST_PROFILES = {
    load: {
        //description: "Carga constante con 20 VUs durante 1 minuto.",
        description: "Carga constante objetivo de 21 TPS (>=20) durante 1 minuto.",
        scenario: {
            //executor: "constant-vus",
            //vus: 20,
            executor: "constant-arrival-rate",
            rate: 21,
            timeUnit: "1s",
            preAllocatedVUs: 40,
            maxVUs: 200,
            duration: "1m",
        },
    },
    stress: {
        description: "Escalado gradual para identificar el punto de ruptura.",
        scenario: {
            executor: "ramping-arrival-rate",
            startRate: 20,
            timeUnit: "1s",
            preAllocatedVUs: 50,
            maxVUs: 120,
            stages: [
                { duration: "30s", target: 30 },
                { duration: "30s", target: 60 },
                { duration: "30s", target: 100 },
                { duration: "30s", target: 120 },
                { duration: "30s", target: 20 },
            ],
        },
    },
    spike: {
        description: "Pico de trafico corto y una recuperacion rapida.",
        scenario: {
            executor: "ramping-arrival-rate",
            startRate: 10,
            timeUnit: "1s",
            preAllocatedVUs: 80,
            maxVUs: 200,
            stages: [
                { duration: "15s", target: 10 },
                { duration: "30s", target: 150 },
                { duration: "15s", target: 150 },
                { duration: "30s", target: 10 },
            ],
        },
    },
};

export function resolveProfile(testType = __ENV.TEST_TYPE) {
    const normalizedTestType = (testType || DEFAULT_TEST_TYPE).toLowerCase();
    const profile = TEST_PROFILES[normalizedTestType] || TEST_PROFILES[DEFAULT_TEST_TYPE];

    return {
        name: normalizedTestType in TEST_PROFILES ? normalizedTestType : DEFAULT_TEST_TYPE,
        description: profile.description,
        scenario: profile.scenario,
    };
}

export const availableProfiles = Object.keys(TEST_PROFILES);
