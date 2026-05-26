const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/news',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  res.on('data', (chunk) => {
    console.log(`Received ${chunk.length} bytes of data.`);
    const data = JSON.parse(chunk.toString());
    console.log(`Found ${data.length} news items`);
    if (data.length > 0) {
      console.log('First item:', {
        title: data[0].title,
        image: data[0].image ? data[0].image.substring(0, 100) + '...' : 'no image',
        hasContent: !!data[0].content
      });
    }
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.end();
