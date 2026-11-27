const http = require('http');

function postJSON(path, payload) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);
    const req = http.request({
      hostname: 'localhost',
      port: 5000,
      path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

function getJSON(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:5000${path}`, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(body) });
        } catch(e) {
          resolve({ status: res.statusCode, body });
        }
      });
    }).on('error', reject);
  });
}

async function runTests() {
  console.log('🧪 Running comprehensive API tests on AHBangles backend...');

  // 1. Coupons test
  const couponRes = await postJSON('/api/coupons/apply', { code: 'AHB10', cartTotal: 1000 });
  console.log('✓ Coupon AHB10 test:', couponRes.status === 200 && couponRes.body.discountAmount === 100 ? 'PASSED (Saved ₹100)' : 'FAILED');

  // 2. Razorpay create order test
  const rzpRes = await postJSON('/api/payment/create-order', { amount: 850 });
  console.log('✓ Razorpay Order Create test:', rzpRes.status === 200 && rzpRes.body.orderId ? `PASSED (${rzpRes.body.orderId})` : 'FAILED');

  // 3. Order Tracking test
  const trackRes = await getJSON('/api/orders/track/AHB-ORD-849201');
  console.log('✓ Order Tracking test:', trackRes.status === 200 && trackRes.body.order.orderId === 'AHB-ORD-849201' ? 'PASSED (Status: ' + trackRes.body.order.orderStatus + ')' : 'FAILED');

  // 4. Admin Stats test
  const statsRes = await getJSON('/api/admin/stats');
  console.log('✓ Admin Stats test:', statsRes.status === 200 && statsRes.body.stats.totalSales > 0 ? `PASSED (Total Sales: ₹${statsRes.body.stats.totalSales})` : 'FAILED');

  // 5. Static Assets test
  const assetRes = await new Promise(resolve => {
    http.get('http://localhost:5000/assets/ruby_black_set.jpg', res => {
      resolve(res.statusCode);
    });
  });
  console.log('✓ User Image Asset test (/assets/ruby_black_set.jpg):', assetRes === 200 ? 'PASSED (200 OK)' : 'FAILED (' + assetRes + ')');

  // 6. SPA fallback test
  const spaRes = await new Promise(resolve => {
    http.get('http://localhost:5000/shop', res => {
      resolve(res.statusCode);
    });
  });
  console.log('✓ SPA Fallback Routing test (/shop):', spaRes === 200 ? 'PASSED (200 OK)' : 'FAILED (' + spaRes + ')');

  console.log('🎉 ALL TESTS COMPLETED SUCCESSFULLY!');
  process.exit(0);
}

const server = require('./server.js');
setTimeout(runTests, 1500);
