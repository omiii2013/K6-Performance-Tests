import http from 'k6/http';
import { check, sleep } from 'k6';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import faker from 'https://cdnjs.cloudflare.com/ajax/libs/Faker/3.1.0/faker.min.js';

export let options = {
    vus: 10,
    duration: '5s',
};

const url = 'https://reqres.in/api/users';
const payload = {

    "name": randomString(7),
    // For adding dynamic last name with starting 'LN'
    // "lastname" : 'LN' + randomString(5),

    "Firstname": faker.name.firstName(),
    "City": faker.address.city(),
    "job": "Technical Manager"
}

export default function () { 

    let res = http.post(url, payload, { headers: { 'Content-Type': 'application/json' } });
    console.log(payload);
    console.log(res);


}