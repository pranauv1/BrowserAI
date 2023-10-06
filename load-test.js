import http from 'k6/http';
import { group, check, sleep } from 'k6';

const API_URL = 'https://api.browserai.app/user';
const Landing_URL = 'http://browserai.app/';
const JWT_TOKEN = '';


export let options = {
     /*stages: [
        { duration: '1m', target: 50 },  // 50 RPS for 1 minute
        { duration: '2m', target: 100 }, // 100 RPS for 2 minutes
        { duration: '1m', target: 200 }, // 200 RPS for 1 minute
    ],*/
    vus: 200,
    duration: '1m',
    discardResponseBodies: true
}

export default function () {
    group("API Load Test", () => {
        let params = {
            headers: {
                'Authorization': `Bearer ${JWT_TOKEN}`,
            },
        };

        let apiRes = http.get(`${API_URL}`, params);
        check(apiRes, {
            'API Status Code': (r) => r.status === 200,
        });
    });

    group("Landing Page Load Test", () => {
        let landingRes = http.get(`${Landing_URL}`);
        check(landingRes, {
            'Landing Page Status Code': (r) => r.status === 200,
        });
    });

    sleep(1);
}