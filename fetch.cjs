const https = require('https');

function getImageUrl(filename) {
  return new Promise((resolve) => {
    https.get(`https://en.wikipedia.org/w/api.php?action=query&titles=File:${filename}&prop=imageinfo&iiprop=url&format=json`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const obj = JSON.parse(data);
          const pages = obj.query.pages;
          const pageId = Object.keys(pages)[0];
          resolve(pages[pageId].imageinfo[0].url);
        } catch (e) {
          resolve('error parsing');
        }
      });
    }).on('error', () => resolve('network error'));
  });
}

async function run() {
  const innova = await getImageUrl('Toyota_Innova_Crysta_2.4_ZX_(India)_front_view.jpg');
  const creta = await getImageUrl('2020_Hyundai_Creta_1.5_Titanium_(India)_front_view.jpg');
  const swift = await getImageUrl('2018_Maruti_Suzuki_Swift_ZDi_Plus_(India)_front_view.jpg');
const fs = require('fs');
  fs.writeFileSync('urls.txt', 'INNOVA=' + innova + '\nCRETA=' + creta + '\nSWIFT=' + swift);
}
run();
