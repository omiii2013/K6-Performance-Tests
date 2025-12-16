import http from 'k6/http';
import { check, sleep } from 'k6';


export let options = {
    vus: 10,
    duration: '10s',
    iterations: 50,
};

export default function () {
    let res = http.get('https://test.k6.io');
}