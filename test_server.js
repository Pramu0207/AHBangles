const http = require('http');

setTimeout(() => {
  http.get('http://localhost:5000/api/health', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('Health check status:', res.statusCode);
      console.log('Health check body:', data);

      http.get('http://localhost:5000/api/products', (pRes) => {
        let pData = '';
        pRes.on('data', chunk => pData += chunk);
        pRes.on('end', () => {
          const parsed = JSON.parse(pData);
          console.log('Products count:', parsed.count);
          console.log('First product:', parsed.products[0].name, 'Price: ₹' + parsed.products[0].price);
          console.log('Second product:', parsed.products[1].name, 'Price: ₹' + parsed.products[1].price);
          process.exit(0);
        });
      });
    });
  }).on('error', (err) => {
    console.error('Request failed:', err.message);
    process.exit(1);
  });
}, 2000);

require('./server.js');
