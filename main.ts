import{readdirSync as A,readFileSync as B,writeFileSync as C,mkdirSync as D}from'node:fs';
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
let[V0,VE,RF,NA,NU,NM]=['#DIV/0!','#VALUE!','#REF!','#N/A','#NUM!','#NAME?'].map(c=>({e:c}));
let T=(v,t)=>typeof v==t;
let E0=-2209161600000,m;
let toN=v=>T(v,'number')?v:v==null?0:v?.e?v:T(v,'boolean')?+v:(m=/^ *([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/.exec(v))?+m[1]/(m[4]?100:1):VE;
let toT=v=>T(v,'string')?v:v==null?'':v?.e?v:T(v,'boolean')?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
let toB=v=>T(v,'boolean')||v?.e?v:v==null?false:T(v,'number')?v!==0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:VE;
let fin=x=>isFinite(x)?x:NU;
let fmt=v=>v?.e?v.e:T(v,'boolean')?(v?'TRUE':'FALSE'):T(v,'string')?JSON.stringify(v):''+v;
let rk=v=>T(v,'number')?0:T(v,'string')?1:2;
let ord=(a,b)=>{let k=[0,'',false];if(a==null)a=a==b?0:k[rk(b)];else if(b==null)b=k[rk(a)];let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(b=b.toLowerCase());return(a>b)-(a<b)};
let RA=/ *(?:(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?(?![\w.(]))|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let cell=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){let T=[],i=0,q;RA.lastIndex=0;while(q=RA.exec(src))T.push(q[1]!=null?[0,+q[1]]:q[2]!=null?[1,q[2].replace(/""/g,'"')]:q[3]!=null?[2,q[3].replaceAll('$','')]:q[4]!=null?[3,q[4].toUpperCase()]:[4,q[5]]);
let op=()=>T[i]?.[0]==4?T[i][1]:0;
let isO=v=>op()==v;
let bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(op()))a=[5,T[i++][1],[a,nx()]];return a};
let prim=()=>{let t=T[i++];
if(t[0]<2)return[0,t[1]];
if(t[0]==2){let p=t[1].split(':');if(p.length==1)return[1,...cell(p[0])];let a=cell(p[0]),b=cell(p[1]),u=f=>[f(a[0],b[0]),f(a[1],b[1])];return[2,...u(Math.min),...u(Math.max)]}
if(t[0]==3){if(isO('(')){i++;let a=[];if(!isO(')'))do{a.push(cmp())}while(isO(',')&&i++);i++;return[4,t[1],a]}let w=t[1];return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[3,w]}
if(t[1]=='('){let z=cmp();return i++,z}};
let un=()=>isO('-')||isO('+')?[6,T[i++][1],[un()]]:prim();
let pct=()=>{let a=un();for(;isO('%');i++)a=[7,0,[a]];return a};
let pow=bin(pct,'^'),mul=bin(pow,'*/'),add=bin(mul,'+-'),con=bin(add,'&'),cmp=bin(con,'<>=<=');
return cmp()}
function sheet(cs){let at={};for(let x of cs)at[x.r*32+x.c]=x;
let fs=cs.filter(x=>x.f);
let refs=(n,o)=>{if(n[0]==1){let t=at[n[2]*32+n[1]];if(t&&t.f)o.push(t)}else if(n[0]==2){for(let g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else if(n[0]>3)for(let a of n[2])refs(a,o)};
let cyc=new Set(fs.filter(f=>{let s=new Set,w=[f];for(;w.length;){let x=w.pop();if(x==f&&s.size)return 1;if(s.has(x))continue;s.add(x);refs(x.ast,w)}return 0}));
let val=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.v!=null)return x.v;if(cyc.has(x))return{e:'#CIRC!'};return x.v=ev(x.ast)??0};
let rect=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
let cellsOf=([a,b,c,d])=>{let o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;)o.push(val(x++,r));return o};
let nums=a=>{let o=[];for(let g of a){let q=rect(g);for(let v of q?cellsOf(q):[ev(g)]){let x=q?v:toN(v);if(x?.e)return x;T(x,'number')&&o.push(x)}}return o};
let look=(v,l,t)=>{let f=-1,R=rk(v);for(let k=0;k<l.length;k++){let x=l[k];if(x==null||x?.e||rk(x)!=R)continue;let o=ord(x,v);if(!t){if(!o)return k}else if(o*t<=0)f=k;else break}return f};
let ck=(a,l,h)=>a.length<l|a.length>h;
let num=(a,i)=>{let v=toN(ev(a[i]));return v?.e?v:Math.trunc(v)};
let sm=x=>x.reduce((a,b)=>a+b,0);
let ag=(a,f)=>{let x=nums(a);return x?.e?x:f(x)};
let side=(a,left)=>{if(ck(a,1,2))return VE;let t=toT(ev(a[0]));if(t?.e)return t;let n=a[1]?num(a,1):1;if(n?.e||n<0)return n<0?VE:n;return left?t.slice(0,n):n?t.slice(-n):''};
let part=(a,k)=>{if(ck(a,1,1))return VE;let n=toN(ev(a[0]));if(n?.e)return n;n|=0;if(n<61|n>2958465)return NU;return+new Date(E0+n*864e5).toISOString().slice(0,10).split('-')[k]};
let FN={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):V0),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let g of a){let q=rect(g);for(let v of q?cellsOf(q):[ev(g)])if(T(v,'number')||!q&&(T(v,'boolean')||T(v,'string')&&T(toN(v),'number')))n++}return n},
IF:a=>{if(ck(a,2,3))return VE;let c=toB(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return VE;let v=ev(a[0]);if(v?.e)return v;if(v==null)return NA;let q=rect(a[1]);if(!q)return VE;let col=num(a,2);if(col?.e)return col;let ap=a[3]?toB(ev(a[3])):true;if(ap?.e)return ap;if(col<1|col>q[2]-q[0]+1)return col<1?VE:RF;q[2]=q[0];let k=look(v,cellsOf(q),+ap);if(k<0)return NA;return val(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(ck(a,2,3))return VE;let q=rect(a[0]);if(!q)return VE;let row=num(a,1);if(row?.e)return row;let col=1;if(a[2]){col=num(a,2);if(col?.e)return col}else if(q[1]==q[3]&&q[2]>q[0])col=row,row=1;if(row<1|col<1|row>q[3]-q[1]+1|col>q[2]-q[0]+1)return row<1|col<1?VE:RF;return val(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(ck(a,2,3))return VE;let v=ev(a[0]);if(v?.e)return v;if(v==null)return NA;let q=rect(a[1]);if(!q)return VE;let t=1;if(a[2]){t=num(a,2);if(t?.e)return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NA;let k=look(v,cellsOf(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let g of a){let q=rect(g);for(let v of q?cellsOf(q):[ev(g)]){let t=toT(v);if(t?.e)return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(ck(a,1,1))return VE;let t=toT(ev(a[0]));return t?.e?t:t.length},
DATE:a=>{if(ck(a,3,3))return VE;let p=a.map((_,i)=>num(a,i)),e=p.find(x=>x?.e),s=(Date.UTC(p[0],p[1]-1,p[2])-E0)/864e5;if(e)return e;if(p[0]<1900|p[0]>9999)return NU;return s>60&s<2958466?s:NU},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
let ev=n=>{let k=n[0];
if(k<2)return k?val(n[1],n[2]):n[1];
if(k<4)return k<3?VE:NM;
if(k==4)return FN[n[1]]?FN[n[1]](n[2]):NM;
if(k==5){let op=n[1],a=ev(n[2][0]),b=ev(n[2][1]);
if(op=='&'){let s=toT(a),t=toT(b);return s?.e?s:t?.e?t:s+t}
if('<=>='.includes(op[0])){if(a?.e)return a;if(b?.e)return b;let o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
let x=toN(a);if(x?.e)return x;let y=toN(b);if(y?.e)return y;
if(x==0&&op=='^')return y==0?NU:y<0?V0:0;
if(op=='/')return y==0?V0:fin(x/y);
let p=op=='^'?x**y:op=='+'?x+y:op=='-'?x-y:x*y;return p!=p?NU:fin(p)}
if(k==6){let v=ev(n[2][0]);if(n[1]=='+')return v;let x=toN(v);return x?.e?x:-x}
let x=toN(ev(n[2][0]));return x?.e?x:x/100};
return cs.map(x=>x.f?x.ref+'\t'+fmt(val(x.c,x.r))+'\n':'').join('')}
let cv=s=>s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
for(let id of A(I)){
let cs=[];for(let line of B(I+'/'+id+'/workbook.txt','utf8').split('\n'))if(line){let[ref,ct]=line.split('\t'),[c,r]=cell(ref),f=ct[0]=='=';cs.push({ref,c,r,f,ast:f?parse(ct.slice(1)):null,v:f?void 0:cv(ct)})}
let d=O+'/'+id;D(d,{recursive:true});C(d+'/values.txt',sheet(cs))}
