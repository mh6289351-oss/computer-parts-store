import fs from "node:fs"
const out = "public/categories"
fs.mkdirSync(out, {recursive:true})
const rect = (x,y,w,h,fill,rx=5,extra="") => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" '+extra+'/>'
const circle = (x,y,r,fill,extra="") => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>'
const path = (d,fill,extra="") => '<path d="'+d+'" fill="'+fill+'" '+extra+'/>'
const fan = (x,y,r) => {
 let s=circle(x,y,r,"url(#ring)",'stroke="#6e7191" stroke-width="2"')+circle(x,y,r*.83,"#171b2b",'stroke="#393e59" stroke-width="2"')
 for(let i=0;i<7;i++) s+=path("M "+x+" "+(y-r*.18)+" Q "+(x+r*.18)+" "+(y-r*.78)+" "+(x+r*.58)+" "+(y-r*.56)+" Q "+(x+r*.13)+" "+(y-r*.35)+" "+x+" "+y+" Z","url(#blade)",'transform="rotate('+(i*360/7)+' '+x+' '+y+')"')
 return s+circle(x,y,r*.2,"url(#metal)",'stroke="#a7a5c9" stroke-width="1"')+circle(x,y,r*.075,"#b6a2ff")
}
const screws = (x,y,w,h) => [[x,y],[x+w,y],[x,y+h],[x+w,y+h]].map(([a,b])=>circle(a,b,3,"#a9a9bb")+path("M "+(a-1.6)+" "+b+" h 3.2","none",'stroke="#34354a" stroke-width="1"')).join("")
const gpu = '<g transform="translate(22 5) rotate(-9 180 110)">'+
 path("M 45 89 L 327 89 L 347 105 L 347 153 L 324 165 L 45 151 Z","url(#edge)")+
 path("M 46 82 L 322 82 L 343 96 L 327 107 L 45 105 Z","url(#metal)")+
 rect(43,99,286,59,"url(#panel)",9,'stroke="#777394" stroke-width="1.5"')+
 rect(30,78,13,83,"url(#metal)",2)+rect(97,157,109,8,"#caa75e",1)+
 Array.from({length:22},(_,i)=>rect(100+i*4.6,158,2,6,"#5f4b2d",0)).join("")+
 [92,181,270].map(x=>fan(x,128,26)).join("")+screws(49,105,273,47)+
 path("M 57 96 H 314","none",'stroke="#ae8cff" stroke-width="2" opacity=".8"')+'</g>'
const cpu = '<g transform="translate(18 0) rotate(-12 190 110)">'+
 path("M 112 48 L 258 48 L 282 70 L 282 176 L 137 176 L 112 155 Z","url(#edge)")+
 rect(111,44,149,113,"url(#pcb)",7,'stroke="#568e99" stroke-width="2"')+
 Array.from({length:18},(_,i)=>rect(119+i*7.5,48,3,10,"#c4a76d",1)+rect(119+i*7.5,143,3,10,"#c4a76d",1)).join("")+
 rect(128,58,116,86,"url(#metal)",8,'stroke="#c3c1d1" stroke-width="2"')+
 rect(135,65,102,72,"url(#silver)",5)+
 path("M 142 76 H 227 M 142 80 H 214 M 142 121 H 184","none",'stroke="#656679" stroke-width="1.5" opacity=".65"')+
 rect(155,90,62,18,"#86879c",2)+screws(118,51,134,98)+'</g>'
const motherboard = '<g transform="translate(15 -5) rotate(-10 190 115)">'+
 rect(91,22,188,181,"url(#pcb)",8,'stroke="#6194a1" stroke-width="2"')+
 Array.from({length:13},(_,i)=>path("M "+(100+i*5)+" 190 V "+(142+i*2)+" H "+(146+i*3)+" V 106","none",'stroke="#5a8490" stroke-width="1" opacity=".65"')).join("")+
 rect(133,52,65,64,"url(#metal)",4)+rect(140,59,51,50,"url(#silver)",3)+
 [209,221,233,245].map(x=>rect(x,42,7,79,"#191b32",2,'stroke="#a58aee" stroke-width="1"')).join("")+
 [132,151,170].map(y=>rect(127,y,78,6,"url(#silver)",1)).join("")+
 rect(106,30,27,61,"url(#panel)",3)+rect(225,136,39,51,"url(#panel)",3)+
 rect(103,118,15,52,"#74758c",2)+screws(98,29,174,167)+'</g>'
const ram = '<g transform="translate(14 -5) rotate(-11 190 110)">'+
 [0,43].map((dy)=>'<g transform="translate(0 '+dy+')">'+rect(46,63,280,47,"url(#pcb)",5,'stroke="#63919a" stroke-width="1"')+
 Array.from({length:43},(_,i)=>rect(54+i*6.1,104,4,10,"#c6a359",1)).join("")+
 rect(47,59,278,36,"url(#panel)",6,'stroke="#77758b" stroke-width="1.5"')+
 path("M 56 64 H 314","none",'stroke="url(#glow)" stroke-width="4" stroke-linecap="round"')+
 Array.from({length:14},(_,i)=>path("M "+(58+i*18)+" 88 l 9 -14","none",'stroke="#656783" stroke-width="3"')).join("")+'</g>').join("")+'</g>'
const storage = '<g transform="translate(15 0) rotate(-13 190 110)">'+
 rect(39,84,310,62,"url(#pcb)",8,'stroke="#6194a1" stroke-width="2"')+
 rect(43,92,14,44,"#b49b61",1)+Array.from({length:7},(_,i)=>rect(41,94+i*6,15,2,"#62502c",0)).join("")+
 rect(75,92,246,43,"url(#panel)",5,'stroke="#74728c"')+
 path("M 89 100 H 304 M 89 106 H 278 M 89 112 H 250","none",'stroke="#7d61cf" stroke-width="2" opacity=".75"')+
 circle(336,115,5,"#171b2a",'stroke="#a9a9bb" stroke-width="2"')+'</g>'
const psu = '<g transform="translate(15 -1)">'+
 path("M 90 72 L 190 31 L 292 62 L 201 107 Z","url(#metal)",'stroke="#78798f" stroke-width="1.5"')+
 path("M 90 72 L 201 107 L 201 178 L 90 140 Z","url(#panel)",'stroke="#5e607d" stroke-width="1.5"')+
 path("M 201 107 L 292 62 L 292 135 L 201 178 Z","url(#edge)",'stroke="#5e607d" stroke-width="1.5"')+
 '<g transform="translate(190 68) scale(1 .49)">'+fan(0,0,41)+'</g>'+
 Array.from({length:8},(_,i)=>path("M "+(100+i*11)+" "+(89+i*3.5)+" v 38","none",'stroke="#666780" stroke-width="3" stroke-linecap="round"')).join("")+
 path("M 215 121 l 62 -30 M 215 130 l 62 -30 M 215 139 l 62 -30","none",'stroke="#44465f" stroke-width="3"')+'</g>'
const cooling = '<g transform="translate(17 -3) rotate(-7 185 110)">'+
 path("M 121 53 L 207 32 L 246 49 L 157 73 Z","url(#silver)")+
 path("M 121 53 L 157 73 L 157 157 L 121 137 Z","url(#metal)")+
 Array.from({length:13},(_,i)=>path("M 122 "+(59+i*6)+" l 35 20 l 83 -22","none",'stroke="#a9a8ba" stroke-width="2" opacity=".75"')).join("")+
 rect(153,67,89,91,"url(#panel)",8,'stroke="#838099" stroke-width="2"')+fan(197,112,39)+
 path("M 145 146 v 18 q 0 9 12 9 h 35 v -14","none",'stroke="#c29c6e" stroke-width="5" stroke-linecap="round"')+
 rect(141,170,70,9,"url(#metal)",3)+'</g>'
const accessories = '<g transform="translate(13 2) rotate(-9 183 110)">'+
 path("M 38 98 L 239 98 L 254 148 L 48 156 Z","url(#edge)")+
 rect(38,88,205,57,"url(#panel)",7,'stroke="#77758e" stroke-width="2"')+
 Array.from({length:4},(_,r)=>Array.from({length:13},(_,c)=>rect(46+c*14.5,94+r*10.5,11,7.5,"url(#key)",1,'stroke="#81809a" stroke-width=".5"')).join("")).join("")+
 rect(95,136,81,5,"url(#key)",1)+
 path("M 277 64 Q 306 64 311 97 L 315 119 Q 313 143 285 148 Q 262 144 258 122 L 257 97 Q 258 69 277 64 Z","url(#panel)",'stroke="#8985a1" stroke-width="2"')+
 path("M 284 66 l 2 37 M 259 104 Q 285 110 312 101","none",'stroke="#a486ff" stroke-width="2"')+
 rect(280,77,7,17,"url(#metal)",3)+'</g>'
const defs = '<defs>'+
 '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#242342"/><stop offset=".55" stop-color="#17182d"/><stop offset="1" stop-color="#111322"/></linearGradient>'+
 '<radialGradient id="halo"><stop stop-color="#7858dd" stop-opacity=".52"/><stop offset="1" stop-color="#7858dd" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="panel" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#555571"/><stop offset=".3" stop-color="#34364f"/><stop offset=".75" stop-color="#22243b"/><stop offset="1" stop-color="#39364e"/></linearGradient>'+
 '<linearGradient id="edge" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#484661"/><stop offset="1" stop-color="#141528"/></linearGradient>'+
 '<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c3c2d3"/><stop offset=".25" stop-color="#74778f"/><stop offset=".55" stop-color="#a3a5b8"/><stop offset="1" stop-color="#4b4d65"/></linearGradient>'+
 '<linearGradient id="silver" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d5d4df"/><stop offset=".45" stop-color="#a5a5b8"/><stop offset="1" stop-color="#797b94"/></linearGradient>'+
 '<linearGradient id="pcb" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#315c66"/><stop offset=".55" stop-color="#1b3546"/><stop offset="1" stop-color="#24334a"/></linearGradient>'+
 '<linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9186ba"/><stop offset=".4" stop-color="#34364d"/><stop offset=".7" stop-color="#6b628b"/><stop offset="1" stop-color="#26273c"/></linearGradient>'+
 '<linearGradient id="blade" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6e708e"/><stop offset="1" stop-color="#24263e"/></linearGradient>'+
 '<linearGradient id="key" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#74758e"/><stop offset="1" stop-color="#393b55"/></linearGradient>'+
 '<linearGradient id="glow"><stop stop-color="#57d8f5"/><stop offset=".5" stop-color="#9672ff"/><stop offset="1" stop-color="#ed75cf"/></linearGradient>'+
 '<pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 H 0 V 20" fill="none" stroke="#a899ff" stroke-opacity=".09" stroke-width="1"/></pattern>'+
 '<filter id="shadow" x="-30%" y="-40%" width="160%" height="200%"><feGaussianBlur stdDeviation="7"/></filter></defs>'
const art = {"gpu":gpu,"cpu":cpu,"motherboard":motherboard,"ram":ram,"storage":storage,"psu":psu,"case-cooling":cooling,"accessories":accessories}
for(const [name,subject] of Object.entries(art)) {
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 220" role="img">'+defs+
 rect(0,0,380,220,"url(#bg)",0)+rect(0,0,380,220,"url(#grid)",0)+
 '<ellipse cx="196" cy="108" rx="170" ry="105" fill="url(#halo)"/>'+
 '<ellipse cx="194" cy="183" rx="128" ry="14" fill="#090a17" opacity=".68" filter="url(#shadow)"/>'+
 subject+'</svg>'
 fs.writeFileSync(out+"/"+name+".svg",svg)
}