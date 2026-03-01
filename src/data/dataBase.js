const fs = require('fs');
const path = require('path');

module.exports = {
  bannerCarousel: JSON.parse(fs.readFileSync(path.join(__dirname, 'banner.json'), 'utf-8')),
};
