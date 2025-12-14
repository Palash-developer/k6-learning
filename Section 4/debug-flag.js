import http from 'k6/http';

export default function () {
    const res = http.get('https://dummyjson.com/products');
    console.log(res);
}

// k6 run --http-debug filename.js
// k6 run --http-debug="full" filename.js