import http from 'k6/http';
import {check} from 'k6';

export default function () {
    let res = http.get('https://dummyjson.com/products');
    let productID = res.json().products[1].id;
    let productName = res.json().products[1].title;

    res = http.get(`https://dummyjson.com/products/${productID}`);

    console.log(res.headers['X-Frame-Options']);
    console.log(res.headers['Content-Type']);

    check(
        res,
        {
            'status is 200': (res) => { return res.status === 200; },
            [`item title contains ${productName}`]: (res) => { return res.json().title === productName },
        },
    );
}
