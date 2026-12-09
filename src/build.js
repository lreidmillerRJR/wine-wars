// usage: node build.js <siteUrl> [firebase-config.json] [outFile]
const fs=require('fs'),QR=require('/tmp/claude-0/s/989391238846/scratchpad/geo/node_modules/qrcode');
const url=process.argv[2]||'',conf=process.argv[3]?fs.readFileSync(process.argv[3],'utf8').trim():'null',out=process.argv[4]||__dirname+'/index.html';
let s=fs.readFileSync(__dirname+'/src4.html','utf8');
s=s.replace('/*MAP*/null',fs.readFileSync(__dirname+'/map.json','utf8')).replace('/*FIREBASE*/null',conf).replace('/*SCENES*/',()=>fs.readFileSync(__dirname+'/scenes.js','utf8')).replace('/*HOST*/{}',()=>fs.readFileSync(__dirname+'/host.json','utf8')).replace("/*BUILD*/",String(Date.now())).replace('/*MAPCODE*/',()=>fs.readFileSync(__dirname+'/mapcode.js','utf8'));
(async()=>{let q='';if(url){q=(await QR.toString(url+'#vote',{type:'svg',margin:0,errorCorrectionLevel:'M',color:{dark:'#1d0810',light:'#ffffff'}})).replace(/<\?xml[^>]*>/,'')}
s=s.replace('<!--QR-->',q||'<p style="color:#000">QR code appears once the site address is set</p>').replaceAll('JOINURL',url?url+'#vote':'');
fs.writeFileSync(out,s);console.log(out,s.length)})();
