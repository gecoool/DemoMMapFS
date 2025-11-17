// test/example.js
const fs = require('fs');
const path = require('path');
const mmapx = require('./lib/mmapx.node'); // load your compiled addon

const FILE = path.join(__dirname, 'large.txt'); // replace with a large file

function hrtimeToMs(hrtime) {
    return hrtime[0] * 1000 + hrtime[1] / 1e6;
}

function benchmarkFsRead() {
    console.log('Reading file with fs.readFileSync...');
    const start = process.hrtime();
    const data = fs.readFileSync(FILE);
    const end = process.hrtime(start);
    console.log(`fs.readFileSync: ${hrtimeToMs(end).toFixed(3)} ms`);
    console.log(`Data length: ${data.length}`);
}

function benchmarkMMap() {
    console.log('Reading file with mmapx...');
    const opts = { readOnly: true }; // adjust based on your addon options

    const start = process.hrtime();
    const handle = mmapx.openMap(FILE, opts); // returns your wrapped MMapHandle
    const end = process.hrtime(start);
    console.log(`mmapx.readFileSync: ${hrtimeToMs(end).toFixed(3)} ms`);

    // Access the mapped buffer (zero-copy Node.js Buffer)
    const buffer = mmapx.readFileSync(handle);
    console.log(`Mapped length: ${buffer.length}`);

    // Optional: inspect a slice
    console.log('First 64 bytes:', buffer.slice(0, 64).toString());

    // Cleanup
    mmapx.unmap(handle);
}

function main() {
    benchmarkFsRead();
    console.log('---');
    benchmarkMMap();
}

main();
