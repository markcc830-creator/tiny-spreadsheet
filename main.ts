import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),K=v=>v?.e,J=x=>isFinite(x)?x:E(e3),e1='#VALUE!',e2='#DIV/0!',e3='#NUM!',e4='#REF!',e5='#N/A',e6='#CIRC!',e7='#NAME?';
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const t=[];let m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},p=()=>{const x=t[i++];if(!x)return['l',0];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const r=x[3].replace(/\$/g,'').split(':').map(at),u=r[0],v=r[1]||u;return['g',u[0]<v[0]?u[0]:v[0],u[1]<v[1]?u[1]:v[1],u[0]>v[0]?u[0]:v[0],u[1]>v[1]?u[1]:v[1],!r[1]]}if(x[4]){const w=x[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a]}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w]}const e=c();i++;return e},u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p()),q=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},c=b(b(b(b(b(q,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return c()}
const Y=(y,m,d)=>(Date.UTC(y,m-1,d)+2209161600000)/864e5,C=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
function wb(text){
const S=new Map();
for(const line of text.split('\n')){
if(!line)continue;
const b=line.indexOf('\t'),f=line.slice(0,b),s=line.slice(b+1),[c,r]=at(f),x={c,r,ref:f};
if(s[0]==='=')x.a=parse(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S.set(r*32+c,x)}
const Q=[...S.values()].filter(x=>x.a),D=new Map();
for(const f of Q){
const s=new Set();
const w=n=>{if(n[0]==='g'){if(n[5]){const g=S.get(n[2]*32+n[1]);if(g&&g.a)s.add(g)}else for(const g of Q)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g)}else if(n[0]==='f')for(const a of n[2])w(a);else if(n[0]==='b'){w(n[2]);w(n[3])}else if(n[2])w(n[2]);else if(n[0]==='p')w(n[1])};
w(f.a);D.set(f,[...s])}
const Z=new Set();
for(const f of Q){
const e=new Set([f]),t=[f];
while(t.length){const v=t.pop();for(const y of D.get(v)){if(y===f){Z.add(f);t.length=0;break}if(!e.has(y)){e.add(y);t.push(y)}}}}
const g=(c,r)=>{const x=S.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Z.has(x))return E(e6);x.v??=ev(x.a)??0;return x.v};
const R=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(K(v))return v;if(typeof v=='boolean')return v?1:0;const m=R.exec(v);return m?m[4]?+m[1]/100:+m[1]:E(e1)},A=v=>{if(typeof v=='string')return v;if(v==null)return'';if(K(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))},B=v=>{if(typeof v=='boolean')return v;if(K(v))return v;if(v==null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E(e1)};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2,O=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);
const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;
if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}
return a<b?-1:a>b?1:0},V=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o},U=a=>{const o=[];for(const n of a)for(const v of n[0]==='g'?V(n):[N(ev(n))]){if(K(v))return v;typeof v=='number'&&o.push(v)}return o};
const j=(v,l,t)=>{let f=-1;for(let z=0;z<l.length;z++){const x=l[z];if(x==null||K(x)||k(x)!==k(v))continue;const o=O(x,v);if(t===0){if(o===0)return z}else if(t===1?o<=0:o>=0)f=z;else break}return f},X=v=>K(v)?v:Math.trunc(v),n=(a,l,h)=>a.length>=l&&a.length<=h,sm=x=>x.reduce((s,y)=>s+y,0),w2=x=>X(N(ev(x)));
const N2=(a,f)=>{const x=U(a);return K(x)?x:f(x)},d=(a,l)=>{if(!n(a,1,2))return E(e1);const t=A(ev(a[0]));if(K(t))return t;const m=a.length===2?w2(a[1]):1;if(K(m))return m;if(m<0)return E(e1);return l?t.slice(0,m):m===0?'':t.slice(-m)},h=(a,k)=>{if(!n(a,1,1))return E(e1);let m=N(ev(a[0]));if(K(m))return m;m=Math.floor(m);return m>=61&&m<=2958465?C(m-25569)[k]:E(e3)};
const H={
SUM:a=>N2(a,x=>J(sm(x))),
AVERAGE:a=>N2(a,x=>x.length?J(sm(x)/x.length):E(e2)),
MIN:a=>N2(a,x=>x.length?Math.min(...x):0),
MAX:a=>N2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let m=0;for(const x of a){if(x[0]==='g'){for(const v of V(x))typeof v=='number'&&m++}else{const v=ev(x);if(typeof v=='number')m++;else if(typeof v=='boolean'||(typeof v=='string'&&!K(N(v))))m++}}return m},
IF:a=>{if(!n(a,2,3))return E(e1);const c=B(ev(a[0]));if(K(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!n(a,3,4))return E(e1);const v=ev(a[0]);if(K(v))return v;if(v==null)return E(e5);const q=a[1];if(q[0]!=='g')return E(e1);const c=w2(a[2]);if(K(c))return c;const p=a.length===4?B(ev(a[3])):true;if(K(p))return p;if(c<1)return E(e1);if(c>q[3]-q[1]+1)return E(e4);const z=j(v,V([,q[1],q[2],q[1],q[4]]),p?1:0);return z<0?E(e5):g(q[1]+c-1,q[2]+z)},
INDEX:a=>{if(!n(a,2,3))return E(e1);const q=a[0];if(q[0]!=='g')return E(e1);let r=w2(a[1]);if(K(r))return r;let c=1;if(a.length===3){c=w2(a[2]);if(K(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E(e1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(e4);return g(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!n(a,2,3))return E(e1);const v=ev(a[0]);if(K(v))return v;if(v==null)return E(e5);const q=a[1];if(q[0]!=='g')return E(e1);let t=a.length===3?w2(a[2]):1;if(K(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return E(e5);const z=j(v,V(q),t);return z<0?E(e5):z+1},
CONCAT:a=>{let s='';for(const x of a){for(const v of x[0]==='g'?V(x):[ev(x)]){const t=A(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>d(a,1),RIGHT:a=>d(a,0),
LEN:a=>{if(!n(a,1,1))return E(e1);const t=A(ev(a[0]));return K(t)?t:t.length},
DATE:a=>{if(!n(a,3,3))return E(e1);const p=a.map(w2);for(const v of p)if(K(v))return v;if(p[0]<1900||p[0]>9999)return E(e3);const s=Y(p[0],p[1],p[2]);return s>=61&&s<=2958465?s:E(e3)},
YEAR:a=>h(a,0),MONTH:a=>h(a,1),DAY:a=>h(a,2)};
function bn(op,a,b){
if(op==='&')return((s)=>K(s)?s:((t)=>K(t)?t:s+t)(A(b)))(A(a));
if('<=>'.includes(op[0])){if(K(a))return a;if(K(b))return b;const o=O(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;
if(op==='/')return y===0?E(e2):J(x/y);
if(op==='^'){if(x===0&&y===0)return E(e3);if(x===0&&y<0)return E(e2);const p=Math.pow(x,y);return Number.isNaN(p)?E(e3):J(p)}
return J({'+':x+y,'-':x-y,'*':x*y}[op])}
function ev(n){
switch(n[0]){
case 'l':return n[1];
case 'g':return n[5]?g(n[1],n[2]):E(e1);
case 'm':return E(e7);
case 'n':return n[1]==='+'?ev(n[2]):((x)=>K(x)?x:-x||0)(N(ev(n[2])))
case 'p':return((x)=>K(x)?x:x/100)(N(ev(n[1])));
case 'f':return(H[n[1]]||(_=>E(e7)))(n[2]);
case 'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>K(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
return Q.map(f=>f.ref+'\t'+fm(g(f.c,f.r))+'\n').join('')}
for(const id of D(I)){
const p='/'+id;
M(O+p,{recursive:!0});
const t=R(I+p+'/workbook.txt')+'';let o='';
try{o=wb(t)}catch{}
W(O+p+'/values.txt',o)}
