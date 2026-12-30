// person.json: one person {name,date,time,birth,home} or a family {people:[...],home,dates}. The design is in site/wall.js
// Usage: node wall/make.js person.json out.html [en]
const fs=require('fs'),W=require('../site/wall.js')(JSON.parse(fs.readFileSync(process.argv[2],'utf8')),process.argv[4]==='en'?1:0);
fs.writeFileSync(process.argv[3],`<!DOCTYPE html><html lang="te"><meta charset="utf-8"><title>2027 అదృష్ట క్యాలెండర్</title><link href="https://fonts.googleapis.com/css2?family=Anek+Telugu:wght@400;500;600;700;800&family=Ramabhadra&display=block" rel="stylesheet"><style>${W.css}</style><body class="${process.argv[4]==='en'?'en':''}">${W.pages.join('')}</body></html>`);
console.log(JSON.stringify(W.info));
