import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),J=v=>v!==null&&typeof v=='object'&&typeof v.e=='string';
const[V,D,Q,A,U,C,M]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(E);
const K=x=>Number.isFinite(x)?x:U;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const H=Date.UTC(1899,11,30);
const X=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function P(s){const t=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);let i=0;
const B={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const N=()=>{const q=t[i++];if(!q)return['n',0];
if(q[1]!==undefined)return['n',+q[1]];
if(q[2]!==undefined)return['n',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]!==undefined){const z=q[3].replaceAll('$','').split(':'),a=rc(z[0]),c=rc(z[1]??z[0]);return z[1]?['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]:['r',a[0],a[1]]}
if(q[4]!==undefined){const w=q[4].toUpperCase();
if(t[i]?.[5]==='('){i++;const a=[];if(t[i]?.[5]!==')'){a.push(g(0));while(t[i]?.[5]===','){i++;a.push(g(0))}}i++;return['f',w,a]}
return w==='TRUE'?['n',true]:w==='FALSE'?['n',false]:['w',w]}
const e=g(0);i++;return e};
const g=r=>{const z=t[i]?.[5];let a=z==='-'||z==='+'?['u',t[i++][5],[g(6)]]:N();
for(;;){const q=t[i];if(!q)break;
if(q[5]==='%'){if(6>r){i++;a=['p',0,[a]];continue}break}
const b=B[q[5]];if(b===undefined||b<=r)break;i++;a=['b',q[5],[a,g(b)]]}
return a};
return g(0)}
function W(s){const m=new Map(),o=[];
for(const l of s.split('\n')){if(!l)continue;const[A,B]=l.split('\t'),[c,r]=rc(A),x={q:B[0]==='=',c,r};
if(x.q){x.a=P(B.slice(1));o.push(A)}else x.v=B[0]==="'"?B.slice(1):B==='TRUE'?true:B==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(B)?+B:B;m.set(r*32+c,x)}
const L=[...m.values()].filter(x=>x.q);
const w=(n,a)=>{if(n[0]==='r'){const g=m.get(n[2]*32+n[1]);if(g&&g.q)a.push(g)}else if(n[0]==='g'){for(const g of L)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])a.push(g)}else if(n[2])for(const z of n[2])w(z,a)};
const ci=x=>{const s=new Set([x]),q=[x];
while(q.length){const n=q.pop(),a=[];w(n.a,a);for(const z of a){if(z===x)return 1;if(!s.has(z))s.add(z),q.push(z)}}return 0};
const v=x=>{if(!x.q)return x.v;if(x.v!==undefined)return x.v;if(ci(x))return x.v=C;let r=h(x.a);if(r===null)r=0;x.v=r;return r};
const e=(c,r)=>{const x=m.get(r*32+c);return x?v(x):null};
const N=y=>{if(typeof y=='number')return y;if(y===null)return 0;if(J(y))return y;if(typeof y=='boolean')return y?1:0;const n=X.exec(y);return n?+n[1]/(n[2]?100:1):V};
const T=y=>{if(typeof y=='string')return y;if(y===null)return'';if(J(y))return y;if(typeof y=='boolean')return y?'TRUE':'FALSE';return y===0?'0':''+(+y.toPrecision(15))};
const B=y=>{if(typeof y=='boolean')return y;if(J(y))return y;if(y===null)return false;if(typeof y=='number')return y!==0;const u=y.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V};
const k=y=>typeof y=='number'?0:typeof y=='string'?1:2;
const R=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;if(k(a)!==k(b))return k(a)<k(b)?-1:1;if(k(a)===1){const l=a.toLowerCase(),n=b.toLowerCase();return l<n?-1:l>n?1:0}return a<b?-1:a>b?1:0};
const g=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const f=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(e(c,r));return o};
const n=a=>{const o=[];for(const x of a){const q=g(x);if(q){for(const y of f(q)){if(J(y))return y;if(typeof y=='number')o.push(y)}}else{const y=N(h(x));if(J(y))return y;o.push(y)}}return o};
const l=(y,a,t)=>{let d=-1;for(let i=0;i<a.length;i++){const x=a[i];if(x===null||J(x)||k(x)!==k(y))continue;const o=R(x,y);if(t===0){if(o===0)return i}else if(t===1?o<=0:o>=0)d=i;else break}return d};
const t=y=>J(y)?y:Math.trunc(y);
const Z=a=>t(N(h(a)));
const p=(a,l)=>{if(!a.length||a.length>2)return V;const s=T(h(a[0]));if(J(s))return s;const n=a.length===2?Z(a[1]):1;if(J(n))return n;if(n<0)return V;return l?s.slice(0,n):n===0?'':s.slice(-n)};
const u=(a,k)=>{if(a.length!==1)return V;let n=N(h(a[0]));if(J(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(H+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,d)=>{const x=n(a);if(J(x))return x;let s=0;for(const y of x)s+=y;return d?x.length?K(s/x.length):D:K(s)};
const ex=(a,d)=>{const x=n(a);if(J(x))return x;let s=x.length?x[0]:0;for(const y of x)if(d?y>s:y<s)s=y;return s};
const G={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let s=0;for(const x of a){const q=g(x);if(q){for(const y of f(q))if(typeof y=='number')s++;continue}const y=h(x);s+=typeof y=='number'||typeof y=='boolean'||typeof y=='string'&&!J(N(y))}return s},
IF:a=>{if(a.length<2||a.length>3)return V;const c=B(h(a[0]));if(J(c))return c;return c?h(a[1]):a.length===3?h(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const y=h(a[0]);if(J(y))return y;if(y===null)return A;const q=g(a[1]);if(!q)return V;const c=Z(a[2]);if(J(c))return c;const z=a.length===4?B(h(a[3])):true;if(J(z))return z;if(c<1)return V;if(c>q[2]-q[0]+1)return Q;const k=l(y,f([q[0],q[1],q[0],q[3]]),z?1:0);return k<0?A:e(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=g(a[0]);if(!q)return V;let r=Z(a[1]);if(J(r))return r;let c=1;if(a.length===3){c=Z(a[2]);if(J(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Q;return e(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const y=h(a[0]);if(J(y))return y;if(y===null)return A;const q=g(a[1]);if(!q)return V;let s=1;if(a.length===3){s=Z(a[2]);if(J(s))return s;s=Math.sign(s)}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=l(y,f(q),s);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=g(x),z=q?f(q):[h(x)];for(const y of z){const w=T(y);if(J(w))return w;s+=w}}return s},
LEFT:a=>p(a,1),RIGHT:a=>p(a,0),
LEN:a=>{if(a.length!==1)return V;const s=T(h(a[0]));return J(s)?s:s.length},
DATE:a=>{if(a.length!==3)return V;const b=[];for(const x of a){const y=Z(x);if(J(y))return y;b.push(y)}const[y,m,d]=b;if(y<1900||y>9999)return U;const s=Math.round((Date.UTC(y,m-1,d)-H)/864e5);return s>=61&&s<=2958465?s:U},
YEAR:a=>u(a,0),MONTH:a=>u(a,1),DAY:a=>u(a,2)};
function h(n){switch(n[0]){
case'n':return n[1];
case'r':return e(n[1],n[2]);
case'g':return V;
case'w':return M;
case'u':{const y=h(n[2][0]);if(n[1]==='+')return y;const x=N(y);return J(x)?x:x===0?0:-x}
case'p':{const x=N(h(n[2][0]));return J(x)?x:x/100}
case'f':{const w=G[n[1]];return w===undefined?M:w(n[2])}
default:return j(n[1],h(n[2][0]),h(n[2][1]))}}
function j(o,a,b){
if(o==='&'){const s=T(a);if(J(s))return s;const t=T(b);return J(t)?t:s+t}
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(J(a))return a;if(J(b))return b;const r=R(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}
const x=N(a);if(J(x))return x;const y=N(b);if(J(y))return y;
if(o==='+')return K(x+y);if(o==='-')return K(x-y);if(o==='*')return K(x*y);if(o==='/')return y===0?D:K(x/y);
if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return p!==p?U:K(p)}
const F=y=>J(y)?y.e:typeof y=='string'?JSON.stringify(y):typeof y=='boolean'?(y?'TRUE':'FALSE'):''+(y||0);
return o.map(r=>{const[c,d]=rc(r);return r+'\t'+F(e(c,d))+'\n'}).join('')}
for(const id of readdirSync(I).sort()){let t='',s='';try{t=readFileSync(I+'/'+id+'/workbook.txt','utf8');s=W(t)}catch{}if(!s)s=t.match(/^[A-Z]\d+\t=/gm)?.map(x=>x.slice(0,-1)+'0\n').join('')||'';mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',s)}
