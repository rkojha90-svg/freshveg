const sharp=require('sharp'),fs=require('fs'),path=require('path');
const res=path.join('android','app','src','main','res');
if(!fs.existsSync(res)){console.log('no android res');process.exit(0)}
const leaf='<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5-6.5 2.5-.9 4.5-2.5 6-4.5"/>';
const g='<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2fbf7a"/><stop offset="1" stop-color="#62d69f"/></linearGradient></defs>';
const fg='<g transform="translate(23.4 23.4) scale(2.55)" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">'+leaf+'</g>';
const full=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">${g}<rect width="108" height="108" fill="url(#g)"/>${fg}</svg>`;
const round=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">${g}<circle cx="54" cy="54" r="54" fill="url(#g)"/>${fg}</svg>`;
const fore=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">${fg}</svg>`;
const D={mdpi:[48,108],hdpi:[72,162],xhdpi:[96,216],xxhdpi:[144,324],xxxhdpi:[192,432]};
(async()=>{for(const[d,[s,f]]of Object.entries(D)){const dir=path.join(res,'mipmap-'+d);fs.mkdirSync(dir,{recursive:true});
 await sharp(Buffer.from(full)).resize(s,s).png().toFile(path.join(dir,'ic_launcher.png'));
 await sharp(Buffer.from(round)).resize(s,s).png().toFile(path.join(dir,'ic_launcher_round.png'));
 await sharp(Buffer.from(fore)).resize(f,f).png().toFile(path.join(dir,'ic_launcher_foreground.png'))}
 const v=path.join(res,'values');fs.mkdirSync(v,{recursive:true});
 fs.writeFileSync(path.join(v,'ic_launcher_background.xml'),'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#2FBF7A</color>\n</resources>\n');
 console.log('icons done')})();
