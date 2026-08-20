const https = require('https');
const fs = require('fs');

const url = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/ToyCar/glTF-Binary/ToyCar.glb';
const path = 'public/car.glb';

const file = fs.createWriteStream(path);

https.get(url, (response) => {
  if (response.statusCode === 302 || response.statusCode === 301) {
    console.log("Redirecting to: ", response.headers.location);
    https.get(response.headers.location, (res) => {
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('Download completed');
      });
    }).on('error', (err) => {
      fs.unlink(path, () => {});
      console.error('Error downloading:', err.message);
    });
  } else {
    response.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Download completed');
    });
  }
}).on('error', (err) => {
  fs.unlink(path, () => {});
  console.error('Error:', err.message);
});
