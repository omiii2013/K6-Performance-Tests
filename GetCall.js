import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {

    vus: 20,
    iterations: 100,
};

// Example of adding headers, cookies, and tags to the GET request
// let params = {
//     headers: {
//         'Content-Type': 'application/json',
//     },
//     cookie: 'session_id=abc123',
//     tag: { test_tag: 'get_call' },
// }

export default function () {

    let res = http.get('https://test.k6.io', params);

    check(res, {
        'is status 200': (r) => r.status === 200,
    });

}
