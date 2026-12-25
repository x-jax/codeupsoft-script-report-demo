import{p as ke,X as be,ah as Ge,a3 as We,y as Ae}from"./storage-ZVOua126.js";import{c as _e}from"./documents-DKPVWc1U.js";import{i as Xe,j as Qe}from"./query-BDk5KaGr.js";var T=Uint8Array,N=Uint16Array,Te=Int32Array,ge=new T([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),me=new T([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ce=new T([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Le=function(e,r){for(var t=new N(31),n=0;n<31;++n)t[n]=r+=1<<e[n-1];for(var a=new Te(t[30]),n=1;n<30;++n)for(var o=t[n];o<t[n+1];++o)a[o]=o-t[n]<<5|n;return{b:t,r:a}},Ue=Le(ge,2),ze=Ue.b,Ee=Ue.r;ze[28]=258,Ee[258]=28;var Ne=Le(me,0),Ze=Ne.b,Be=Ne.r,Pe=new N(32768);for(var R=0;R<32768;++R){var Z=(R&43690)>>1|(R&21845)<<1;Z=(Z&52428)>>2|(Z&13107)<<2,Z=(Z&61680)>>4|(Z&3855)<<4,Pe[R]=((Z&65280)>>8|(Z&255)<<8)>>1}var W=(function(e,r,t){for(var n=e.length,a=0,o=new N(r);a<n;++a)e[a]&&++o[e[a]-1];var i=new N(r);for(a=1;a<r;++a)i[a]=i[a-1]+o[a-1]<<1;var u;if(t){u=new N(1<<r);var f=15-r;for(a=0;a<n;++a)if(e[a])for(var g=a<<4|e[a],s=r-e[a],l=i[e[a]-1]++<<s,v=l|(1<<s)-1;l<=v;++l)u[Pe[l]>>f]=g}else for(u=new N(n),a=0;a<n;++a)e[a]&&(u[a]=Pe[i[e[a]-1]++]>>15-e[a]);return u}),re=new T(288);for(var R=0;R<144;++R)re[R]=8;for(var R=144;R<256;++R)re[R]=9;for(var R=256;R<280;++R)re[R]=7;for(var R=280;R<288;++R)re[R]=8;var ue=new T(32);for(var R=0;R<32;++R)ue[R]=5;var er=W(re,9,0),rr=W(re,9,1),tr=W(ue,5,0),nr=W(ue,5,1),ye=function(e){for(var r=e[0],t=1;t<e.length;++t)e[t]>r&&(r=e[t]);return r},$=function(e,r,t){var n=r/8|0;return(e[n]|e[n+1]<<8)>>(r&7)&t},Se=function(e,r){var t=r/8|0;return(e[t]|e[t+1]<<8|e[t+2]<<16)>>(r&7)},De=function(e){return(e+7)/8|0},he=function(e,r,t){return(r==null||r<0)&&(r=0),(t==null||t>e.length)&&(t=e.length),new T(e.subarray(r,t))},ar=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],F=function(e,r,t){var n=new Error(r||ar[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,F),!t)throw n;return n},or=function(e,r,t,n){var a=e.length,o=n?n.length:0;if(!a||r.f&&!r.l)return t||new T(0);var i=!t,u=i||r.i!=2,f=r.i;i&&(t=new T(a*3));var g=function(le){var ce=t.length;if(le>ce){var oe=new T(Math.max(ce*2,le));oe.set(t),t=oe}},s=r.f||0,l=r.p||0,v=r.b||0,p=r.l,d=r.d,w=r.m,x=r.n,E=a*8;do{if(!p){s=$(e,l,1);var c=$(e,l+1,3);if(l+=3,c)if(c==1)p=rr,d=nr,w=9,x=5;else if(c==2){var I=$(e,l,31)+257,C=$(e,l+10,15)+4,S=I+$(e,l+5,31)+1;l+=14;for(var m=new T(S),D=new T(19),k=0;k<C;++k)D[Ce[k]]=$(e,l+k*3,7);l+=C*3;for(var O=ye(D),Q=(1<<O)-1,L=W(D,O,1),k=0;k<S;){var q=L[$(e,l,Q)];l+=q&15;var h=q>>4;if(h<16)m[k++]=h;else{var b=0,j=0;for(h==16?(j=3+$(e,l,3),l+=2,b=m[k-1]):h==17?(j=3+$(e,l,7),l+=3):h==18&&(j=11+$(e,l,127),l+=7);j--;)m[k++]=b}}var H=m.subarray(0,I),A=m.subarray(I);w=ye(H),x=ye(A),p=W(H,w,1),d=W(A,x,1)}else F(1);else{var h=De(l)+4,y=e[h-4]|e[h-3]<<8,P=h+y;if(P>a){f&&F(0);break}u&&g(v+y),t.set(e.subarray(h,P),v),r.b=v+=y,r.p=l=P*8,r.f=s;continue}if(l>E){f&&F(0);break}}u&&g(v+131072);for(var se=(1<<w)-1,V=(1<<x)-1,_=l;;_=l){var b=p[Se(e,l)&se],U=b>>4;if(l+=b&15,l>E){f&&F(0);break}if(b||F(2),U<256)t[v++]=U;else if(U==256){_=l,p=null;break}else{var z=U-254;if(U>264){var k=U-257,M=ge[k];z=$(e,l,(1<<M)-1)+ze[k],l+=M}var Y=d[Se(e,l)&V],ne=Y>>4;Y||F(3),l+=Y&15;var A=Ze[ne];if(ne>3){var M=me[ne];A+=Se(e,l)&(1<<M)-1,l+=M}if(l>E){f&&F(0);break}u&&g(v+131072);var ae=v+z;if(v<A){var ve=o-A,de=Math.min(A,ae);for(ve+v<0&&F(3);v<de;++v)t[v]=n[ve+v]}for(;v<ae;++v)t[v]=t[v-A]}}r.l=p,r.p=_,r.b=v,r.f=s,p&&(s=1,r.m=w,r.d=d,r.n=x)}while(!s);return v!=t.length&&i?he(t,0,v):t.subarray(0,v)},X=function(e,r,t){t<<=r&7;var n=r/8|0;e[n]|=t,e[n+1]|=t>>8},pe=function(e,r,t){t<<=r&7;var n=r/8|0;e[n]|=t,e[n+1]|=t>>8,e[n+2]|=t>>16},xe=function(e,r){for(var t=[],n=0;n<e.length;++n)e[n]&&t.push({s:n,f:e[n]});var a=t.length,o=t.slice();if(!a)return{t:$e,l:0};if(a==1){var i=new T(t[0].s+1);return i[t[0].s]=1,{t:i,l:1}}t.sort(function(P,I){return P.f-I.f}),t.push({s:-1,f:25001});var u=t[0],f=t[1],g=0,s=1,l=2;for(t[0]={s:-1,f:u.f+f.f,l:u,r:f};s!=a-1;)u=t[t[g].f<t[l].f?g++:l++],f=t[g!=s&&t[g].f<t[l].f?g++:l++],t[s++]={s:-1,f:u.f+f.f,l:u,r:f};for(var v=o[0].s,n=1;n<a;++n)o[n].s>v&&(v=o[n].s);var p=new N(v+1),d=Ie(t[s-1],p,0);if(d>r){var n=0,w=0,x=d-r,E=1<<x;for(o.sort(function(I,C){return p[C.s]-p[I.s]||I.f-C.f});n<a;++n){var c=o[n].s;if(p[c]>r)w+=E-(1<<d-p[c]),p[c]=r;else break}for(w>>=x;w>0;){var h=o[n].s;p[h]<r?w-=1<<r-p[h]++-1:++n}for(;n>=0&&w;--n){var y=o[n].s;p[y]==r&&(--p[y],++w)}d=r}return{t:new T(p),l:d}},Ie=function(e,r,t){return e.s==-1?Math.max(Ie(e.l,r,t+1),Ie(e.r,r,t+1)):r[e.s]=t},Oe=function(e){for(var r=e.length;r&&!e[--r];);for(var t=new N(++r),n=0,a=e[0],o=1,i=function(f){t[n++]=f},u=1;u<=r;++u)if(e[u]==a&&u!=r)++o;else{if(!a&&o>2){for(;o>138;o-=138)i(32754);o>2&&(i(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(i(a),--o;o>6;o-=6)i(8304);o>2&&(i(o-3<<5|8208),o=0)}for(;o--;)i(a);o=1,a=e[u]}return{c:t.subarray(0,n),n:r}},fe=function(e,r){for(var t=0,n=0;n<r.length;++n)t+=e[n]*r[n];return t},Ve=function(e,r,t){var n=t.length,a=De(r+2);e[a]=n&255,e[a+1]=n>>8,e[a+2]=e[a]^255,e[a+3]=e[a+1]^255;for(var o=0;o<n;++o)e[a+o+4]=t[o];return(a+4+n)*8},Fe=function(e,r,t,n,a,o,i,u,f,g,s){X(r,s++,t),++a[256];for(var l=xe(a,15),v=l.t,p=l.l,d=xe(o,15),w=d.t,x=d.l,E=Oe(v),c=E.c,h=E.n,y=Oe(w),P=y.c,I=y.n,C=new N(19),S=0;S<c.length;++S)++C[c[S]&31];for(var S=0;S<P.length;++S)++C[P[S]&31];for(var m=xe(C,7),D=m.t,k=m.l,O=19;O>4&&!D[Ce[O-1]];--O);var Q=g+5<<3,L=fe(a,re)+fe(o,ue)+i,q=fe(a,v)+fe(o,w)+i+14+3*O+fe(C,D)+2*C[16]+3*C[17]+7*C[18];if(f>=0&&Q<=L&&Q<=q)return Ve(r,s,e.subarray(f,f+g));var b,j,H,A;if(X(r,s,1+(q<L)),s+=2,q<L){b=W(v,p,0),j=v,H=W(w,x,0),A=w;var se=W(D,k,0);X(r,s,h-257),X(r,s+5,I-1),X(r,s+10,O-4),s+=14;for(var S=0;S<O;++S)X(r,s+3*S,D[Ce[S]]);s+=3*O;for(var V=[c,P],_=0;_<2;++_)for(var U=V[_],S=0;S<U.length;++S){var z=U[S]&31;X(r,s,se[z]),s+=D[z],z>15&&(X(r,s,U[S]>>5&127),s+=U[S]>>12)}}else b=er,j=re,H=tr,A=ue;for(var S=0;S<u;++S){var M=n[S];if(M>255){var z=M>>18&31;pe(r,s,b[z+257]),s+=j[z+257],z>7&&(X(r,s,M>>23&31),s+=ge[z]);var Y=M&31;pe(r,s,H[Y]),s+=A[Y],Y>3&&(pe(r,s,M>>5&8191),s+=me[Y])}else pe(r,s,b[M]),s+=j[M]}return pe(r,s,b[256]),s+j[256]},ir=new Te([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),$e=new T(0),sr=function(e,r,t,n,a,o){var i=o.z||e.length,u=new T(n+i+5*(1+Math.ceil(i/7e3))+a),f=u.subarray(n,u.length-a),g=o.l,s=(o.r||0)&7;if(r){s&&(f[0]=o.r>>3);for(var l=ir[r-1],v=l>>13,p=l&8191,d=(1<<t)-1,w=o.p||new N(32768),x=o.h||new N(d+1),E=Math.ceil(t/3),c=2*E,h=function(we){return(e[we]^e[we+1]<<E^e[we+2]<<c)&d},y=new Te(25e3),P=new N(288),I=new N(32),C=0,S=0,m=o.i||0,D=0,k=o.w||0,O=0;m+2<i;++m){var Q=h(m),L=m&32767,q=x[Q];if(w[L]=q,x[Q]=L,k<=m){var b=i-m;if((C>7e3||D>24576)&&(b>423||!g)){s=Fe(e,f,0,y,P,I,S,D,O,m-O,s),D=C=S=0,O=m;for(var j=0;j<286;++j)P[j]=0;for(var j=0;j<30;++j)I[j]=0}var H=2,A=0,se=p,V=L-q&32767;if(b>2&&Q==h(m-V))for(var _=Math.min(v,b)-1,U=Math.min(32767,m),z=Math.min(258,b);V<=U&&--se&&L!=q;){if(e[m+H]==e[m+H-V]){for(var M=0;M<z&&e[m+M]==e[m+M-V];++M);if(M>H){if(H=M,A=V,M>_)break;for(var Y=Math.min(V,M-2),ne=0,j=0;j<Y;++j){var ae=m-V+j&32767,ve=w[ae],de=ae-ve&32767;de>ne&&(ne=de,q=ae)}}}L=q,q=w[L],V+=L-q&32767}if(A){y[D++]=268435456|Ee[H]<<18|Be[A];var le=Ee[H]&31,ce=Be[A]&31;S+=ge[le]+me[ce],++P[257+le],++I[ce],k=m+H,++C}else y[D++]=e[m],++P[e[m]]}}for(m=Math.max(m,k);m<i;++m)y[D++]=e[m],++P[e[m]];s=Fe(e,f,g,y,P,I,S,D,O,m-O,s),g||(o.r=s&7|f[s/8|0]<<3,s-=7,o.h=x,o.p=w,o.i=m,o.w=k)}else{for(var m=o.w||0;m<i+g;m+=65535){var oe=m+65535;oe>=i&&(f[s/8|0]=g,oe=i),s=Ve(f,s+1,e.subarray(m,oe))}o.i=i}return he(u,0,n+De(s)+a)},lr=(function(){for(var e=new Int32Array(256),r=0;r<256;++r){for(var t=r,n=9;--n;)t=(t&1&&-306674912)^t>>>1;e[r]=t}return e})(),cr=function(){var e=-1;return{p:function(r){for(var t=e,n=0;n<r.length;++n)t=lr[t&255^r[n]]^t>>>8;e=t},d:function(){return~e}}},pr=function(e,r,t,n,a){if(!a&&(a={l:1},r.dictionary)){var o=r.dictionary.subarray(-32768),i=new T(o.length+e.length);i.set(o),i.set(e,o.length),e=i,a.w=o.length}return sr(e,r.level==null?6:r.level,r.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+r.mem,t,n,a)},Je=function(e,r){var t={};for(var n in e)t[n]=e[n];for(var n in r)t[n]=r[n];return t},G=function(e,r){return e[r]|e[r+1]<<8},J=function(e,r){return(e[r]|e[r+1]<<8|e[r+2]<<16|e[r+3]<<24)>>>0},Re=function(e,r){return J(e,r)+J(e,r+4)*4294967296},B=function(e,r,t){for(;t;++r)e[r]=t,t>>>=8};function fr(e,r){return pr(e,r||{},0,0)}function ur(e,r){return or(e,{i:2},r&&r.out,r&&r.dictionary)}var Ye=function(e,r,t,n){for(var a in e){var o=e[a],i=r+a,u=n;Array.isArray(o)&&(u=Je(n,o[1]),o=o[0]),o instanceof T?t[i]=[o,u]:(t[i+="/"]=[new T(0),u],Ye(o,i,t,n))}},qe=typeof TextEncoder<"u"&&new TextEncoder,je=typeof TextDecoder<"u"&&new TextDecoder,hr=0;try{je.decode($e,{stream:!0}),hr=1}catch{}var vr=function(e){for(var r="",t=0;;){var n=e[t++],a=(n>127)+(n>223)+(n>239);if(t+a>e.length)return{s:r,r:he(e,t-1)};a?a==3?(n=((n&15)<<18|(e[t++]&63)<<12|(e[t++]&63)<<6|e[t++]&63)-65536,r+=String.fromCharCode(55296|n>>10,56320|n&1023)):a&1?r+=String.fromCharCode((n&31)<<6|e[t++]&63):r+=String.fromCharCode((n&15)<<12|(e[t++]&63)<<6|e[t++]&63):r+=String.fromCharCode(n)}};function ee(e,r){var t;if(qe)return qe.encode(e);for(var n=e.length,a=new T(e.length+(e.length>>1)),o=0,i=function(g){a[o++]=g},t=0;t<n;++t){if(o+5>a.length){var u=new T(o+8+(n-t<<1));u.set(a),a=u}var f=e.charCodeAt(t);f<128||r?i(f):f<2048?(i(192|f>>6),i(128|f&63)):f>55295&&f<57344?(f=65536+(f&1047552)|e.charCodeAt(++t)&1023,i(240|f>>18),i(128|f>>12&63),i(128|f>>6&63),i(128|f&63)):(i(224|f>>12),i(128|f>>6&63),i(128|f&63))}return he(a,0,o)}function Ke(e,r){if(r){for(var t="",n=0;n<e.length;n+=16384)t+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return t}else{if(je)return je.decode(e);var a=vr(e),o=a.s,t=a.r;return t.length&&F(8),o}}var dr=function(e,r){return r+30+G(e,r+26)+G(e,r+28)},gr=function(e,r,t){var n=G(e,r+28),a=Ke(e.subarray(r+46,r+46+n),!(G(e,r+8)&2048)),o=r+46+n,i=J(e,r+20),u=t&&i==4294967295?mr(e,o):[i,J(e,r+24),J(e,r+42)],f=u[0],g=u[1],s=u[2];return[G(e,r+10),f,g,a,o+G(e,r+30)+G(e,r+32),s]},mr=function(e,r){for(;G(e,r)!=1;r+=4+G(e,r+2));return[Re(e,r+12),Re(e,r+4),Re(e,r+20)]},Me=function(e){var r=0;if(e)for(var t in e){var n=e[t].length;n>65535&&F(9),r+=n+4}return r},He=function(e,r,t,n,a,o,i,u){var f=n.length,g=t.extra,s=u&&u.length,l=Me(g);B(e,r,i!=null?33639248:67324752),r+=4,i!=null&&(e[r++]=20,e[r++]=t.os),e[r]=20,r+=2,e[r++]=t.flag<<1|(o<0&&8),e[r++]=a&&8,e[r++]=t.compression&255,e[r++]=t.compression>>8;var v=new Date(t.mtime==null?Date.now():t.mtime),p=v.getFullYear()-1980;if((p<0||p>119)&&F(10),B(e,r,p<<25|v.getMonth()+1<<21|v.getDate()<<16|v.getHours()<<11|v.getMinutes()<<5|v.getSeconds()>>1),r+=4,o!=-1&&(B(e,r,t.crc),B(e,r+4,o<0?-o-2:o),B(e,r+8,t.size)),B(e,r+12,f),B(e,r+14,l),r+=16,i!=null&&(B(e,r,s),B(e,r+6,t.attrs),B(e,r+10,i),r+=14),e.set(n,r),r+=f,l)for(var d in g){var w=g[d],x=w.length;B(e,r,+d),B(e,r+2,x),e.set(w,r+4),r+=4+x}return s&&(e.set(u,r),r+=s),r},wr=function(e,r,t,n,a){B(e,r,101010256),B(e,r+8,t),B(e,r+10,t),B(e,r+12,n),B(e,r+16,a)};function yr(e,r){r||(r={});var t={},n=[];Ye(e,"",t,r);var a=0,o=0;for(var i in t){var u=t[i],f=u[0],g=u[1],s=g.level==0?0:8,l=ee(i),v=l.length,p=g.comment,d=p&&ee(p),w=d&&d.length,x=Me(g.extra);v>65535&&F(11);var E=s?fr(f,g):f,c=E.length,h=cr();h.p(f),n.push(Je(g,{size:f.length,crc:h.d(),c:E,f:l,m:d,u:v!=i.length||d&&p.length!=w,o:a,compression:s})),a+=30+v+x+c,o+=76+2*(v+x)+(w||0)+c}for(var y=new T(o+22),P=a,I=o-a,C=0;C<n.length;++C){var l=n[C];He(y,l.o,l,l.f,l.u,l.c.length);var S=30+l.f.length+Me(l.extra);y.set(l.c,l.o+S),He(y,a,l,l.f,l.u,l.c.length,l.o,l.m),a+=16+S+(l.m?l.m.length:0)}return wr(y,a,n.length,I,P),y}function Sr(e,r){for(var t={},n=e.length-22;J(e,n)!=101010256;--n)(!n||e.length-n>65558)&&F(13);var a=G(e,n+8);if(!a)return{};var o=J(e,n+16),i=o==4294967295||a==65535;if(i){var u=J(e,n-12);i=J(e,u)==101075792,i&&(a=J(e,u+32),o=J(e,u+48))}for(var f=r&&r.filter,g=0;g<a;++g){var s=gr(e,o,i),l=s[0],v=s[1],p=s[2],d=s[3],w=s[4],x=s[5],E=dr(e,x);o=w,(!f||f({name:d,size:v,originalSize:p,compression:l}))&&(l?l==8?t[d]=ur(e.subarray(E,E+v),{out:new T(p)}):F(14,"unknown compression type "+l):t[d]=he(e,E,E+v))}return t}const xr=`package example;

import com.codeupsoft.script.report.starter.page.*;
import java.util.*;
import org.springframework.context.annotation.*;
import org.springframework.core.io.ClassPathResource;
import tools.jackson.databind.ObjectMapper;

/** Register Host in the application. Merge the mapping into an existing provider if present. */
@Configuration
public class ReportConfiguration {
  public interface Host {
    boolean permitted(ReportPage.Context context);
    Object data(ChartRuntime.ChartContext chart) throws Exception;
    ReportPage.Download export(ReportPage.Context context) throws Exception;
    ReportOperations operations();
  }

  record Definition(String code, String title, BiReport report, ChartRuntime.Definition[] catalog,
                    Map<String,String> documents) {}

  @Bean
  ReportPageProvider importedReport(Host host, ObjectMapper mapper) throws Exception {
    var resource = new ClassPathResource("report-project/integration.json");
    var spec = mapper.readValue(resource.getContentAsByteArray(), Definition.class);
    var charts = ChartRuntime.individual(ctx -> Arrays.asList(spec.catalog()), chart -> {
      var definition = Arrays.stream(spec.catalog()).filter(c -> c.code().equals(chart.chartCode()))
          .findFirst().orElseThrow();
      String version = chart.chartVersion() == null || chart.chartVersion().isBlank()
          ? definition.version() : chart.chartVersion();
      String file = spec.documents().get(definition.code() + "@" + version);
      if (file == null) throw new IllegalArgumentException("找不到图表版本");
      String html = version.equals(chart.loadedVersion()) ? null :
          new String(new ClassPathResource("report-project/" + file).getContentAsByteArray(),
              java.nio.charset.StandardCharsets.UTF_8)
              .replace("{{assets}}", chart.report().request().request().getContextPath() + "/report-assets");
      return new ChartRuntime.ChartResult(version, html, chart.config(), host.data(chart), null);
    });
    var page = new ReportPage(spec.title(), host::permitted, ctx -> spec.report(), null,
        host::export, null, charts).withOperations(host.operations());
    return code -> spec.code().equals(code) ? Optional.of(page) : Optional.empty();
  }
}
`,Rr=`# Script Report 下游 Agent 接入指南

把本文件复制到宿主仓库的 \`docs/agent-guide.md\` 即可单独使用。适用于 \`com.codeupsoft.script\` 的 Servlet 版 Starter。先读前两节，再按任务跳转。文末附带能独立运行的宿主，使用内存样例数据，无需 Web Demo、业务数据库或 Excel 模板。

## 1. 让 Agent 每次都能找到入口

建议在**宿主**的 \`AGENTS.md\` 或对应助手的项目指令中追加下面这段，保留原有规则。

\`\`\`text
涉及 Script Report 的报表、图表、筛选、截图或导出时，先读 docs/agent-guide.md。
先查本仓库实际依赖版本、已注册的 Provider、图表目录和同类报表，再沿用宿主的接入方式。
只改任务涉及的宿主代码或配置。保留现有授权、数据范围和版本策略。
交付时列出报表编号、入口、筛选映射、验证结果和未验证项。涉及导出要实际打开文件核对内容。
\`\`\`

给 Agent 的任务可以这样写。缺项先从相邻报表、模型和测试中找，涉及业务口径或授权且无法确认的，再向需求方核实。

\`\`\`text
为 shift-hours 增加工时进度图，复用已有班次查询和权限。
按 shift 筛选，day 为白班，night 为夜班。实际工时和计划工时都用小时。
画布实例 progress 使用组件 hours.bar。显示实际值 / 计划值，超额时保留真实数值。
下载 hours.xlsx，在“工时”页写入班次、实际、计划和差异公式。
本地样例数据白班 56、夜班 32、计划 40。切到夜班后图表应为 32 / 40，文件差异为 -8。
新增测试并核对图表与文件。不要改动已发布的历史版本。
\`\`\`

## 2. 先定位宿主的接入方式

在宿主仓库执行 \`rg -n 'script-report-|ReportPageProvider|ChartRuntime|ReportChart\\.onData|ReportPlanProvider|SheetExports|mountReport'\`。检查父 POM 或 BOM、上下文路径和 \`script.report.page-path\`。示例按 \`1.0-SNAPSHOT\`、应用根路径及默认 \`/report-pages\` 编写。签名与本地依赖不一致时，以宿主实际解析到的版本为准。

| 任务 | 先找什么 | 看哪一节 |
| --- | --- | --- |
| 嵌入已有报表、切换查询条件 | 报表编号、菜单路由、同源 SDK | 3 |
| 新建报表、生成图表、上架图库 | 宿主的报表目录、组件目录、HTML 和版本存储 | 4 |
| 选择数据集、配置表头或切片器 | 字段定义、参数名、图表实例、联动关系 | 5 |
| 下载 Excel、填充模板、生成 PDF、截图 | 下载处理器、执行计划、输出格式、是否要求同批数据 | 6 |
| 检查是否完成、定位故障 | 已发布修订、浏览器请求、文件内容 | 7 |
| 尚无任何接入，先跑通一份 | 从空目录创建两个文件，可选第三个 HTML | 8 |

**先分清四个标识。** \`shift-hours\` 是报表编号，\`progress\` 是此页唯一的图表实例 ID，\`hours.bar\` 是可复用的组件编码，\`shift\` 是参数键。联动目标和局部截图用实例 ID。组件文档版本、报表发布修订号、\`withBusinessVersion(...)\` 设置的业务标签各自独立。

Starter 处理页面、布局、消息、校验和执行。宿主决定数据源、查询、数据范围、授权、存储和版本策略。若宿主已用数据库管理图表，沿用其发布服务或配置格式。不要猜表名、生成写库 SQL、另建并行注册中心或把示例权限复制到生产。宿主提供的业务接口和管理地址以宿主仓库为准。

## 3. 调用现有报表

只展示时，把 \`/report-pages/shift-hours?shift=night\` 用作 iframe 地址。需要宿主控制条件时，将下面的 HTML 保存为同源页面。运行第 8 节样例时可放到 \`src/main/resources/static/index.html\`，构建后打开 \`http://127.0.0.1:19879/\`。

\`\`\`html
<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<link rel="icon" href="data:,">
<title>班次工时</title>
<button id="night" disabled>切到夜班</button>
<output id="state"></output>
<div id="slot" style="height:560px"></div>
<script type="module">
  import { mountReport } from '/report-pages/assets/embed.js'
  const report = mountReport(document.querySelector('#slot'), {
    src: '/report-pages/shift-hours', title: '班次工时'
  })
  const night = document.querySelector('#night')
  const state = document.querySelector('#state')
  async function show(task) {
    night.disabled = true
    try {
      await task
      const result = await report.getState()
      state.textContent = result.failed ? '部分图表失败' : result.parameters.shift
    } catch {
      state.textContent = '报表加载失败'
    } finally {
      night.disabled = false
    }
  }
  night.onclick = () => show(report.setParameters({ shift: 'night' }))
  show(report.ready)
  window.addEventListener('pagehide', () => report.destroy(), { once: true })
<\/script>
</html>
\`\`\`

- 在 SPA 里用组件挂载和卸载钩子管理实例。每个标签页保留自己的 \`report\`。修改应用上下文或页面前缀时，同时改 SDK 和报表地址。
- 表头调用 \`report.setParameters({ shift: 'night' })\`。有对应切片器时调用 \`report.setFilters({ team: ['A','B'] })\`，允许清空时传 \`{ team: null }\`。两者一起改用 \`await report.setQuery({ parameters: { shift: 'night' }, filters: { team: ['A'] } })\`。样例只声明了 \`shift\`。
- \`await report.refresh()\` 保留条件重查。\`ready\` 完成后仍可能有单图失败，看 \`getState()\` 的 \`failed\`、\`parameters\`、\`filters\` 和 \`queryId\`。连续操作只采纳最新查询结果。

## 4. 生成报表和图表

### 已有宿主时，通常只需交付组件和绑定

1. **确认数据形状。** 先写一条授权后的示例数据，例如 \`{"actual":32,"plan":40}\`。确认单位、排序、聚合、空值和零值。组件画图，宿主按数据范围取数并计算指标。
2. **登记组件。** 在现有目录提供 \`ChartRuntime.Definition\`，声明编码、名称、当前版本、可用版本、分类、默认宽度（1–12 列）、高度、编辑器能力、类型和 \`design\`。普通 HTML 用 \`BiReport.Type.HTML\`。完全由宿主供数且无需选字段时用 \`design.minFields = 0\`。图库缩略图可由 \`design.preview.html\` 提供带模拟数据的独立文档。
3. **返回组件文档。** 在 \`ChartRuntime.individual\` 的回调中读取 \`chart.dataset()\`、\`chart.widget().bindings()\` 和 \`chart.query()\`。按目录解析用户有权使用的组件版本。返回 \`new ChartRuntime.ChartResult(version, html, chart.config(), data, null)\`。首次或版本变化时给完整 HTML。普通展示中仅当 \`version.equals(chart.loadedVersion())\` 时可省略 HTML，仍要返回新数据。改文档时更新组件版本。
4. **放入画布。** 在 \`layout.widgets\` 新增实例，或通过设计器选图。相同组件可出现多次，每个实例独立选数据集、字段和参数。下例按求和绑定工时，需提前在 \`model.datasets.attendance.fields.hours\` 声明 \`NUMBER\` 和允许的 \`SUM\`。

\`\`\`json
{
  "id": "totalHours", "type": "HTML", "chartCode": "hours.total", "width": 6,
  "dataset": "attendance", "showTitle": true,
  "bindings": { "value": [{ "field": "hours", "aggregation": "SUM" }] }
}
\`\`\`

对应的 \`Definition.design\` 片段如下。查询端读取 \`chart.widget().bindings().get("value")\`，用宿主字段白名单解析。声明绑定不会自动执行 SQL。

\`\`\`json
{"bindings":[{"key":"value","label":"工时","required":true,"accept":["NUMBER"],"aggregations":["SUM"]}]}
\`\`\`

### 生成 HTML 时的约定

- 交付完整文档。第 8 节 Java 中的 \`String html\` 就是可独立存储的图表。浏览器沙箱会注入 \`ReportChart\`。在 \`ReportChart.onData(ctx => ...)\` 里读 \`ctx.data\`、\`ctx.config\` 和 \`ctx.widget\`，每次更新原节点。标题随 \`ctx.widget.showTitle\` 隐藏并收回占位。
- 展示外部文本用 \`textContent\`。空数据给空态，数字 0 要保留，比例分母为 0 时按业务约定展示。异步绘制应返回完成绘制的 Promise。图表库实例配合 \`ReportChart.onResize\` 和 \`ReportChart.onDestroy\` 调整及释放。字体与图表资源可通过 \`ReportPage.withResources(...)\` 提供。
- 文档从宿主受控来源读取。不要向沙箱发送身份凭证、SQL、未授权字段或把数据直接拼入脚本。浏览器图表用 \`ReportChart\`，Excel 填充脚本用 \`report\`，宿主嵌入 SDK 的 \`report\` 是另一个对象。

### 可直接存入宿主组件库的横向条形图

以下 HTML 适合按班组比较非负工时，可把它作为 \`hours.byTeam\` 的展示文档。宿主按期望的顺序返回 \`ChartResult.data\`，例如 \`{"rows":[{"label":"一组","hours":32},{"label":"二组","hours":16}]}\`。若复用第 8 节演练，需同时替换 Java 中的 \`html\` 和 \`values\`，保留原下载数据结构。这个例子按最大值缩放，工时为零仍显示数字。

\`\`\`html
<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<style>
  body { margin: 12px; color: #20334d }
  .row { display: grid; grid-template-columns: 6em 1fr auto; gap: 10px; align-items: center; margin: 8px 0 }
  .row i { height: 12px; background: #4472c4 }
  .row span { overflow-wrap: anywhere }
</style>
<strong id="caption"></strong>
<div id="plot"></div>
<script>
  ReportChart.onData(({ widget, data }) => {
    const caption = document.querySelector('#caption')
    caption.hidden = widget.showTitle === false
    caption.textContent = widget.title || '各组工时'
    const plot = document.querySelector('#plot')
    const rows = Array.isArray(data?.rows) ? data.rows : []
    plot.replaceChildren()
    if (!rows.length) { plot.textContent = '暂无数据'; return }
    if (rows.some(r => !Number.isFinite(r?.hours) || r.hours < 0)) {
      plot.textContent = '工时数据格式有误'
      return
    }
    const max = rows.reduce((v, r) => Math.max(v, r.hours), 0) || 1
    for (const { label, hours } of rows) {
      const row = document.createElement('div')
      row.className = 'row'
      const name = document.createElement('span')
      name.textContent = label
      const bar = document.createElement('i')
      bar.style.width = (hours / max * 100) + '%'
      row.append(name, bar, hours + ' 小时')
      plot.append(row)
    }
  })
<\/script>
</html>
\`\`\`

### 新增报表或开放设计器

\`ReportPageProvider.find(code)\` 返回对应 \`ReportPage\`，未知编码返回 \`Optional.empty()\`。只在授权通过的处理器里取业务数据。\`render\` 返回 \`BiReport\` 的模型、布局和修订号。已有 Provider 时扩展其分发逻辑。

- 只读交互页可用 \`ReportPage.interactive(title, permitted, config, charts)\`。同时提供 Java 下载用第 8 节的构造方法。
- 设计入口为 \`/report-pages/{code}/design\`。空稿可从 \`BiReport.blank(model)\` 开始，无需上传模板。开放设计和发布时分别校验 \`DESIGN\`、\`PUBLISH\`，提供 \`publisher\`，保存前比较 \`proposal.version()\` 与当前修订，成功后保存完整新布局并返回新修订号。草稿和历史可通过 \`withOperations\` 对接。
- 多图共用查询时用 \`new ChartRuntime(catalog, (report, charts) -> ...)\`，按授权范围、数据版本、有效条件和查询语义分组复用。\`BatchResult.widgets\` 的键与本批请求的实例 ID 完全一致。单图失败返回对应错误，其他图仍可展示。不要把所有图的数据塞进共享对象。

## 5. 把下拉框、切片器映射到每张图

**从图表所需的查询参数出发。** 在图表的「数据集查询条件」中逐项选择表头来源、固定值或默认值。先列出每张图应接收的键，再生成布局。全局下拉框影响整份报表，只有部分图要响应时使用联动。

| 数据集需要什么 | 配在哪里 | 宿主读取位置 |
| --- | --- | --- |
| 全局班次 \`shift\` | \`model.parameters\`。可直接用 \`new BiReport.Parameter("shift", rows, "day")\`，行列表包含 \`value\`、\`label\` 两列 | \`chart.report().parameters()\` |
| 仅工时图需要的财年 \`FY_ID\` | 声明数据集参数，映射表头键 \`year\` 到目标参数 \`FY_ID\` | \`chart.query().parameters()\` |
| 固定月份 \`MONTH\` | 该实例的 \`options\` 写 \`{"param.MONTH":"09"}\`，同名参数不能再绑定动态来源 | \`chart.report().parametersFor(chart.widget())\` |
| 结果字段 \`team_id\` | 选择图表筛选字段并关联切片器，目标类型 \`FIELD\` | \`chart.query().where()\`，本图的筛选值见 \`chart.slicers()\` |

\`chart.query().parameters()\` 和 \`chart.report().parametersFor(chart.widget())\` 都包含全局参数、映射参数及固定值。\`chart.parameters()\` 是该图表动作携带的参数。固定值是公开文本，类型转换由宿主负责。不能在布局中保存密钥。

下面是独立的 \`layout.connections\` 数组示例。假定 \`calendar\` 包含三个选项字段，\`totalHours\` 的数据集声明了参数 \`FY_ID\` 和可筛选字段 \`team_id\`，画布另有切片器 \`teamPicker\`。第 8 节的单图样例无需此配置。

\`\`\`json
[
  {
    "source":"year","key":"year","initial":[],
    "selector":{"label":"财年","dataset":"calendar","valueField":"FY","labelField":"FY_NAME","selectedField":"IS_CURRENT"},
    "targets":{"totalHours":"FY_ID"},"targetKinds":{"totalHours":"PARAMETER"},
    "multiple":false,"clearable":true,"autoApply":true,"includeInExport":true
  },
  {
    "source":"teamPicker","key":"team","initial":[],
    "targets":{"totalHours":"team_id"},"targetKinds":{"totalHours":"FIELD"},
    "multiple":true,"clearable":true,"autoApply":true,"includeInExport":true
  }
]
\`\`\`

- **取选项。** 通过 \`page.withOperations(...)\` 的 \`ReportOperations.values\` 回调接收 \`(ctx, req)\`。按当前权限和父级条件查行列表，返回 \`req.options(rows, nextCursor)\`，末页游标传 \`null\`。\`req.defaultsOnly()\` 时可只查标记行。\`IS_CURRENT\` 为 \`1\` 或 \`true\` 代表选中。单选用第一个有效标记，多选去重，无标记则留空。不要把今天的财年固定在设计稿里。
- **多层条件。** 逐级配置 \`parent\` 指向上一级的 \`source\`，同组设置相同的 \`selector.group\`，单选且 \`autoApply=false\`。上级值通过实际映射传给下级，取选项时检查 \`req.parameters()\` 和 \`req.parents()\`。每张图可只绑定部分层级。显式选择优先，重置重新取默认值。等条件就绪后再取图，选项查询失败时不要退回无条件查询。
- **切片器。** 组件可调用 \`ReportChart.emit('filter', { team: ['A','B'] })\`，清空时传 \`{ team: null }\`。在上例中只有 \`totalHours\` 收到 \`team_id\` 过滤，其他图保持独立。不要把 \`chart.report().slicers()\` 的全部原始键用作所有图的查询条件。
- **大目录。** 小规模可传 \`model.datasets\`。规模大时用 \`ReportOperations.withDatasets(directory)\` 接入 \`DatasetDirectory\`，由宿主按权限提供分组、模糊搜索、分页和选中后的字段及参数详情。

## 6. 配置下载、模板与截图

### 从报表头下载本次结果

确认报表已发布、表头允许展示下载、当前身份具有导出权限、宿主已接入下载能力。选择一种处理路径。

| 谁生成文件 | 如何接入 |
| --- | --- |
| Java 宿主 | 提供 \`ReportPage.export\` 回调。默认请求 \`POST /report-pages/{code}/export?version=1\`。返回 \`ReportPage.Download\` 或 \`ReportPage.Download.stream(...)\`。第 8 节使用此路径。 |
| 宿主已有下载服务 | SDK 用 \`const off = report.on('download', event => downloadReport(event))\`。\`downloadReport\` 由宿主实现并重新鉴权。监听期间会接管默认下载，移除最后一个监听器后恢复。 |
| 同源 iframe 直接监听事件 | \`page.withDownloadEvent()\` 声明接入，在报表窗口监听 \`script-report:download\`，同步调用 \`event.preventDefault()\`，读取 \`event.detail\`。 |

Java 侧用 \`ctx.code()\` 取报表编号，用 \`ctx.input()\` 取已提交的 \`parameters\`、\`filters\`、\`by\`、\`queryId\`、\`runId\` 等。\`filters\` 保留参与导出的联动源键。按**本次发布布局**逐图还原参数，可调用 \`FilterLink.parameters(layout.connections(), widget, filters, globals)\`，对应字段用 \`FilterLink.resolve(layout.connections(), widget.id(), filters, true)\`。保留运算符和多选语义，校验值与范围后再查数。例中 \`year\` 传入 \`FY_ID\`，\`team\` 映射到 \`team_id\`。

### 选择工作簿路径

- **多 Sheet 或模板填充。** 注册 \`ReportPlanProvider\`，按编号返回 \`Definition\`。在 \`resolve\` 中校验参数并创建 \`Plan\`。模板供应器返回原始工作簿字节，返回 \`null\` 则新建。每个 \`Fill\` 由工作表名、脚本供应器和数据供应器构成。宿主读取数据库、文件或 OSS 后传入 \`new ReportScript("js", source)\` 或 \`new ReportScript("python", source)\`。传完整的 \`function render(data) { ... }\` 或 \`def render(data):\` 源码。普通文本用 \`setCellString\`，数字用 \`setCellValue\`，受控公式用 \`setCellFormula\`，公式内容不带前导等号。
- **执行和输出。** \`SheetExports.submit(code, params)\` 返回 \`CompletableFuture<byte[]>\`，默认 EXCEL。可传第三个参数 \`ExportFormat.HTML\` 或 \`ExportFormat.PDF\`，PDF 另引入 \`script-report-renderer-pdf\`。同一 Sheet 的步骤按顺序运行，多个 Sheet 可并发，按需注册名为 \`reportTaskDecorator\` 的 Spring \`TaskDecorator\` 传播上下文。\`Plan.completed\` 由宿主处理结果、失败和归档。
- **已保存的工作簿。** 用 \`ReportService.export(...)\` 或 \`exportPublished(...)\`。已启用工作簿控制台才使用 \`POST /script-report/api/designer/export\` 和 \`{"code":"...","params":{},"format":"EXCEL"}\`。注意这里用 \`params\`，BI 下载用 \`parameters\` 和 \`filters\`。交互图表不会自动变成 Excel 原生图表，工作簿样式可单独设计。

### 截图与一致性

安装 \`script-report-starter-screenshot\` 与 \`script-report-screenshot-bi\`，配置浏览器、字体和 \`ScreenshotTargetProvider\`，由宿主限定目标地址并提供与调用者等价的身份。SDK 示例为 \`const png = await report.screenshot({ width: 1440, height: 900, region: { type: 'WIDGET', widgetId: 'progress' } })\`，返回 PNG Blob。可选 \`REPORT\`、\`BODY\`、\`WIDGET\`、\`RECT\`。整报表模式的宽高设定浏览器视口，实际页面更高时输出长图。后台调用 \`ScreenshotService\`。

**同条件不保证同数据。** 默认截图重新打开页面，样例的 Excel 也会重新取数。要求复现同一批结果时，发布页可选 \`withSnapshots(...)\`，适用于成功的同步完整批次。导出需实际使用 \`ctx.snapshot().result()\`。独立模板、额外明细、异步任务或局部结果需由宿主另行留存或明确重查。身份、权限范围、版本或有效期不匹配，以及重启后快照丢失时，拒绝使用该快照，不要静默换成新数据。

### 每条路径都要做的检查

宿主从可信身份解析数据范围，在聚合前限制数据。覆盖选项、设计预览、切片器、图表、联查、导出和截图。\`ReportPage.permitted\` 检查动作，已注册的全局 \`ReportPermissionProvider\` 同时生效。\`SheetExports\` 还会检查 \`EXPORT\` 和 \`EXPORT_PUBLISHED\`。宿主自己的接口也要鉴权。不要用前端筛选或隐藏按钮替代行级授权。

## 7. 验收和定位

第 8 节样例启动后，打开 \`http://127.0.0.1:19879/report-pages/shift-hours\`。分别在两种班次下点击表头下载图标，打开 \`hours.xlsx\` 的「工时」页。\`B4\` 的公式均应是 \`B2-B3\`。

| 操作 | 图表文字 | B1 班次 | B2 实际 | B3 计划 | B4 差异 |
| --- | --- | --- | ---: | ---: | ---: |
| 首次打开 | 56 / 40 小时 | day | 56 | 40 | 16 |
| 选择夜班或用第 3 节按钮切换 | 32 / 40 小时 | night | 32 | 40 | -8 |

也可用 PowerShell 直接验证后端。示例只对本地样例端口发请求，将结果保存到临时目录。接入实际系统时使用其测试身份、上下文路径和当前发布修订号。

\`\`\`powershell
$base = 'http://127.0.0.1:19879/report-pages/shift-hours'
$chart = '{"protocolVersion":1,"queryId":"agent-1","mode":"DISPLAY","action":"INIT","parameters":{"shift":"night"},"filters":{}}'
$result = Invoke-RestMethod -Method Post -Uri "$base/charts?version=1" -ContentType 'application/json' -Body $chart
if ($result.widgets.progress.data.actual -ne 32) { throw '夜班工时不符合预期' }
$body = '{"parameters":{"shift":"night"},"filters":{},"queryId":"agent-1"}'
$file = Join-Path $env:TEMP ("hours-" + [guid]::NewGuid() + ".xlsx")
Invoke-WebRequest -UseBasicParsing -Method Post -Uri "$base/export?version=1" -ContentType 'application/json' -Body $body -OutFile $file
Get-Item -LiteralPath $file
\`\`\`

- **拒绝路径。** 样例 \`GET /report-pages/shift-hours/design\` 应为 403。把下载请求的 \`shift\` 改成 \`invalid\` 应为 400，不应返回文件。真实系统再用受限账号验证候选值、图表、导出和截图的数据范围一致。
- **图表空白。** 依次看页面编号、目录编码与版本、\`/charts\` 的 \`widgets[实例ID]\`、\`error\`、首轮 HTML、\`data\` 与 \`onData\`。有数据却空白，检查组件脚本和容器尺寸。改了 HTML 却仍显示旧图，检查组件版本。
- **切换条件无效。** 对照 \`getState()\`、请求的 \`parameters/filters\`、发布布局目标 ID、图表的 \`query().parameters()\` 和 \`where()\`。增加未关联图作对照，测试多选、清空、快速切换和上级重置。
- **下载不一致。** 检查 SDK 是否已接管、\`includeInExport\`、参数别名、固定值和查询批次。实际打开文件检查 Sheet、单元格类型、数值及公式。权限失败、未安装模块和未验证能力在交付记录里列明。

## 8. 可独立运行的最小宿主

只需 BI 展示时可单独引入 \`script-report-starter-bi\`。下面的完整样例同时使用 \`script-report-starter-export\`。已有宿主应复用自己的依赖管理和 Provider。示例仅限本机演练，使用固定数据和回环地址限制，没有实现生产认证、设计发布、截图或快照。

1. 使用 JDK 25、Maven 3.9、Spring Boot 4.2.0。确保 BOM 与模块已在宿主可访问的 Maven 仓库中。若从 Starter 源码安装，在 **Starter 仓库根目录**准备 Node.js 22.13 以上的 22.x 版本，运行 \`./build.ps1 -StarterOnly\`。不需要 Web Demo。
2. 在新的空目录创建下列两个文件。要演练菜单控制，再放入第 3 节的 HTML。
3. 在**样例目录**运行以下命令，然后按第 7 节验收。

\`\`\`powershell
mvn package
java -jar target/shift-report-1.jar --server.address=127.0.0.1 --server.port=19879
\`\`\`

### pom.xml

\`\`\`xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>sample</groupId><artifactId>shift-report</artifactId><version>1</version>
  <properties>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    <boot.version>4.2.0</boot.version>
  </properties>
  <dependencyManagement><dependencies>
    <dependency>
      <groupId>com.codeupsoft.script</groupId><artifactId>script-report-bom</artifactId>
      <version>1.0-SNAPSHOT</version><type>pom</type><scope>import</scope>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId><artifactId>spring-boot-dependencies</artifactId>
      <version>\${boot.version}</version><type>pom</type><scope>import</scope>
    </dependency>
  </dependencies></dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>com.codeupsoft.script</groupId><artifactId>script-report-starter-bi</artifactId>
    </dependency>
    <dependency>
      <groupId>com.codeupsoft.script</groupId><artifactId>script-report-starter-export</artifactId>
    </dependency>
  </dependencies>
  <build><plugins>
    <plugin>
      <groupId>org.apache.maven.plugins</groupId><artifactId>maven-compiler-plugin</artifactId>
      <version>3.13.0</version><configuration><release>25</release></configuration>
    </plugin>
    <plugin>
      <groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId>
      <version>\${boot.version}</version>
      <executions><execution><goals><goal>repackage</goal></goals></execution></executions>
    </plugin>
  </plugins></build>
</project>
\`\`\`

### src/main/java/sample/ShiftSample.java

\`\`\`java
package sample;

import com.codeupsoft.script.report.core.parameter.*;
import com.codeupsoft.script.report.core.spi.ReportPlanProvider;
import com.codeupsoft.script.report.framework.core.ReportScript;
import com.codeupsoft.script.report.starter.page.*;
import com.codeupsoft.script.report.starter.service.SheetExports;
import java.util.*;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import tools.jackson.databind.ObjectMapper;

@SpringBootApplication
public class ShiftSample {
  public static void main(String[] args) {
    SpringApplication.run(ShiftSample.class, args);
  }

  static final String CODE = "shift-hours";
  static final List<String> SHIFTS = List.of("day", "night");
  static String requireShift(Object shift) {
    if (!(shift instanceof String key) || !SHIFTS.contains(key))
      throw new IllegalArgumentException("无效班次");
    return key;
  }

  static Map<String, Object> data(Object shift) {
    String key = requireShift(shift);
    return Map.of("shift", key, "actual", key.equals("night") ? 32 : 56, "plan", 40);
  }

  @Bean
  ReportPageProvider pages(SheetExports exports) {
    var report = new ObjectMapper().readValue("""
      {"version":1,
       "model":{"parameters":[{"key":"shift","label":"班次","initial":"day",
                 "options":{"day":"白班","night":"夜班"}}]},
       "layout":{"widgets":[{"id":"progress","type":"HTML","chartCode":"hours.bar","width":12}]}}
      """, BiReport.class);
    var charts = ChartRuntime.individual(
        ctx -> List.of(new ChartRuntime.Definition(
            "hours.bar", "工时进度", "1", List.of("1"), "工时", 12, 140, false,
            BiReport.Type.HTML, Map.of("minFields", 0))),
        chart -> {
          var values = data(chart.report().parametersFor(chart.widget()).get("shift"));
          String html = """
            <!doctype html><html lang="zh-CN"><meta charset="utf-8">
            <style>body{font:16px system-ui;margin:20px}progress{width:100%}</style>
            <output></output><progress aria-label="工时达成"></progress>
            <script>
            ReportChart.onData(({data}) => {
              const bar = document.querySelector('progress')
              bar.max = data.plan
              bar.value = data.actual
              document.querySelector('output').textContent = data.actual + ' / ' + data.plan + ' 小时'
            })
            <\/script></html>
            """;
          return new ChartRuntime.ChartResult("1", "1".equals(chart.loadedVersion()) ? null : html,
              chart.config(), values, null);
        });
    var page = new ReportPage("班次工时",
        ctx -> "127.0.0.1".equals(ctx.request().getRemoteAddr()) && switch (ctx.action()) {
          case VIEW, QUERY, EXPORT -> true;
          default -> false;
        },
        ctx -> report, null,
        ctx -> {
          if (!(ctx.input().get("parameters") instanceof Map<?, ?> params))
            throw new IllegalArgumentException("缺少查询参数");
          var shift = requireShift(params.get("shift"));
          byte[] file = exports.submit(CODE, Map.of("shift", shift)).join();
          return new ReportPage.Download("hours.xlsx",
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", file);
        }, null, charts);
    return code -> CODE.equals(code) ? Optional.of(page) : Optional.empty();
  }

  @Bean
  ReportPlanProvider plans() {
    var option = new ScriptReportParameter("shift", "班次", ScriptReportParameterType.SELECT,
        true, "day", SHIFTS);
    var definition = new ReportPlanProvider.Definition("班次工时", List.of(option), params -> {
      var values = data(params.get("shift"));
      var fill = new ReportPlanProvider.Fill("工时", () -> new ReportScript("js", """
        function render(data) {
          report.setColumnWidth('A', 18.83203125)
          report.setCellString('A1', '班次')
          report.setCellString('B1', data.shift)
          report.setCellString('A2', '实际工时')
          report.setCellValue('B2', data.actual)
          report.setCellString('A3', '计划工时')
          report.setCellValue('B3', data.plan)
          report.setCellString('A4', '差异')
          report.setCellFormula('B4', 'B2-B3')
        }
        """), () -> values);
      return new ReportPlanProvider.Plan(() -> null, List.of(fill), (bytes, error) -> {});
    });
    return code -> CODE.equals(code) ? Optional.of(definition) : Optional.empty();
  }
}
\`\`\`

## 9. 需要更深的接口时

以下路径相对 **Starter 源码仓库**。单独复制本文件后，按路径在对应版本源码中查找。

| 主题 | 源码或手册路径 |
| --- | --- |
| 设计、发布、权限、联动 | \`examples/bi-embed/src/main/java/example/DesignExample.java\`、\`docs/integration/permissions.md\` |
| 图表目录、组件协议与属性 | \`docs/integration/chart-protocol.md\`、\`docs/integration/designer-runtime.md\`、\`script-report-ui/src/sdk/protocol.ts\` |
| 数据集、字段、表头与切片器 | \`docs/integration/bi-dataset-directory.md\`、\`bi-bindings.md\`、\`bi-header-conditions.md\`、\`bi-connections.md\`（同目录） |
| Excel 填充、格式、批量导出 | \`docs/integration/plans.md\`、\`scripts.md\`、\`export.md\`、\`streaming-table.md\`（同目录） |
| SDK、截图、快照 | \`docs/integration/embed-sdk.md\`、\`bi-screenshot.md\`、\`bi-snapshots.md\`（同目录） |
`,K="src/main/resources/report-project/",ie=e=>encodeURIComponent(e).replaceAll(".","%2E"),te=e=>ee(JSON.stringify(e,null,2));async function Ir(e,r){var x,E;const t=ke(r.versions),n=new Set([r.source]),a=new Set;for(const c of[...r.versions.map(h=>h.layout),(x=r.draft)==null?void 0:x.layout])c&&(c.source&&n.add(c.source),c.widgets.forEach(h=>{h.dataset&&n.add(h.dataset),a.add(h.chartCode||h.type)}),(E=c.connections)==null||E.forEach(h=>{h.selector&&n.add(h.selector.dataset)}));e.plans.forEach(c=>c.steps.forEach(h=>n.add(h.dataset)));const o={books:[r],charts:e.charts.filter(c=>a.has(c.code)),tables:Object.fromEntries([...n].map(c=>[c,e.tables[c]])),plans:e.plans,files:[],runs:[]},i={},u={version:t.version||(t.layout.widgets.length?1:0),layout:be(t.layout),model:be(t.model)},f={},g=new Map;for(const[c,h]of Object.entries(u.model.dimensions)){const y=/^[a-zA-Z][a-zA-Z0-9_]*$/.test(c)&&c!=="version"?c:"field_"+g.size;g.set(c,y),f[y]=h}const s=c=>g.get(c)||c;u.model.dimensions=f,u.layout.drill=u.layout.drill.map(s),u.layout.filters=u.layout.filters.map(s),u.layout.widgets.forEach(c=>{c.dimension&&(c.dimension=s(c.dimension)),c.type==="HEATMAP"&&(c.labels=c.labels.map(s))});const l=o.charts.filter(c=>+c.version<=+t.charts[c.code]),v={};for(const c of o.charts){const h="charts/"+ie(c.code)+"-v"+c.version+".html";v[c.code+"@"+c.version]=h,i[K+h]=ee(c.html)}for(const c of n)i[K+"datasets/"+ie(c)+".json"]=te(e.tables[c][t.tables[c]-1]??ke(e.tables[c]));for(const c of e.plans){if(c.template){const h=e.files.find(y=>y.id===c.template);i[K+"templates/"+ie(h.id)+".xlsx"]=new Uint8Array(h.bytes)}c.steps.forEach((h,y)=>{i[K+"scripts/"+ie(c.id)+"-"+(y+1)+(h.language==="python"?".py":".js")]=ee(h.language==="python"?`def render(data):
    `+h.source.replaceAll(`
`,`
    `):`function render(data) {
`+h.source+`
}`)})}const p={parameters:Object.fromEntries(t.model.parameters.map(c=>[c.key,c.initial||c.value||""])),by:t.layout.drill[0]||null,filters:{}};for(const c of t.layout.widgets){const h=c.dataset||t.layout.source||r.source,y=e.tables[h][t.tables[h]-1];if(!y)continue;const{rows:P,...I}=Xe(y,t.model,r.topic??r.id,p.by,Qe(t.layout,c,p),c);i[K+"samples/"+ie(c.id)+".json"]=te(c.type==="HTML"?{...I,rows:P.slice(0,10)}:I)}const d=_e(l,!1).map(({code:c,name:h,version:y,versions:P,binding:I,category:C,design:S,width:m,height:D})=>({code:c,name:h,version:y,versions:P,binding:I,category:C,design:S,width:m||6,height:D||0,editor:!1}));i["project.json"]=te({format:1,project:o,templates:e.files.filter(c=>e.plans.some(h=>h.template===c.id)).map(({id:c,name:h,date:y})=>({id:c,name:h,date:y}))}),i["report.json"]=te(u),i[K+"integration.json"]=te({code:r.id,title:r.title,report:u,catalog:d,documents:v}),i[K+"fields.json"]=te(Object.fromEntries([...g].map(([c,h])=>[h,c]))),i[K+"plans.json"]=te(e.plans),i["src/main/java/example/ReportConfiguration.java"]=ee(xr),i["docs/agent-guide.md"]=ee(Rr);for(const c of["pack.js","pack.css"]){const h=await fetch(Ge()+c);if(!h.ok)throw Error("图表资源加载失败");i["src/main/resources/static/report-assets/"+c]=new Uint8Array(await h.arrayBuffer())}i["README.md"]=ee("# "+r.title+`

报表编号 `+r.id+`。在纯前端 Demo 的接入包页面导入整个 ZIP 可恢复独立副本。project.json 保留原始版本与草稿，report.json 对应最后发布布局或初始布局。

Java 宿主请参考 docs/agent-guide.md。将 src/main 合入引入 script-report-starter-bi 的测试项目，注册 ReportConfiguration.Host 实现并配置扫描。由宿主鉴权、查询、处理导出及选项。若已有 Provider 请合并映射。入口为 /report-pages/`+r.id+`。

report-project 中的 fields.json 记录维度别名，datasets 为实际数据，samples 给出组件默认输入示例。查询使用 chart.query()，返回与样例相同的数据结构。plans 为浏览器填充计划，脚本使用浏览器扩展 sheet.fill 等时需在 Java 宿主中改用逐单元格写入或提供等价扩展。

请勿将原始明细公开发布。`);const w=yr(i,{level:4});We(new Blob([new Uint8Array(w)],{type:"application/zip"}),r.id+"-project.zip")}async function jr(e){var o;const r=Sr(new Uint8Array(await e.arrayBuffer()),{filter:i=>i.originalSize<67108864&&(i.name==="project.json"||i.name.startsWith(K+"templates/"))});if(!r["project.json"])throw Error("缺少 project.json");const{project:t,templates:n,format:a}=JSON.parse(Ke(r["project.json"]));if(a!==1||!((o=t.books)!=null&&o.length))throw Error("接入包格式错误");return i=>{var v;const u="import_"+Ae().slice(0,8)+"_",f=p=>u+p,g=p=>u+p,s=t.books[0];s.topic??(s.topic=s.id),s.id="bi-"+Ae(),s.title+=" · 导入副本",s.source=f(s.source);for(const[p,d]of Object.entries(t.tables))i.tables[f(p)]=d.map(w=>({...w,id:f(p)}));for(const p of t.charts)i.charts.push({...p,code:g(p.code)});const l=(p,d)=>Object.fromEntries(Object.entries(p).map(([w,x])=>[d(w),x]));for(const p of s.versions)p.charts=l(p.charts,g),p.tables=l(p.tables,f),p.model.datasets=l(p.model.datasets,f);for(const p of[...s.versions.map(d=>d.layout),(v=s.draft)==null?void 0:v.layout])if(p){p.source&&(p.source=f(p.source));for(const d of p.widgets)d.chartCode=g(d.chartCode||d.type),d.dataset&&(d.dataset=f(d.dataset));for(const d of p.connections||[])d.selector&&(d.selector.dataset=f(d.selector.dataset))}i.books.unshift(s);for(const p of n){const d=r[K+"templates/"+ie(p.id)+".xlsx"];if(!d)throw Error("接入包缺少模板");i.files.push({...p,id:u+p.id,kind:"template",bytes:new Uint8Array(d).buffer})}for(const p of t.plans)i.plans.push({...p,id:u+p.id,title:p.title+" · 副本",template:p.template?u+p.template:void 0,steps:p.steps.map(d=>({...d,dataset:f(d.dataset)}))})}}export{Ir as bundle,jr as unpack};
