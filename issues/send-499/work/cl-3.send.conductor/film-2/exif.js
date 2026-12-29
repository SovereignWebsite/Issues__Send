// #499 film 2: a small EXIF writer and reader (no packages). node exif.js some.jpg prints what a JPEG says about itself.
// Small EXIF reader/writer (big-endian TIFF), enough for this film.
const T={ASCII:2,SHORT:3,LONG:4,RATIONAL:5};
function buildExif(){
  const ifd0=[[0x010F,T.ASCII,'Madeup\0'],[0x0110,T.ASCII,'Pretend Phone 1\0'],[0x0112,T.SHORT,[1]],[0x0132,T.ASCII,'2026:07:04 09:30:00\0'],[0x8769,T.LONG,[0]],[0x8825,T.LONG,[0]]];
  const exif=[[0x9003,T.ASCII,'2026:07:04 09:30:00\0']];
  const gps=[[0x0000,1,[2,3,0,0]],[0x0001,T.ASCII,'N\0'],[0x0002,T.RATIONAL,[[54,1],[0,1],[0,1]]],[0x0003,T.ASCII,'E\0'],[0x0004,T.RATIONAL,[[3,1],[0,1],[0,1]]]];
  const size={1:1,2:1,3:2,4:4,5:8};
  const buf=Buffer.alloc(4096); let off=8; buf.write('MM',0); buf.writeUInt16BE(42,2); buf.writeUInt32BE(8,4);
  const layout=(entries)=>{const start=off; off+=2+entries.length*12+4; return start;};
  const write=(start,entries,next=0)=>{buf.writeUInt16BE(entries.length,start); entries.forEach(([tag,type,val],i)=>{const e=start+2+i*12; buf.writeUInt16BE(tag,e); buf.writeUInt16BE(type,e+2);
    let bytes; if(type===T.ASCII) bytes=Buffer.from(val,'latin1'); else if(type===1) bytes=Buffer.from(val); else if(type===T.SHORT){bytes=Buffer.alloc(2*val.length); val.forEach((v,k)=>bytes.writeUInt16BE(v,2*k));}
    else if(type===T.LONG){bytes=Buffer.alloc(4*val.length); val.forEach((v,k)=>bytes.writeUInt32BE(v,4*k));} else {bytes=Buffer.alloc(8*val.length); val.forEach(([n,d],k)=>{bytes.writeUInt32BE(n,8*k);bytes.writeUInt32BE(d,8*k+4);});}
    const count=type===T.ASCII||type===1?bytes.length:val.length; buf.writeUInt32BE(count,e+4);
    if(bytes.length<=4) bytes.copy(buf,e+8); else {buf.writeUInt32BE(off,e+8); bytes.copy(buf,off); off+=bytes.length+(bytes.length%2);} }); buf.writeUInt32BE(next,start+2+entries.length*12);};
  const s0=layout(ifd0), sE=layout(exif), sG=layout(gps);
  ifd0[4][2]=[sE]; ifd0[5][2]=[sG];
  write(s0,ifd0); write(sE,exif); write(sG,gps);
  const tiff=buf.subarray(0,off); const body=Buffer.concat([Buffer.from('Exif\0\0','latin1'),tiff]);
  const seg=Buffer.alloc(4); seg.writeUInt16BE(0xFFE1,0); seg.writeUInt16BE(body.length+2,2); return Buffer.concat([seg,body]);
}
function insertExif(jpg){ if(jpg.readUInt16BE(0)!==0xFFD8) throw new Error('not a JPEG'); return Buffer.concat([jpg.subarray(0,2),buildExif(),jpg.subarray(2)]); }
// Read: list APP segments and parse EXIF tags we care about.
function readExif(jpg){
  const out={segments:[],tags:{}}; let i=2;
  while(i<jpg.length){ if(jpg[i]!==0xFF) break; const m=jpg[i+1]; if(m===0xDA||m===0xD9) break; const len=jpg.readUInt16BE(i+2); const data=jpg.subarray(i+4,i+2+len);
    out.segments.push('FF'+m.toString(16).toUpperCase()+' '+len+(m>=0xE0&&m<=0xEF?' '+data.subarray(0,12).toString('latin1').replace(/[^\x20-\x7e]/g,'.'):''));
    if(m===0xE1&&data.subarray(0,6).toString('latin1')==='Exif\0\0') parseTiff(data.subarray(6),out.tags);
    i+=2+len; }
  out.hasGPS=Object.keys(out.tags).some(k=>k.startsWith('GPS')); return out;
}
function parseTiff(t,tags){ const le=t.toString('latin1',0,2)==='II'; const u16=(o)=>le?t.readUInt16LE(o):t.readUInt16BE(o), u32=(o)=>le?t.readUInt32LE(o):t.readUInt32BE(o);
  const names={0x010F:'Make',0x0110:'Model',0x0132:'DateTime',0x9003:'DateTimeOriginal',0x8769:'ExifIFD',0x8825:'GPSIFD',0x0112:'Orientation',1:'GPSLatitudeRef',2:'GPSLatitude',3:'GPSLongitudeRef',4:'GPSLongitude',0:'GPSVersionID'};
  const walk=(o,pre)=>{ const n=u16(o); for(let k=0;k<n;k++){ const e=o+2+k*12, tag=u16(e), type=u16(e+2), cnt=u32(e+4); const sz={1:1,2:1,3:2,4:4,5:8,7:1}[type]||1; const vo=sz*cnt>4?u32(e+8):e+8;
      let v; if(type===2) v=t.toString('latin1',vo,vo+cnt).replace(/\0+$/,''); else if(type===3) v=u16(vo); else if(type===4) v=u32(vo); else if(type===5) v=[...Array(cnt)].map((_,j)=>u32(vo+8*j)/u32(vo+8*j+4)); else v=[...t.subarray(vo,vo+cnt)];
      const name=(pre==='GPS'?(names[tag]||'GPS_'+tag):(names[tag]||'tag_0x'+tag.toString(16))); tags[name]=v;
      if(tag===0x8769&&pre!=='GPS') walk(v,'E'); if(tag===0x8825&&pre!=='GPS') walk(v,'GPS'); } };
  walk(u32(4),'0'); }
module.exports={insertExif,readExif};
if(require.main===module){ const fs=require('fs'); console.log(JSON.stringify(readExif(fs.readFileSync(process.argv[2])),null,1)); }
