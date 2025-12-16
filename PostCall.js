import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
    vus: 10,
    duration: '10s',
};

const url = 'https://reqres.in/api/users';

// const payload1 = open('./payload.json');
let payload = {
    "name": "Omii",
    "job": "Technical Manager"
};

export default function () {
    const res = http.post(url, payload, { headers: { 'Content-Type': 'application/json' } });

    check(res, {
        'Status Code Validation': (r) => r.status === 201
    });
}
