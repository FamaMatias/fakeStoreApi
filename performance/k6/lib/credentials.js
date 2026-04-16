import { SharedArray } from "k6/data";

const DEFAULT_CREDENTIALS_PATH = "../data/credentials.csv";
const credentialsPath = __ENV.CREDENTIALS_FILE || DEFAULT_CREDENTIALS_PATH;

function parseCredentials(csvContent) {
    return csvContent
        .split("\n")
        .filter((line) => line.trim().length > 0)
        .slice(1)
        .map((line) => {
            const [username, password] = line.split(",");
            return {
                username: (username || "").trim(),
                password: (password || "").trim(),
            };
        })
        .filter((item) => item.username.length > 0 && item.password.length > 0);
}

export const credentials = new SharedArray("credentials", function () {
    return parseCredentials(open(credentialsPath));
});

export function randomCredential() {
    if (!credentials.length) {
        throw new Error(`No hay credenciales validas en el archivo: ${credentialsPath}`);
    }

    return credentials[Math.floor(Math.random() * credentials.length)];
}
