import*as F from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,tr=Math.trunc;
const[e0,e1,e2,e3,e4,e5,e6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const isE=v=>v?.e,fin=x=>isFinite(x)?x:e5;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v!=='string'){if(isE(v))throw v;return typeof v==='number'?v:+!!v}const m=NT.exec(v);if(!m)throw e1;return+m[1]/(m[2]?100:1)};
const toT=v=>{if(isE(v))throw v;return typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)};
const toB=v=>{if(typeof v!=='string'){if(isE(v))throw v;return v==null?!1:typeof v==='boolean'?v:v!==0}const u=v.toUpperCase();if(u==='TRUE')return!0;if(u==='FALSE')return!1;throw e1};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const od=(a,b)=>{const z=(v,w)=>v??(typeof w==='number'?0:typeof w==='string'?'':!1);a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a<b?-1:a>b?1:0};
const sT=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&rk(a)===rk(b);
const TK=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let DP;
function parse(src){
const ts=[];let m,at=0;TK.lastIndex=0;
while(at<src.length){
TK.lastIndex=at;if(!(m=TK.exec(src)))break;at=TK.lastIndex;
if(m[1])ts.push(['l',+m[1]]);
else if(m[2])ts.push(['l',m[2].slice(1,-1)]);
else if(m[3]){const s=m[3].replaceAll('$',''),p=s.split(':'),a=co(p[0]),b=p[1]?co(p[1]):a,c1=Math.min(a[0],b[0]),c2=Math.max(a[0],b[0]),r1=Math.min(a[1],b[1]),r2=Math.max(a[1],b[1]);ts.push(['g',c1,r1,c2,r2]);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)DP.push(r*32+c)}
else if(m[4])ts.push(['w',m[4].toUpperCase()]);
else ts.push(['o',m[5]])}
let i=0;
const op=v=>ts[i]?.[0]==='o'&&ts[i][1]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]?.[0]==='o'&&ops.includes(ts[i][1])){const o=ts[i++][1];a=['b',o,a,nx()]}return a};
const prim=()=>{const t=ts[i++];
if(t[0]==='l'||t[0]==='g')return t;
if(t[0]==='w'){if(op('(')){i++;const a=[];if(!op(')'))do{a.push(cmp())}while(op(',')&&i++);if(!op(')'))throw 0;i++;return['f',t[1],a]}if(t[1]==='TRUE')return['l',!0];if(t[1]==='FALSE')return['l',!1];return['n',t[1]]}
if(t[1]==='('){const e=cmp();if(!op(')'))throw 0;i++;return e}
throw 0};
const un=()=>(op('-')||op('+')?['u',ts[i++][1],un()]:prim());
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const pw=bin(pc,['^']),pr=bin(pw,['*','/']),sm=bin(pr,['+','-']),cc=bin(sm,['&']);
const cmp=bin(cc,['=','<>','<','>','<=','>=']);
return cmp()}
const rc=n=>n[0]==='g'?n:null;
const cl=function*(q){for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)yield V(c,r)};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cl(q)){if(isE(v))throw v;if(v===+v)o.push(v)}}else o.push(toN(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(sT(x,v)){const o=od(x,v);if(t===0){if(o===0)return k}else if(o==0||t*o<0)f=k;else break}k++}return f};
const FN={
SUM:[0,255,a=>fin(nm(a).reduce((s,v)=>s+v,0))],
AVERAGE:[0,255,a=>{const x=nm(a);return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):e0}],
MIN:[0,255,a=>{const x=nm(a);return x.length?Math.min(...x):0}],
MAX:[0,255,a=>{const x=nm(a);return x.length?Math.max(...x):0}],
COUNT:[0,255,a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q))if(v===+v)n++;continue}const v=ev(x);if(v===+v||v===!0||v===!1||NT.test(v))n++}return n}],
IF:[2,3,a=>{const c=toB(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):!1}],
VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return e4;const q=rc(a[1]);if(!q)return e1;const c=tr(toN(ev(a[2])));const p=a[3]?toB(ev(a[3])):!0;if(c<1)return e1;if(c>q[3]-q[1]+1)return e2;const k=lk(v,cl(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?e4:V(q[1]+c-1,q[2]+k)}],
INDEX:[2,3,a=>{const q=rc(a[0]);if(!q)return e1;let r=tr(toN(ev(a[1]))),c=1;if(a[2])c=tr(toN(ev(a[2])));else if(q[2]===q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)return e1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e2;return V(q[1]+c-1,q[2]+r-1)}],
MATCH:[2,3,a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return e4;const q=rc(a[1]);if(!q)return e1;let t=1;if(a[2])t=Math.sign(tr(toN(ev(a[2]))));if(q[2]-q[4]&&q[1]-q[3])return e4;const k=lk(v,cl(q),t);return k<0?e4:k+1}],
CONCAT:[0,255,a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)])s+=toT(v)}return s}],
LEFT:[1,2,a=>sd(a,1)],
RIGHT:[1,2,a=>sd(a,0)],
LEN:[1,1,a=>toT(ev(a[0])).length],
DATE:[3,3,a=>{const[y,m,d]=a.map(x=>tr(toN(ev(x))));if(y<1900||y>9999)return e5;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?e5:s}],
YEAR:[1,1,a=>pt(a,0)],
MONTH:[1,1,a=>pt(a,1)],
DAY:[1,1,a=>pt(a,2)]};
function sd(a,l){const t=toT(ev(a[0]));const n=a[1]?tr(toN(ev(a[1]))):1;if(n<0)return e1;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){const n=tr(toN(ev(a[0])));if(n<61||n>2958465)return e5;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
let A,C;
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'g':return n[1]===n[3]&&n[2]===n[4]?V(n[1],n[2]):e1;
case 'n':return e3;
case 'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return x===0?0:-x}
case 'p':{const x=toN(ev(n[1]));return x/100}
case 'f':{const d=FN[n[1]];return d?n[2].length>=d[0]&&n[2].length<=d[1]?d[2](n[2]):e1:e3}
case 'b':{const a=ev(n[2]);if(isE(a))throw a;return bn(n[1],a,ev(n[3]))}}}
function bn(op,a,b){
if(op==='&')return toT(a)+toT(b);
if('<=>'.includes(op[0])){if(isE(b))return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=toN(a),y=toN(b);
if(op==='+')return fin(x+y);if(op==='-')return fin(x-y);if(op==='*')return fin(x*y);
if(op==='/')return y===0?e0:fin(x/y);
if(x===0&&y===0)return e5;if(x===0&&y<0)return e0;return fin(x**y)}
const fm=v=>isE(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v==='string'?JSON.stringify(v):''+(v??0);
const V=(c,r)=>{const x=A[r*32+c];if(!x)return null;if(!x.f)return x.v;if(C.has(x))return e6;if(x.v===undefined){try{x.v=ev(x.a)??0}catch(e){x.v=e}}return x.v};
function wb(t){
A=[];const W=[];
for(const L of t.split('\n')){if(!L)continue;const[ref,s]=L.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};if(s[0]==='='){DP=[];x.a=parse(s.slice(1));x.dp=DP;x.f=1;W.push(x)}else x.v=!s?null:s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:+s===+s?+s:s;A[r*32+c]=x}
C=new Set();for(const f of W){const S=new Set,Q=[...f.dp];while(Q.length){const g=A[Q.pop()];if(g&&g.f&&!S.has(g)){if(g===f){C.add(f);break}S.add(g);Q.push(...g.dp)}}}
return W.map(x=>x.ref+'\t'+fm(V(x.c,x.r))+'\n').join('')}
for(const id of F.readdirSync(I)){const d=O+'/'+id;F.mkdirSync(d,{recursive:!0});F.writeFileSync(d+'/values.txt',wb(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
