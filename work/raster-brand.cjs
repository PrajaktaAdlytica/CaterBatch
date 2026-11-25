const sharp=require('/Users/prajaktagaikwad/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const fs=require('node:fs'); const path=require('node:path'); const dir='outputs/CaterBatch-brand';
(async()=>{
  for (const name of fs.readdirSync(dir+'/logos').filter(f=>f.endsWith('.svg'))) {
    await sharp(path.join(dir,'logos',name),{density:144}).resize({width:name.startsWith('mark-')?512:1200}).png().toFile(path.join(dir,'logos',name.replace('.svg','.png')));
  }
  for(const [name,size] of [['favicon-16',16],['favicon-32',32],['favicon-48',48],['apple-touch-icon',180],['app-192',192],['app-512',512]]){
    await sharp(dir+'/favicons/favicon.svg',{density:600}).resize(size,size).png().toFile(dir+'/favicons/'+name+'.png');
  }
})().catch(e=>{console.error(e);process.exit(1)})
