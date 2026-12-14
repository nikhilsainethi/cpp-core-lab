var rl=Object.create;var Mi=Object.defineProperty;var sl=Object.getOwnPropertyDescriptor;var ol=Object.getOwnPropertyNames;var ll=Object.getPrototypeOf,ml=Object.prototype.hasOwnProperty;var dl=(n,_,e)=>()=>{if(e)throw e[0];try{return n&&(_=n(n=0)),_}catch(t){throw e=[t],t}};var Ka=(n,_)=>()=>{try{return _||n((_={exports:{}}).exports,_),_.exports}catch(e){throw _=0,e}},Ja=(n,_)=>{for(var e in _)Mi(n,e,{get:_[e],enumerable:!0})},cl=(n,_,e,t)=>{if(_&&typeof _=="object"||typeof _=="function")for(let a of ol(_))!ml.call(n,a)&&a!==e&&Mi(n,a,{get:()=>_[a],enumerable:!(t=sl(_,a))||t.enumerable});return n};var Za=(n,_,e)=>(e=n!=null?rl(ll(n)):{},cl(_||!n||!n.__esModule?Mi(e,"default",{value:n,enumerable:!0}):e,n));var qr={};Ja(qr,{AsyncCompress:()=>Ll,AsyncDecompress:()=>Dl,AsyncDeflate:()=>Fr,AsyncGunzip:()=>Ur,AsyncGzip:()=>Ll,AsyncInflate:()=>ia,AsyncUnzipInflate:()=>$l,AsyncUnzlib:()=>Hr,AsyncZipDeflate:()=>Gl,AsyncZlib:()=>Ml,Compress:()=>$i,DecodeUTF8:()=>Ul,Decompress:()=>Yi,Deflate:()=>nn,EncodeUTF8:()=>kl,FlateErrorCode:()=>Nl,Gunzip:()=>kt,Gzip:()=>$i,Inflate:()=>W_,Unzip:()=>Xl,UnzipInflate:()=>Vl,UnzipPassThrough:()=>jr,Unzlib:()=>Gt,Zip:()=>Bl,ZipDeflate:()=>Hl,ZipPassThrough:()=>ze,Zlib:()=>ji,compress:()=>Cl,compressSync:()=>Xi,decompress:()=>Fl,decompressSync:()=>Ol,deflate:()=>Or,deflateSync:()=>je,gunzip:()=>kr,gunzipSync:()=>Ht,gzip:()=>Cl,gzipSync:()=>Xi,inflate:()=>aa,inflateSync:()=>we,strFromU8:()=>sa,strToU8:()=>Mn,unzip:()=>jl,unzipSync:()=>ql,unzlib:()=>Gr,unzlibSync:()=>Bt,zip:()=>Wl,zipSync:()=>zl,zlib:()=>Pl,zlibSync:()=>qi});function Xn(n,_){return typeof n=="function"&&(_=n,n={}),this.ondata=_,n}function Or(n,_,e){return e||(e=_,_={}),typeof e!="function"&&B(7),ve(n,_,[be],function(t){return Pn(je(t.data[0],t.data[1]))},0,e)}function je(n,_){return $n(n,_||{},0,0)}function aa(n,_,e){return e||(e=_,_={}),typeof e!="function"&&B(7),ve(n,_,[he],function(t){return Pn(we(t.data[0],Ji(t.data[1])))},1,e)}function we(n,_){return $e(n,{i:2},_&&_.out,_&&_.dictionary)}function Cl(n,_,e){return e||(e=_,_={}),typeof e!="function"&&B(7),ve(n,_,[be,Lr,function(){return[Xi]}],function(t){return Pn(Xi(t.data[0],t.data[1]))},2,e)}function Xi(n,_){_||(_={});var e=pe(),t=n.length;e.p(n);var a=$n(n,_,na(_),8),r=a.length;return Zi(a,_),i_(a,r-8,e.d()),i_(a,r-4,t),a}function kr(n,_,e){return e||(e=_,_={}),typeof e!="function"&&B(7),ve(n,_,[he,Cr,function(){return[Ht]}],function(t){return Pn(Ht(t.data[0],t.data[1]))},3,e)}function Ht(n,_){var e=_a(n);return e+8>n.length&&B(6,"invalid gzip data"),$e(n.subarray(e,-8),{i:2},_&&_.out||new Y(Dr(n)),_&&_.dictionary)}function Pl(n,_,e){return e||(e=_,_={}),typeof e!="function"&&B(7),ve(n,_,[be,Mr,function(){return[qi]}],function(t){return Pn(qi(t.data[0],t.data[1]))},4,e)}function qi(n,_){_||(_={});var e=Vt();e.p(n);var t=$n(n,_,_.dictionary?6:2,4);return ea(t,_),i_(t,t.length-4,e.d()),t}function Gr(n,_,e){return e||(e=_,_={}),typeof e!="function"&&B(7),ve(n,_,[he,Pr,function(){return[Bt]}],function(t){return Pn(Bt(t.data[0],Ji(t.data[1])))},5,e)}function Bt(n,_){return $e(n.subarray(ta(n,_&&_.dictionary),-4),{i:2},_&&_.out,_&&_.dictionary)}function Fl(n,_,e){return e||(e=_,_={}),typeof e!="function"&&B(7),n[0]==31&&n[1]==139&&n[2]==8?kr(n,_,e):(n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31?aa(n,_,e):Gr(n,_,e)}function Ol(n,_){return n[0]==31&&n[1]==139&&n[2]==8?Ht(n,_):(n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31?we(n,_):Bt(n,_)}function Mn(n,_){if(_){for(var e=new Y(n.length),t=0;t<n.length;++t)e[t]=n.charCodeAt(t);return e}if(hr)return hr.encode(n);for(var a=n.length,r=new Y(n.length+(n.length>>1)),s=0,o=function(d){r[s++]=d},t=0;t<a;++t){if(s+5>r.length){var l=new Y(s+8+(a-t<<1));l.set(r),r=l}var m=n.charCodeAt(t);m<128||_?o(m):m<2048?(o(192|m>>6),o(128|m&63)):m>55295&&m<57344?(m=65536+(m&1047552)|n.charCodeAt(++t)&1023,o(240|m>>18),o(128|m>>12&63),o(128|m>>6&63),o(128|m&63)):(o(224|m>>12),o(128|m>>6&63),o(128|m&63))}return _n(r,0,s)}function sa(n,_){if(_){for(var e="",t=0;t<n.length;t+=16384)e+=String.fromCharCode.apply(null,n.subarray(t,t+16384));return e}else{if(Qi)return Qi.decode(n);var a=Wr(n),r=a.s,e=a.r;return e.length&&B(8),r}}function Wl(n,_,e){e||(e=_,_={}),typeof e!="function"&&B(7);var t={};ra(n,"",t,_);var a=Object.keys(t),r=a.length,s=0,o=0,l=r,m=new Array(r),d=[],c=function(){for(var b=0;b<d.length;++b)d[b]()},f=function(b,T){Wt(function(){e(b,T)})};Wt(function(){f=e});var u=function(){var b=new Y(o+22),T=s,y=o-s;o=0;for(var S=0;S<l;++S){var h=m[S];try{var A=h.c.length;de(b,o,h,h.f,h.u,A);var E=30+h.f.length+Cn(h.extra),g=o+E;b.set(h.c,g),de(b,s,h,h.f,h.u,A,o,h.m),s+=16+E+(h.m?h.m.length:0),o=g+A}catch(x){return f(x,null)}}oa(b,s,m.length,y,T),f(null,b)};r||u();for(var w=function(b){var T=a[b],y=t[T],S=y[0],h=y[1],A=pe(),E=S.length;A.p(S);var g=Mn(T),x=g.length,I=h.comment,R=I&&Mn(I),C=R&&R.length,F=Cn(h.extra),O=h.level==0?0:8,M=function(L,W){if(L)c(),f(L,null);else{var D=W.length;m[b]=Xe(h,{size:E,crc:A.d(),c:W,f:g,m:R,u:x!=T.length||R&&I.length!=C,compression:O}),s+=30+x+F+D,o+=76+2*(x+F)+(C||0)+D,--r||u()}};if(x>65535&&M(B(11,0,1),null),!O)M(null,S);else if(E<16e4)try{M(null,je(S,h))}catch(L){M(L,null)}else d.push(Or(S,h,M))},p=0;p<l;++p)w(p);return c}function zl(n,_){_||(_={});var e={},t=[];ra(n,"",e,_);var a=0,r=0;for(var s in e){var o=e[s],l=o[0],m=o[1],d=m.level==0?0:8,c=Mn(s),f=c.length,u=m.comment,w=u&&Mn(u),p=w&&w.length,b=Cn(m.extra);f>65535&&B(11);var T=d?je(l,m):l,y=T.length,S=pe();S.p(l),t.push(Xe(m,{size:l.length,crc:S.d(),c:T,f:c,m:w,u:f!=s.length||w&&u.length!=p,o:a,compression:d})),a+=30+f+b+y,r+=76+2*(f+b)+(p||0)+y}for(var h=new Y(r+22),A=a,E=r-a,g=0;g<t.length;++g){var c=t[g];de(h,c.o,c,c.f,c.u,c.c.length);var x=30+c.f.length+Cn(c.extra);h.set(c.c,c.o+x),de(h,a,c,c.f,c.u,c.c.length,c.o,c.m),a+=16+x+(c.m?c.m.length:0)}return oa(h,a,t.length,E,A),h}function jl(n,_,e){e||(e=_,_={}),typeof e!="function"&&B(7);var t=[],a=function(){for(var b=0;b<t.length;++b)t[b]()},r={},s=function(b,T){Wt(function(){e(b,T)})};Wt(function(){s=e});for(var o=n.length-22;g_(n,o)!=101010256;--o)if(!o||n.length-o>65558)return s(B(13,0,1),null),a;var l=G_(n,o+8);if(l){var m=l,d=g_(n,o+16),c=g_(n,o-20)==117853008;if(c){var f=g_(n,o-12);c=g_(n,f)==101075792,c&&(m=l=g_(n,f+32),d=g_(n,f+48))}for(var u=_&&_.filter,w=function(b){var T=$r(n,d,c),y=T[0],S=T[1],h=T[2],A=T[3],E=T[4],g=T[5],x=Vr(n,g);d=E;var I=function(C,F){C?(a(),s(C,null)):(F&&(r[A]=F),--l||s(null,r))};if(!u||u({name:A,size:S,originalSize:h,compression:y}))if(!y)I(null,_n(n,x,x+S));else if(y==8){var R=n.subarray(x,x+S);if(h<524288||S>.8*h)try{I(null,we(R,{out:new Y(h)}))}catch(C){I(C,null)}else t.push(aa(R,{size:h},I))}else I(B(14,"unknown compression type "+y,1),null);else I(null,null)},p=0;p<m;++p)w(p)}else s(null,{});return a}function ql(n,_){for(var e={},t=n.length-22;g_(n,t)!=101010256;--t)(!t||n.length-t>65558)&&B(13);var a=G_(n,t+8);if(!a)return{};var r=g_(n,t+16),s=g_(n,t-20)==117853008;if(s){var o=g_(n,t-12);s=g_(n,o)==101075792,s&&(a=g_(n,o+32),r=g_(n,o+48))}for(var l=_&&_.filter,m=0;m<a;++m){var d=$r(n,r,s),c=d[0],f=d[1],u=d[2],w=d[3],p=d[4],b=d[5],T=Vr(n,b);r=p,(!l||l({name:w,size:f,originalSize:u,compression:c}))&&(c?c==8?e[w]=we(n.subarray(T,T+f),{out:new Y(u)}):B(14,"unknown compression type "+c):e[w]=_n(n,T,T+f))}return e}var fr,Il,Y,B_,Ve,ce,ue,Be,br,vr,Ki,Ot,gr,wr,Wi,We,yn,a_,Z_,An,a_,a_,a_,a_,me,a_,Tr,xr,yr,Ar,Pt,J_,Dt,fe,_n,Nl,Er,B,$e,cn,oe,Ft,Ut,zi,le,zt,Vi,Sr,un,Ir,Nr,pe,Vt,$n,Xe,pr,Mt,Rl,Rr,he,be,Lr,Cr,Mr,Pr,Pn,Ji,ve,en,ge,G_,g_,Bi,i_,Zi,_a,Dr,na,ea,ta,nn,Fr,W_,ia,$i,Ll,kt,Ur,ji,Ml,Gt,Hr,Yi,Dl,ra,hr,Qi,Br,Wr,Ul,kl,zr,Vr,$r,Xr,Cn,de,oa,ze,Hl,Gl,Bl,jr,Vl,$l,Xl,Wt,Yr=dl(()=>{fr={},Il=(function(n,_,e,t,a){var r=new Worker(fr[_]||(fr[_]=URL.createObjectURL(new Blob([n+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return r.onmessage=function(s){var o=s.data,l=o.$e$;if(l){var m=new Error(l[0]);m.code=l[1],m.stack=l[2],a(m,null)}else a(null,o)},r.postMessage(e,t),r}),Y=Uint8Array,B_=Uint16Array,Ve=Int32Array,ce=new Y([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ue=new Y([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Be=new Y([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),br=function(n,_){for(var e=new B_(31),t=0;t<31;++t)e[t]=_+=1<<n[t-1];for(var a=new Ve(e[30]),t=1;t<30;++t)for(var r=e[t];r<e[t+1];++r)a[r]=r-e[t]<<5|t;return{b:e,r:a}},vr=br(ce,2),Ki=vr.b,Ot=vr.r;Ki[28]=258,Ot[258]=28;gr=br(ue,0),wr=gr.b,Wi=gr.r,We=new B_(32768);for(a_=0;a_<32768;++a_)yn=(a_&43690)>>1|(a_&21845)<<1,yn=(yn&52428)>>2|(yn&13107)<<2,yn=(yn&61680)>>4|(yn&3855)<<4,We[a_]=((yn&65280)>>8|(yn&255)<<8)>>1;Z_=(function(n,_,e){for(var t=n.length,a=0,r=new B_(_);a<t;++a)n[a]&&++r[n[a]-1];var s=new B_(_);for(a=1;a<_;++a)s[a]=s[a-1]+r[a-1]<<1;var o;if(e){o=new B_(1<<_);var l=15-_;for(a=0;a<t;++a)if(n[a])for(var m=a<<4|n[a],d=_-n[a],c=s[n[a]-1]++<<d,f=c|(1<<d)-1;c<=f;++c)o[We[c]>>l]=m}else for(o=new B_(t),a=0;a<t;++a)n[a]&&(o[a]=We[s[n[a]-1]++]>>15-n[a]);return o}),An=new Y(288);for(a_=0;a_<144;++a_)An[a_]=8;for(a_=144;a_<256;++a_)An[a_]=9;for(a_=256;a_<280;++a_)An[a_]=7;for(a_=280;a_<288;++a_)An[a_]=8;me=new Y(32);for(a_=0;a_<32;++a_)me[a_]=5;Tr=Z_(An,9,0),xr=Z_(An,9,1),yr=Z_(me,5,0),Ar=Z_(me,5,1),Pt=function(n){for(var _=n[0],e=1;e<n.length;++e)n[e]>_&&(_=n[e]);return _},J_=function(n,_,e){var t=_/8|0;return(n[t]|n[t+1]<<8)>>(_&7)&e},Dt=function(n,_){var e=_/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(_&7)},fe=function(n){return(n+7)/8|0},_n=function(n,_,e){return(_==null||_<0)&&(_=0),(e==null||e>n.length)&&(e=n.length),new Y(n.subarray(_,e))},Nl={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14},Er=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],B=function(n,_,e){var t=new Error(_||Er[n]);if(t.code=n,Error.captureStackTrace&&Error.captureStackTrace(t,B),!e)throw t;return t},$e=function(n,_,e,t){var a=n.length,r=t?t.length:0;if(!a||_.f&&!_.l)return e||new Y(0);var s=!e,o=s||_.i!=2,l=_.i;s&&(e=new Y(a*3));var m=function($){var K=e.length;if($>K){var h_=new Y(Math.max(K*2,$));h_.set(e),e=h_}},d=_.f||0,c=_.p||0,f=_.b||0,u=_.l,w=_.d,p=_.m,b=_.n,T=a*8;do{if(!u){d=J_(n,c,1);var y=J_(n,c+1,3);if(c+=3,y)if(y==1)u=xr,w=Ar,p=9,b=5;else if(y==2){var E=J_(n,c,31)+257,g=J_(n,c+10,15)+4,x=E+J_(n,c+5,31)+1;c+=14;for(var I=new Y(x),R=new Y(19),C=0;C<g;++C)R[Be[C]]=J_(n,c+C*3,7);c+=g*3;for(var F=Pt(R),O=(1<<F)-1,M=Z_(R,F,1),C=0;C<x;){var L=M[J_(n,c,O)];c+=L&15;var S=L>>4;if(S<16)I[C++]=S;else{var W=0,D=0;for(S==16?(D=3+J_(n,c,3),c+=2,W=I[C-1]):S==17?(D=3+J_(n,c,7),c+=3):S==18&&(D=11+J_(n,c,127),c+=7);D--;)I[C++]=W}}var P=I.subarray(0,E),H=I.subarray(E);p=Pt(P),b=Pt(H),u=Z_(P,p,1),w=Z_(H,b,1)}else B(1);else{var S=fe(c)+4,h=n[S-4]|n[S-3]<<8,A=S+h;if(A>a){l&&B(0);break}o&&m(f+h),e.set(n.subarray(S,A),f),_.b=f+=h,_.p=c=A*8,_.f=d;continue}if(c>T){l&&B(0);break}}o&&m(f+131072);for(var s_=(1<<p)-1,__=(1<<b)-1,n_=c;;n_=c){var W=u[Dt(n,c)&s_],d_=W>>4;if(c+=W&15,c>T){l&&B(0);break}if(W||B(2),d_<256)e[f++]=d_;else if(d_==256){n_=c,u=null;break}else{var E_=d_-254;if(d_>264){var C=d_-257,c_=ce[C];E_=J_(n,c,(1<<c_)-1)+Ki[C],c+=c_}var D_=w[Dt(n,c)&__],z_=D_>>4;D_||B(3),c+=D_&15;var H=wr[z_];if(z_>3){var c_=ue[z_];H+=Dt(n,c)&(1<<c_)-1,c+=c_}if(c>T){l&&B(0);break}o&&m(f+131072);var wn=f+E_;if(f<H){var u_=r-H,V=Math.min(H,wn);for(u_+f<0&&B(3);f<V;++f)e[f]=t[u_+f]}for(;f<wn;++f)e[f]=e[f-H]}}_.l=u,_.p=n_,_.b=f,_.f=d,u&&(d=1,_.m=p,_.d=w,_.n=b)}while(!d);return f!=e.length&&s?_n(e,0,f):e.subarray(0,f)},cn=function(n,_,e){e<<=_&7;var t=_/8|0;n[t]|=e,n[t+1]|=e>>8},oe=function(n,_,e){e<<=_&7;var t=_/8|0;n[t]|=e,n[t+1]|=e>>8,n[t+2]|=e>>16},Ft=function(n,_){for(var e=[],t=0;t<n.length;++t)n[t]&&e.push({s:t,f:n[t]});var a=e.length,r=e.slice();if(!a)return{t:un,l:0};if(a==1){var s=new Y(e[0].s+1);return s[e[0].s]=1,{t:s,l:1}}e.sort(function(A,E){return A.f-E.f}),e.push({s:-1,f:25001});var o=e[0],l=e[1],m=0,d=1,c=2;for(e[0]={s:-1,f:o.f+l.f,l:o,r:l};d!=a-1;)o=e[e[m].f<e[c].f?m++:c++],l=e[m!=d&&e[m].f<e[c].f?m++:c++],e[d++]={s:-1,f:o.f+l.f,l:o,r:l};for(var f=r[0].s,t=1;t<a;++t)r[t].s>f&&(f=r[t].s);var u=new B_(f+1),w=Ut(e[d-1],u,0);if(w>_){var t=0,p=0,b=w-_,T=1<<b;for(r.sort(function(E,g){return u[g.s]-u[E.s]||E.f-g.f});t<a;++t){var y=r[t].s;if(u[y]>_)p+=T-(1<<w-u[y]),u[y]=_;else break}for(p>>=b;p>0;){var S=r[t].s;u[S]<_?p-=1<<_-u[S]++-1:++t}for(;t>=0&&p;--t){var h=r[t].s;u[h]==_&&(--u[h],++p)}w=_}return{t:new Y(u),l:w}},Ut=function(n,_,e){return n.s==-1?Math.max(Ut(n.l,_,e+1),Ut(n.r,_,e+1)):_[n.s]=e},zi=function(n){for(var _=n.length;_&&!n[--_];);for(var e=new B_(++_),t=0,a=n[0],r=1,s=function(l){e[t++]=l},o=1;o<=_;++o)if(n[o]==a&&o!=_)++r;else{if(!a&&r>2){for(;r>138;r-=138)s(32754);r>2&&(s(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(s(a),--r;r>6;r-=6)s(8304);r>2&&(s(r-3<<5|8208),r=0)}for(;r--;)s(a);r=1,a=n[o]}return{c:e.subarray(0,t),n:_}},le=function(n,_){for(var e=0,t=0;t<_.length;++t)e+=n[t]*_[t];return e},zt=function(n,_,e){var t=e.length,a=fe(_+2);n[a]=t&255,n[a+1]=t>>8,n[a+2]=n[a]^255,n[a+3]=n[a+1]^255;for(var r=0;r<t;++r)n[a+r+4]=e[r];return(a+4+t)*8},Vi=function(n,_,e,t,a,r,s,o,l,m,d){cn(_,d++,e),++a[256];for(var c=Ft(a,15),f=c.t,u=c.l,w=Ft(r,15),p=w.t,b=w.l,T=zi(f),y=T.c,S=T.n,h=zi(p),A=h.c,E=h.n,g=new B_(19),x=0;x<y.length;++x)++g[y[x]&31];for(var x=0;x<A.length;++x)++g[A[x]&31];for(var I=Ft(g,7),R=I.t,C=I.l,F=19;F>4&&!R[Be[F-1]];--F);var O=m+5<<3,M=le(a,An)+le(r,me)+s,L=le(a,f)+le(r,p)+s+14+3*F+le(g,R)+2*g[16]+3*g[17]+7*g[18];if(l>=0&&O<=M&&O<=L)return zt(_,d,n.subarray(l,l+m));var W,D,P,H;if(cn(_,d,1+(L<M)),d+=2,L<M){W=Z_(f,u,0),D=f,P=Z_(p,b,0),H=p;var s_=Z_(R,C,0);cn(_,d,S-257),cn(_,d+5,E-1),cn(_,d+10,F-4),d+=14;for(var x=0;x<F;++x)cn(_,d+3*x,R[Be[x]]);d+=3*F;for(var __=[y,A],n_=0;n_<2;++n_)for(var d_=__[n_],x=0;x<d_.length;++x){var E_=d_[x]&31;cn(_,d,s_[E_]),d+=R[E_],E_>15&&(cn(_,d,d_[x]>>5&127),d+=d_[x]>>12)}}else W=Tr,D=An,P=yr,H=me;for(var x=0;x<o;++x){var c_=t[x];if(c_>255){var E_=c_>>18&31;oe(_,d,W[E_+257]),d+=D[E_+257],E_>7&&(cn(_,d,c_>>23&31),d+=ce[E_]);var D_=c_&31;oe(_,d,P[D_]),d+=H[D_],D_>3&&(oe(_,d,c_>>5&8191),d+=ue[D_])}else oe(_,d,W[c_]),d+=D[c_]}return oe(_,d,W[256]),d+D[256]},Sr=new Ve([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),un=new Y(0),Ir=function(n,_,e,t,a,r){var s=r.z||n.length,o=new Y(t+s+5*(1+Math.ceil(s/7e3))+a),l=o.subarray(t,o.length-a),m=r.l,d=(r.r||0)&7;if(_){d&&(l[0]=r.r>>3);for(var c=Sr[_-1],f=c>>13,u=c&8191,w=(1<<e)-1,p=r.p||new B_(32768),b=r.h||new B_(w+1),T=Math.ceil(e/3),y=2*T,S=function(q_){return(n[q_]^n[q_+1]<<T^n[q_+2]<<y)&w},h=new Ve(25e3),A=new B_(288),E=new B_(32),g=0,x=0,I=r.i||0,R=0,C=r.w||0,F=0;I+2<s;++I){var O=S(I),M=I&32767,L=b[O];if(p[M]=L,b[O]=M,C<=I){var W=s-I;if((g>7e3||R>24576)&&(W>423||!m)){d=Vi(n,l,0,h,A,E,x,R,F,I-F,d),R=g=x=0,F=I;for(var D=0;D<286;++D)A[D]=0;for(var D=0;D<30;++D)E[D]=0}var P=2,H=0,s_=u,__=M-L&32767;if(W>2&&O==S(I-__))for(var n_=Math.min(f,W)-1,d_=Math.min(32767,I),E_=Math.min(258,W);__<=d_&&--s_&&M!=L;){if(n[I+P]==n[I+P-__]){for(var c_=0;c_<E_&&n[I+c_]==n[I+c_-__];++c_);if(c_>P){if(P=c_,H=__,c_>n_)break;for(var D_=Math.min(__,c_-2),z_=0,D=0;D<D_;++D){var wn=I-__+D&32767,u_=p[wn],V=wn-u_&32767;V>z_&&(z_=V,L=wn)}}}M=L,L=p[M],__+=M-L&32767}if(H){h[R++]=268435456|Ot[P]<<18|Wi[H];var $=Ot[P]&31,K=Wi[H]&31;x+=ce[$]+ue[K],++A[257+$],++E[K],C=I+P,++g}else h[R++]=n[I],++A[n[I]]}}for(I=Math.max(I,C);I<s;++I)h[R++]=n[I],++A[n[I]];d=Vi(n,l,m,h,A,E,x,R,F,I-F,d),m||(r.r=d&7|l[d/8|0]<<3,d-=7,r.h=b,r.p=p,r.i=I,r.w=C)}else{for(var I=r.w||0;I<s+m;I+=65535){var h_=I+65535;h_>=s&&(l[d/8|0]=m,h_=s),d=zt(l,d+1,n.subarray(I,h_))}r.i=s}return _n(o,0,t+fe(d)+a)},Nr=(function(){for(var n=new Int32Array(256),_=0;_<256;++_){for(var e=_,t=9;--t;)e=(e&1&&-306674912)^e>>>1;n[_]=e}return n})(),pe=function(){var n=-1;return{p:function(_){for(var e=n,t=0;t<_.length;++t)e=Nr[e&255^_[t]]^e>>>8;n=e},d:function(){return~n}}},Vt=function(){var n=1,_=0;return{p:function(e){for(var t=n,a=_,r=e.length|0,s=0;s!=r;){for(var o=Math.min(s+2655,r);s<o;++s)a+=t+=e[s];t=(t&65535)+15*(t>>16),a=(a&65535)+15*(a>>16)}n=t,_=a},d:function(){return n%=65521,_%=65521,(n&255)<<24|(n&65280)<<8|(_&255)<<8|_>>8}}},$n=function(n,_,e,t,a){if(!a&&(a={l:1},_.dictionary)){var r=_.dictionary.subarray(-32768),s=new Y(r.length+n.length);s.set(r),s.set(n,r.length),n=s,a.w=r.length}return Ir(n,_.level==null?6:_.level,_.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+_.mem,e,t,a)},Xe=function(n,_){var e={};for(var t in n)e[t]=n[t];for(var t in _)e[t]=_[t];return e},pr=function(n,_,e){for(var t=n(),a=n.toString(),r=a.slice(a.indexOf("[")+1,a.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<t.length;++s){var o=t[s],l=r[s];if(typeof o=="function"){_+=";"+l+"=";var m=o.toString();if(o.prototype)if(m.indexOf("[native code]")!=-1){var d=m.indexOf(" ",8)+1;_+=m.slice(d,m.indexOf("(",d))}else{_+=m;for(var c in o.prototype)_+=";"+l+".prototype."+c+"="+o.prototype[c].toString()}else _+=m}else e[l]=o}return _},Mt=[],Rl=function(n){var _=[];for(var e in n)n[e].buffer&&_.push((n[e]=new n[e].constructor(n[e])).buffer);return _},Rr=function(n,_,e,t){if(!Mt[e]){for(var a="",r={},s=n.length-1,o=0;o<s;++o)a=pr(n[o],a,r);Mt[e]={c:pr(n[s],a,r),e:r}}var l=Xe({},Mt[e].e);return Il(Mt[e].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+_.toString()+"}",e,l,Rl(l),t)},he=function(){return[Y,B_,Ve,ce,ue,Be,Ki,wr,xr,Ar,We,Er,Z_,Pt,J_,Dt,fe,_n,B,$e,we,Pn,Ji]},be=function(){return[Y,B_,Ve,ce,ue,Be,Ot,Wi,Tr,An,yr,me,We,Sr,un,Z_,cn,oe,Ft,Ut,zi,le,zt,Vi,fe,_n,Ir,$n,je,Pn]},Lr=function(){return[Zi,na,i_,pe,Nr]},Cr=function(){return[_a,Dr]},Mr=function(){return[ea,i_,Vt]},Pr=function(){return[ta]},Pn=function(n){return postMessage(n,[n.buffer])},Ji=function(n){return n&&{out:n.size&&new Y(n.size),dictionary:n.dictionary}},ve=function(n,_,e,t,a,r){var s=Rr(e,t,a,function(o,l){s.terminate(),r(o,l)});return s.postMessage([n,_],_.consume?[n.buffer]:[]),function(){s.terminate()}},en=function(n){return n.ondata=function(_,e){return postMessage([_,e],[_.buffer])},function(_){_.data[0]?(n.push(_.data[0],_.data[1]),postMessage([_.data[0].length])):n.flush(_.data[1])}},ge=function(n,_,e,t,a,r,s){var o,l=Rr(n,t,a,function(m,d){m?(l.terminate(),_.ondata.call(_,m)):Array.isArray(d)?d.length==1?(_.queuedSize-=d[0],_.ondrain&&_.ondrain(d[0])):(d[1]&&l.terminate(),_.ondata.call(_,m,d[0],d[1])):s(d)});l.postMessage(e),_.queuedSize=0,_.push=function(m,d){_.ondata||B(5),o&&_.ondata(B(4,0,1),null,!!d),_.queuedSize+=m.length,l.postMessage([m,o=d],m.buffer instanceof ArrayBuffer?[m.buffer]:[])},_.terminate=function(){l.terminate()},r&&(_.flush=function(m){l.postMessage([0,m])})},G_=function(n,_){return n[_]|n[_+1]<<8},g_=function(n,_){return(n[_]|n[_+1]<<8|n[_+2]<<16|n[_+3]<<24)>>>0},Bi=function(n,_){return g_(n,_)+g_(n,_+4)*4294967296},i_=function(n,_,e){for(;e;++_)n[_]=e,e>>>=8},Zi=function(n,_){var e=_.filename;if(n[0]=31,n[1]=139,n[2]=8,n[8]=_.level<2?4:_.level==9?2:0,n[9]=3,_.mtime!=0&&i_(n,4,Math.floor(new Date(_.mtime||Date.now())/1e3)),e){n[3]=8;for(var t=0;t<=e.length;++t)n[t+10]=e.charCodeAt(t)}},_a=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&B(6,"invalid gzip data");var _=n[3],e=10;_&4&&(e+=(n[10]|n[11]<<8)+2);for(var t=(_>>3&1)+(_>>4&1);t>0;t-=!n[e++]);return e+(_&2)},Dr=function(n){var _=n.length;return(n[_-4]|n[_-3]<<8|n[_-2]<<16|n[_-1]<<24)>>>0},na=function(n){return 10+(n.filename?n.filename.length+1:0)},ea=function(n,_){var e=_.level,t=e==0?0:e<6?1:e==9?3:2;if(n[0]=120,n[1]=t<<6|(_.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,_.dictionary){var a=Vt();a.p(_.dictionary),i_(n,2,a.d())}},ta=function(n,_){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&B(6,"invalid zlib data"),(n[1]>>5&1)==+!_&&B(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};nn=(function(){function n(_,e){if(typeof _=="function"&&(e=_,_={}),this.ondata=e,this.o=_||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new Y(98304),this.o.dictionary){var t=this.o.dictionary.subarray(-32768);this.b.set(t,32768-t.length),this.s.i=32768-t.length}}return n.prototype.p=function(_,e){this.ondata($n(_,this.o,0,0,this.s),e)},n.prototype.push=function(_,e){this.ondata||B(5),this.s.l&&B(4);var t=_.length+this.s.z;if(t>this.b.length){if(t>2*this.b.length-32768){var a=new Y(t&-32768);a.set(this.b.subarray(0,this.s.z)),this.b=a}var r=this.b.length-this.s.z;this.b.set(_.subarray(0,r),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(_.subarray(r),32768),this.s.z=_.length-r+32768,this.s.i=32766,this.s.w=32768}else this.b.set(_,this.s.z),this.s.z+=_.length;this.s.l=e&1,(this.s.z>this.s.w+8191||e)&&(this.p(this.b,e||!1),this.s.w=this.s.i,this.s.i-=2),e&&(this.s=this.o={},this.b=un)},n.prototype.flush=function(_){if(this.ondata||B(5),this.s.l&&B(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,_){var e=new Y(6);e[0]=this.s.r>>3;var t=zt(e,this.s.r,un);this.s.r=0,this.ondata(e.subarray(0,t>>3),!1)}},n})(),Fr=(function(){function n(_,e){ge([be,function(){return[en,nn]}],this,Xn.call(this,_,e),function(t){var a=new nn(t.data);onmessage=en(a)},6,1)}return n})();W_=(function(){function n(_,e){typeof _=="function"&&(e=_,_={}),this.ondata=e;var t=_&&_.dictionary&&_.dictionary.subarray(-32768);this.s={i:0,b:t?t.length:0},this.o=new Y(32768),this.p=new Y(0),t&&this.o.set(t)}return n.prototype.e=function(_){if(this.ondata||B(5),this.d&&B(4),!this.p.length)this.p=_;else if(_.length){var e=new Y(this.p.length+_.length);e.set(this.p),e.set(_,this.p.length),this.p=e}},n.prototype.c=function(_){this.s.i=+(this.d=_||!1);var e=this.s.b,t=$e(this.p,this.s,this.o);this.ondata(_n(t,e,this.s.b),this.d),this.o=_n(t,this.s.b-32768),this.s.b=this.o.length,this.p=_n(this.p,this.s.p/8|0),this.s.p&=7},n.prototype.push=function(_,e){this.e(_),this.c(e)},n})(),ia=(function(){function n(_,e){ge([he,function(){return[en,W_]}],this,Xn.call(this,_,e),function(t){var a=new W_(t.data);onmessage=en(a)},7,0)}return n})();$i=(function(){function n(_,e){this.c=pe(),this.l=0,this.v=1,nn.call(this,_,e)}return n.prototype.push=function(_,e){this.c.p(_),this.l+=_.length,nn.prototype.push.call(this,_,e)},n.prototype.p=function(_,e){var t=$n(_,this.o,this.v&&na(this.o),e&&8,this.s);this.v&&(Zi(t,this.o),this.v=0),e&&(i_(t,t.length-8,this.c.d()),i_(t,t.length-4,this.l)),this.ondata(t,e)},n.prototype.flush=function(_){nn.prototype.flush.call(this,_)},n})(),Ll=(function(){function n(_,e){ge([be,Lr,function(){return[en,nn,$i]}],this,Xn.call(this,_,e),function(t){var a=new $i(t.data);onmessage=en(a)},8,1)}return n})();kt=(function(){function n(_,e){this.v=1,this.r=0,W_.call(this,_,e)}return n.prototype.push=function(_,e){if(W_.prototype.e.call(this,_),this.r+=_.length,this.v){var t=this.p.subarray(this.v-1),a=t.length>3?_a(t):4;if(a>t.length){if(!e)return}else this.v>1&&this.onmember&&this.onmember(this.r-t.length);this.p=t.subarray(a),this.v=0}W_.prototype.c.call(this,0),this.s.f&&!this.s.l?(this.v=fe(this.s.p)+9,this.s={i:0},this.o=new Y(0),this.push(new Y(0),e)):e&&W_.prototype.c.call(this,e)},n})(),Ur=(function(){function n(_,e){var t=this;ge([he,Cr,function(){return[en,W_,kt]}],this,Xn.call(this,_,e),function(a){var r=new kt(a.data);r.onmember=function(s){return postMessage(s)},onmessage=en(r)},9,0,function(a){return t.onmember&&t.onmember(a)})}return n})();ji=(function(){function n(_,e){this.c=Vt(),this.v=1,nn.call(this,_,e)}return n.prototype.push=function(_,e){this.c.p(_),nn.prototype.push.call(this,_,e)},n.prototype.p=function(_,e){var t=$n(_,this.o,this.v&&(this.o.dictionary?6:2),e&&4,this.s);this.v&&(ea(t,this.o),this.v=0),e&&i_(t,t.length-4,this.c.d()),this.ondata(t,e)},n.prototype.flush=function(_){nn.prototype.flush.call(this,_)},n})(),Ml=(function(){function n(_,e){ge([be,Mr,function(){return[en,nn,ji]}],this,Xn.call(this,_,e),function(t){var a=new ji(t.data);onmessage=en(a)},10,1)}return n})();Gt=(function(){function n(_,e){W_.call(this,_,e),this.v=_&&_.dictionary?2:1}return n.prototype.push=function(_,e){if(W_.prototype.e.call(this,_),this.v){if(this.p.length<6&&!e)return;this.p=this.p.subarray(ta(this.p,this.v-1)),this.v=0}e&&(this.p.length<4&&B(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),W_.prototype.c.call(this,e)},n})(),Hr=(function(){function n(_,e){ge([he,Pr,function(){return[en,W_,Gt]}],this,Xn.call(this,_,e),function(t){var a=new Gt(t.data);onmessage=en(a)},11,0)}return n})();Yi=(function(){function n(_,e){this.o=Xn.call(this,_,e)||{},this.G=kt,this.I=W_,this.Z=Gt}return n.prototype.i=function(){var _=this;this.s.ondata=function(e,t){_.ondata(e,t)}},n.prototype.push=function(_,e){if(this.ondata||B(5),this.s)this.s.push(_,e);else{if(this.p&&this.p.length){var t=new Y(this.p.length+_.length);t.set(this.p),t.set(_,this.p.length)}else this.p=_;this.p.length>2&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,e),this.p=null)}},n})(),Dl=(function(){function n(_,e){Yi.call(this,_,e),this.queuedSize=0,this.G=Ur,this.I=ia,this.Z=Hr}return n.prototype.i=function(){var _=this;this.s.ondata=function(e,t,a){_.ondata(e,t,a)},this.s.ondrain=function(e){_.queuedSize-=e,_.ondrain&&_.ondrain(e)}},n.prototype.push=function(_,e){this.queuedSize+=_.length,Yi.prototype.push.call(this,_,e)},n})();ra=function(n,_,e,t){for(var a in n){var r=n[a],s=_+a,o=t;Array.isArray(r)&&(o=Xe(t,r[1]),r=r[0]),ArrayBuffer.isView(r)?e[s]=[r,o]:(e[s+="/"]=[new Y(0),o],ra(r,s,e,t))}},hr=typeof TextEncoder<"u"&&new TextEncoder,Qi=typeof TextDecoder<"u"&&new TextDecoder,Br=0;try{Qi.decode(un,{stream:!0}),Br=1}catch{}Wr=function(n){for(var _="",e=0;;){var t=n[e++],a=(t>127)+(t>223)+(t>239);if(e+a>n.length)return{s:_,r:_n(n,e-1)};a?a==3?(t=((t&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,_+=String.fromCharCode(55296|t>>10,56320|t&1023)):a&1?_+=String.fromCharCode((t&31)<<6|n[e++]&63):_+=String.fromCharCode((t&15)<<12|(n[e++]&63)<<6|n[e++]&63):_+=String.fromCharCode(t)}},Ul=(function(){function n(_){this.ondata=_,Br?this.t=new TextDecoder:this.p=un}return n.prototype.push=function(_,e){if(this.ondata||B(5),e=!!e,this.t){this.ondata(this.t.decode(_,{stream:!0}),e),e&&(this.t.decode().length&&B(8),this.t=null);return}this.p||B(4);var t=new Y(this.p.length+_.length);t.set(this.p),t.set(_,this.p.length);var a=Wr(t),r=a.s,s=a.r;e?(s.length&&B(8),this.p=null):this.p=s,this.ondata(r,e)},n})(),kl=(function(){function n(_){this.ondata=_}return n.prototype.push=function(_,e){this.ondata||B(5),this.d&&B(4),this.ondata(Mn(_),this.d=e||!1)},n})();zr=function(n){return n==1?3:n<6?2:n==9?1:0},Vr=function(n,_){return _+30+G_(n,_+26)+G_(n,_+28)},$r=function(n,_,e){var t=G_(n,_+28),a=G_(n,_+30),r=sa(n.subarray(_+46,_+46+t),!(G_(n,_+8)&2048)),s=_+46+t,o=Xr(n,s,a,e,g_(n,_+20),g_(n,_+24),g_(n,_+42)),l=o[0],m=o[1],d=o[2];return[G_(n,_+10),l,m,r,s+a+G_(n,_+32),d]},Xr=function(n,_,e,t,a,r,s){var o=a==4294967295,l=r==4294967295,m=s==4294967295,d=_+e,c=o+l+m;if(t&&c){for(;_+4<d;_+=4+G_(n,_+2))if(G_(n,_)==1)return[o?Bi(n,_+4+8*l):a,l?Bi(n,_+4):r,m?Bi(n,_+4+8*(l+o)):s,1];t<2&&B(13)}return[a,r,s,0]},Cn=function(n){var _=0;if(n)for(var e in n){var t=n[e].length;t>65535&&B(9),_+=t+4}return _},de=function(n,_,e,t,a,r,s,o){var l=t.length,m=e.extra,d=o&&o.length,c=Cn(m);i_(n,_,s!=null?33639248:67324752),_+=4,s!=null&&(n[_++]=20,n[_++]=e.os),n[_]=20,_+=2,n[_++]=e.flag<<1|(r<0&&8),n[_++]=a&&8,n[_++]=e.compression&255,n[_++]=e.compression>>8;var f=new Date(e.mtime==null?Date.now():e.mtime),u=f.getFullYear()-1980;if((u<0||u>119)&&B(10),i_(n,_,u<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),_+=4,r!=-1&&(i_(n,_,e.crc),i_(n,_+4,r<0?-r-2:r),i_(n,_+8,e.size)),i_(n,_+12,l),i_(n,_+14,c),_+=16,s!=null&&(i_(n,_,d),i_(n,_+6,e.attrs),i_(n,_+10,s),_+=14),n.set(t,_),_+=l,c)for(var w in m){var p=m[w],b=p.length;i_(n,_,+w),i_(n,_+2,b),n.set(p,_+4),_+=4+b}return d&&(n.set(o,_),_+=d),_},oa=function(n,_,e,t,a){i_(n,_,101010256),i_(n,_+8,e),i_(n,_+10,e),i_(n,_+12,t),i_(n,_+16,a)},ze=(function(){function n(_){this.filename=_,this.c=pe(),this.size=0,this.compression=0}return n.prototype.process=function(_,e){this.ondata(null,_,e)},n.prototype.push=function(_,e){this.ondata||B(5),this.c.p(_),this.size+=_.length,e&&(this.crc=this.c.d()),this.process(_,e||!1)},n})(),Hl=(function(){function n(_,e){var t=this;e||(e={}),ze.call(this,_),this.d=new nn(e,function(a,r){t.ondata(null,a,r)}),this.compression=8,this.flag=zr(e.level)}return n.prototype.process=function(_,e){try{this.d.push(_,e)}catch(t){this.ondata(t,null,e)}},n.prototype.push=function(_,e){ze.prototype.push.call(this,_,e)},n})(),Gl=(function(){function n(_,e){var t=this;e||(e={}),ze.call(this,_),this.d=new Fr(e,function(a,r,s){t.ondata(a,r,s)}),this.compression=8,this.flag=zr(e.level),this.terminate=this.d.terminate}return n.prototype.process=function(_,e){this.d.push(_,e)},n.prototype.push=function(_,e){ze.prototype.push.call(this,_,e)},n})(),Bl=(function(){function n(_){this.ondata=_,this.u=[],this.d=1}return n.prototype.add=function(_){var e=this;if(this.ondata||B(5),this.d&2)this.ondata(B(4+(this.d&1)*8,0,1),null,!1);else{var t=Mn(_.filename),a=t.length,r=_.comment,s=r&&Mn(r),o=a!=_.filename.length||s&&r.length!=s.length,l=a+Cn(_.extra)+30;a>65535&&this.ondata(B(11,0,1),null,!1);var m=new Y(l);de(m,0,_,t,o,-1);var d=[m],c=function(){for(var b=0,T=d;b<T.length;b++){var y=T[b];e.ondata(null,y,!1)}d=[]},f=this.d;this.d=0;var u=this.u.length,w=Xe(_,{f:t,u:o,o:s,t:function(){_.terminate&&_.terminate()},r:function(){if(c(),f){var b=e.u[u+1];b?b.r():e.d=1}f=1}}),p=0;_.ondata=function(b,T,y){if(b)e.ondata(b,T,y),e.terminate();else if(p+=T.length,d.push(T),y){var S=new Y(16);i_(S,0,134695760),i_(S,4,_.crc),i_(S,8,p),i_(S,12,_.size),d.push(S),w.c=p,w.b=l+p+16,w.crc=_.crc,w.size=_.size,f&&w.r(),f=1}else f&&c()},this.u.push(w)}},n.prototype.end=function(){var _=this;if(this.d&2){this.ondata(B(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){_.d&1&&(_.u.splice(-1,1),_.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var _=0,e=0,t=0,a=0,r=this.u;a<r.length;a++){var s=r[a];t+=46+s.f.length+Cn(s.extra)+(s.o?s.o.length:0)}for(var o=new Y(t+22),l=0,m=this.u;l<m.length;l++){var s=m[l];de(o,_,s,s.f,s.u,-s.c-2,e,s.o),_+=46+s.f.length+Cn(s.extra)+(s.o?s.o.length:0),e+=s.b}oa(o,_,this.u.length,t,e),this.ondata(null,o,!0),this.d=2},n.prototype.terminate=function(){for(var _=0,e=this.u;_<e.length;_++){var t=e[_];t.t()}this.d=2},n})();jr=(function(){function n(){}return n.prototype.push=function(_,e){this.ondata(null,_,e)},n.compression=0,n})(),Vl=(function(){function n(){var _=this;this.i=new W_(function(e,t){_.ondata(null,e,t)})}return n.prototype.push=function(_,e){try{this.i.push(_,e)}catch(t){this.ondata(t,null,e)}},n.compression=8,n})(),$l=(function(){function n(_,e){var t=this;e<32e4?this.i=new W_(function(a,r){t.ondata(null,a,r)}):(this.i=new ia(function(a,r,s){t.ondata(a,r,s)}),this.terminate=this.i.terminate)}return n.prototype.push=function(_,e){this.i.terminate&&(_=_n(_,0)),this.i.push(_,e)},n.compression=8,n})(),Xl=(function(){function n(_){this.onfile=_,this.k=[],this.o={0:jr},this.p=un}return n.prototype.push=function(_,e){var t=this;if(this.onfile||B(5),this.p||B(4),this.c>0){var a=Math.min(this.c,_.length),r=_.subarray(0,a);if(this.c-=a,this.d?this.d.push(r,!this.c):this.k[0].push(r),_=_.subarray(a),_.length)return this.push(_,e)}else{var s=0,o=0,l=void 0,m=void 0;this.p.length?_.length?(m=new Y(this.p.length+_.length),m.set(this.p),m.set(_,this.p.length)):m=this.p:m=_;for(var d=m.length,c=this.c,f=c&&this.d,u=function(){var T=g_(m,o);if(T==67324752){s=1,l=o,w.d=null,w.c=0;var y=G_(m,o+6),S=G_(m,o+8),h=y&2048,A=y&8,E=G_(m,o+26),g=G_(m,o+28);if(d>o+30+E+g){var x=[];w.k.unshift(x),s=2;var I=g_(m,o+18),R=g_(m,o+22),C=sa(m.subarray(o+30,o+=30+E),!h),F=Xr(m,o,g,2,I,R,0),O=F[0],M=F[1],L=F[3];A&&(O=-1-L),o+=g,w.c=O;var W,D={name:C,compression:S,start:function(){if(D.ondata||B(5),!O)D.ondata(null,un,!0);else{var P=t.o[S];P||D.ondata(B(14,"unknown compression type "+S,1),null,!1),W=O<0?new P(C):new P(C,O,M),W.ondata=function(n_,d_,E_){D.ondata(n_,d_,E_)};for(var H=0,s_=x;H<s_.length;H++){var __=s_[H];W.push(__,!1)}t.k[0]==x&&t.c?t.d=W:W.push(un,!0)}},terminate:function(){W&&W.terminate&&W.terminate()}};O>=0&&(D.size=O,D.originalSize=M),w.onfile(D)}return"break"}else if(c){if(T==134695760)return l=o+=12+(c==-2&&8),s=3,w.c=0,"break";if(T==33639248)return l=o-=4,s=3,w.c=0,"break"}},w=this;o<d-4;++o){var p=u();if(p==="break")break}if(this.p=un,c<0){var b=s?m.subarray(0,l-12-(c==-2&&8)-(g_(m,l-16)==134695760&&4)):m.subarray(0,o);f?f.push(b,!!s):this.k[+(s==2)].push(b)}if(s&2)return this.push(m.subarray(o),e);this.p=m.subarray(o)}e&&(this.c&&B(13),this.p=null)},n.prototype.register=function(_){this.o[_.compression]=_},n})(),Wt=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(n){n()}});var Mo=Ka(()=>{});var Po=Ka(()=>{});var xt=`// Private trace channel in the WASI guest. No user-defined stream operators
// are invoked. Only a bounded preview of each recognized type is recorded.
#include <iostream>
#include <memory>
#include <vector>
#include <string>
#include <string_view>
#include <type_traits>
#include <cstdio>
#include <cstdlib>
namespace corelab_trace {
inline unsigned count = 0;
inline void start(int point) {
    std::cout.flush();
    std::fflush(stdout);
    if (++count > 400) { std::fputs("@TRACE@limit\\n", stderr); std::exit(0); }
    std::fprintf(stderr, "@TRACE@%d", point);
}
inline void end() { std::fputs("@END@\\n", stderr); }
inline void text(std::string_view s) {
    std::fputc('"', stderr);
    for (unsigned char c : s.substr(0, 48)) {
        if (c < 32 || c == '@' || c == '|' || c == '~' || c == '%')
            std::fprintf(stderr, "%%%02x", c);
        else std::fputc(c, stderr);
    }
    if (s.size() > 48) std::fputs("...", stderr);
    std::fputc('"', stderr);
}
template<class T> void scalar(const T& v) {
    if constexpr (std::is_same_v<T,bool>) std::fputs(v?"true":"false",stderr);
    else if constexpr (std::is_integral_v<T> && std::is_signed_v<T>) std::fprintf(stderr,"%lld",(long long)v);
    else if constexpr (std::is_integral_v<T>) std::fprintf(stderr,"%llu",(unsigned long long)v);
    else if constexpr (std::is_floating_point_v<T>) std::fprintf(stderr,"%.8g",(double)v);
    else if constexpr (std::is_same_v<T,std::string>) text(v);
    else if constexpr (std::is_pointer_v<T>) std::fprintf(stderr,"%p",(const void*)v);
    else std::fputs("object", stderr);
}
template<class T> void show(const T& v) { std::fputs("local~~", stderr); scalar(v); }
struct Allocation { const void* address; bool live; };
inline Allocation tracked[400]{};
inline unsigned total = 0;
inline void track(const void* p, bool live) {
    if(p && total < 400) tracked[total++] = {p, live};
}
template<class T> void show(T* const& p) {
    for(unsigned i=total;i>0;--i) {
        const auto& item=tracked[i-1];
        if(item.address==(const void*)p) {
            std::fprintf(stderr,"%s~%p~%s",item.live?"new":"freed",(const void*)p,item.live?"allocated":"released");
            return;
        }
    }
    std::fprintf(stderr, "pointer~%p~%s",(const void*)p, p?"address":"null");
}
template<class T> void owned(const T& p, const char* kind) {
    std::fprintf(stderr,"%s~%p~",kind,(const void*)p.get());
    if (!p) std::fputs("null",stderr);
    else if constexpr (requires { *p; }) scalar(*p);
    else std::fputs("array",stderr);
}
template<class T,class D> void show(const std::unique_ptr<T,D>& v){owned(v,"unique");}
template<class T> void show(const std::shared_ptr<T>& v){owned(v,"shared");}
template<class T,class A> void show(const std::vector<T,A>& v) {
    if constexpr (std::is_same_v<T,bool>) std::fputs("local~~vector of bool",stderr);
    else {
        std::fprintf(stderr,"vector~%p~[",(const void*)v.data());
        for (unsigned i=0;i<v.size() && i<8;i++){if(i)std::fputs(", ",stderr);scalar(v[i]);}
        if(v.size()>8)std::fputs(", \u2026",stderr);
        std::fprintf(stderr,"] size %zu / cap %zu",v.size(),v.capacity());
    }
}
template<class T, size_t N> void show(const T (&a)[N]) {
    std::fputs("local~~[",stderr);
    for (unsigned i=0;i<N && i<8;i++) {if(i)std::fputs(", ",stderr);scalar(a[i]);}
    std::fputs(N>8?", \u2026]":"]",stderr);
}
template<class T> void watch(const char* name, const T& value) {
    std::fprintf(stderr,"|%s~%p~",name, (const void*)std::addressof(value));
    show(value);
}
}
#line 1 "main.cpp"
`;var _r=`// Deterministic C++20 scheduler for the Wasm guest. Each worker owns a
// coroutine frame. No host threads or OS locks are involved.
#include <coroutine>
#include <atomic>
#include <tuple>
#include <functional>
namespace corelab_threads {
using pause = std::suspend_always;
struct task {
    struct promise_type {
        task get_return_object() { return {std::coroutine_handle<promise_type>::from_promise(*this)}; }
        pause initial_suspend() { return {}; }
        pause final_suspend() noexcept { return {}; }
        void return_void() {}
        void unhandled_exception() { std::abort(); }
    };
    std::coroutine_handle<promise_type> frame{};
};
struct mutex { int owner = -1; };
struct slot {
    task job{};
    int waiting = -1;
    mutex* gate = nullptr;
    bool done = false;
    int lastLine = 1;
};
inline slot workers[9];
inline int current=0, total=1, status=0;
inline void begin(int line, const char* action, const char* name="", int target=-1) {
    workers[current].lastLine=line;
    corelab_trace::start(-1);
    std::fprintf(stderr,"|#~%d~%s~%d~%d|!~~~~%s",current,action,line,target,name);
}
inline void event(int line, const char* action, const char* name="", int target=-1) {
    begin(line,action,name,target);
    corelab_trace::end();
}
inline void stop(int line, const char* reason) {
    event(line,reason);
    std::exit(2);
}
struct thread {
    int id;
    bool joined=false;
    template<class F, class... Args>
    explicit thread(int line, const char* name, F&& fn, Args&&... args) {
        if(total>=9) stop(line,"capacity");
        id=total++;
        // Keep the worker closure and decayed arguments alive across suspensions.
        auto* bound=new std::tuple<std::decay_t<F>, std::decay_t<Args>...>(std::forward<F>(fn), std::forward<Args>(args)...);
        workers[id].job=std::apply([](auto& f, auto&... xs) {
            return std::invoke(f, std::move(xs)...);
        }, *bound);
        event(line,"spawn",name,id);
    }
    thread(const thread&)=delete;
    ~thread(){ if(!joined) stop(workers[current].lastLine,"unjoined"); }
};
inline bool joining(thread& t, int line, const char* name) {
    if (t.joined) stop(line,"joined");
    if(!workers[t.id].done) {
        workers[current].waiting=t.id;
        event(line,"waitJoin",name,t.id);
        return false;
    }
    t.joined=true;
    event(line,"join",name,t.id);
    return true;
}
inline bool acquire(mutex& m,int line,const char* name) {
    if(m.owner!=-1) {
        workers[current].gate=&m;
        event(line,"blocked",name,m.owner);
        return false;
    }
    m.owner=current;
    event(line,"lock",name,current);
    return true;
}
inline void release(mutex& m,int line,const char* name) {
    if(m.owner!=current) stop(line,"invalidUnlock");
    m.owner=-1; event(line,"unlock",name);
}
struct guard {
    mutex& m; int line; const char* name;
    ~guard(){release(m,line,name);}
};
template<typename T> void watch(const char* name, const T& value) {
    corelab_trace::watch(name,value);
}
template<typename T> void watch(const char* name, const std::atomic<T>& value) {
    std::fprintf(stderr,"|%s~%p~atomic~~",name,(const void*)&value);
    corelab_trace::scalar(value.load());
}
inline bool runnable(int id){
    auto& w=workers[id];
    return !w.done && (w.waiting<0 || workers[w.waiting].done)
        && (!w.gate || w.gate->owner==-1);
}
inline int run(task root,int schedule){
    workers[0].job=root;
    int cursor=0;
    for(;;){
        int id=-1;
        // First let main launch the workers. Then either rotate after each
        // pause, or prefer one runnable worker until it blocks or finishes.
        if(runnable(0)) id=0;
        else for(int i=0;i<total;i++){
            int candidate = schedule==1 ? i : schedule==2 ? total-1-i : (cursor+i)%total;
            if(runnable(candidate)){ id=candidate; break; }
        }
        if(id<0){
            if(workers[0].done) return status;
            stop(workers[current].lastLine,"deadlock");
        }
        cursor=id+1;
        current=id;
        auto& w=workers[id];
        w.waiting=-1; w.gate=nullptr;
        w.job.frame.resume();
        if(w.job.frame.done()){
            w.done=true;
            event(w.lastLine,"finish","",id);
            w.job.frame.destroy();
        }
    }
}
}
`;var Q_=(n,_)=>n?.childForFieldName(_);function te(n){return n?n.type==="identifier"?[n.text]:n.type==="structured_binding_declarator"?n.namedChildren.flatMap(te):n.type==="reference_declarator"?te(n.lastNamedChild):n.type==="function_declarator"?[]:te(Q_(n,"declarator")):[]}function nr(n){let _=[];for(let e of n.namedChildren)e.type==="init_declarator"?_.push(...te(e)):/\b(?:vector|unique_ptr|shared_ptr|string)\b/.test(Q_(n,"type")?.text)&&e.type==="identifier"&&_.push(e.text);return _}function yt(n,_,e,t=0,a=!1){let r=n.parse(_),s=[],o=[];function l(p,b){o.push([p,b])}function m(p,b,T,y,S){let h=t+s.length,A=b.text.split(`
`)[0].trim().slice(0,130);s.push({line:b.startPosition.row+1,fn:y,action:S,code:A});let E=[...new Set(T.filter(R=>!R.startsWith("?")))].slice(-18),g=A.match(/\b([a-zA-Z_]\w*)\s*=\s*new\s+(?:int|double|float|long|short|char|bool)\s*[({]/),x=A.match(/^delete\s+([a-zA-Z_]\w*)\s*;/),I="";g&&E.includes(g[1])&&(I="::corelab_trace::track("+g[1]+",true);"),x&&E.includes(x[1])&&(I="::corelab_trace::track("+x[1]+",false);"),l(p," ::corelab_trace::start("+h+");"+I+E.map(R=>'::corelab_trace::watch("'+R+'",'+R+");").join("")+"::corelab_trace::end(); ")}function d(p,b,T){let y=[...b];for(let S of p.namedChildren)f(S,y,T)}function c(p,b,T){if(p){if(p.type==="compound_statement")return d(p,b,T);if(p.type==="else_clause")return c(p.lastNamedChild,b,T);l(p.startIndex,"{"),f(p,[...b],T),l(p.endIndex,"}")}}function f(p,b,T){let y=p.type;if(y==="declaration"){let S=nr(p);b.push(...S);for(let h of p.namedChildren)h.type==="identifier"&&!S.includes(h.text)&&b.push("?"+h.text);m(p.endIndex,p,b,T,"declare")}else if(y==="expression_statement"){let S=p.text.match(/^([a-zA-Z_]\w*)\s*=(?!=)/),h=p.text.match(/^(?:std::)?cin\s*>>\s*([a-zA-Z_]\w*)\s*;/),A=(S||h)?.[1];A&&b.includes("?"+A)&&b.push(A),m(p.endIndex,p,b,T,"execute")}else if(y==="compound_statement")d(p,b,T);else if(["return_statement","break_statement","continue_statement","throw_statement"].includes(y))m(p.startIndex,p,b,T,y.split("_")[0]);else if(y==="if_statement")m(p.startIndex,p,b,T,"check"),c(Q_(p,"consequence"),b,T),c(Q_(p,"alternative"),b,T),m(p.endIndex,p,b,T,"resume");else if(["for_statement","for_range_loop","while_statement","do_statement"].includes(y)){let S=Q_(p,"initializer"),h=S?nr(S):te(Q_(p,"declarator")),A=Q_(p,"body");if(!A)return;let E=[...b,...h];l(A.startIndex,"{"),m(A.startIndex,p,E,T,"loop"),f(A,E,T),l(A.endIndex,"}"),m(p.endIndex,p,b,T,"done")}else if(y==="try_statement")for(let S of p.namedChildren){let h=S.type==="catch_clause"?Q_(S,"body"):S;h?.type==="compound_statement"&&d(h,b,T)}}for(let p of r.rootNode.descendantsOfType("function_definition")){let b=Q_(p,"body");if(b?.type!=="compound_statement"||/\b(constexpr|consteval|constinit)\b/.test(p.text.split("{")[0]))continue;let T=Q_(p,"declarator"),y=Q_(T,"declarator")?.text||"function",S=Q_(T,"parameters")?.namedChildren.flatMap(h=>te(Q_(h,"declarator")))||[];m(b.startIndex+1,b,S,y,"enter"),d(b,S,y),b.lastNamedChild?.type!=="return_statement"&&m(b.endIndex-1,b.lastChild,[],y,"exit")}r.delete();let u=a?"":xt.replaceAll("@TRACE@",e)+`
`,w=0;for(let[p,b]of o.sort((T,y)=>T[0]-y[0]))u+=_.slice(w,p)+b,w=p;return{code:u+_.slice(w),points:s}}function ie(n,_,e){let t=n.split(_),a=t.shift(),r=!1,s=[];for(let o of t){if(o.startsWith("limit")){r=!0;break}let l=o.indexOf("@END@");if(l<0)continue;let[m,...d]=o.slice(0,l).split("|"),c=e[Number(m)];if(!c)continue;let f=d.map(u=>{let[w,p,b,T,y=""]=u.split("~");return{name:w,address:p,kind:b,target:T,value:y.replace(/%([a-f0-9]{2})/gi,(S,h)=>String.fromCharCode(parseInt(h,16)))}});s.push({...c,variables:f,io:a.slice(-2048)}),a+=o.slice(l+6)}return{events:s,limited:r,output:a.slice(0,8e3)}}var e_=(n,_)=>n?.childForFieldName(_),pl=n=>n.startPosition.row+1,ke=/^[A-Za-z_]\w*$/,k_="::corelab_threads::",xn=" co_await std::suspend_always{}; ",At=n=>e_(n,"declarator")?.text;function Pi(n,_){if(!ke.test(_))throw Error("Line "+pl(n)+" needs a simple name in thread mode.");return _}function Hn(n){return n.childrenForFieldName("declarator").map(_=>{let e=_.type==="init_declarator"?e_(_,"declarator"):_,t=e.type==="identifier"?e.text:At(e);return{node:_,name:t,value:e_(_,"value")||e_(_,"parameters")}})}function er(n){return(e_(n,"parameters")?.namedChildren||[]).map(e=>e_(e,"declarator")?.text.match(/\w+$/)?.[0]).filter(Boolean)}function Rn(n,_){let e=n.startIndex,t="";for(let[a,r]of _)t+=n.text.slice(e-n.startIndex,a.startIndex-n.startIndex)+r,e=a.endIndex;return t+n.text.slice(e-n.startIndex)}var kn=n=>new Set(n.descendantsOfType("identifier").map(_=>_.text)),Et=n=>/^(?:std::)?thread$/.test(n),Ue=n=>/^(?:std::)?mutex$/.test(n),tr=n=>/^(?:std::)?(?:lock_guard|unique_lock|scoped_lock)(?:<.*>)?$/.test(n);function Oe(n,_=!1){let e=e_(n,"type")?.text||"";return Et(e)||Ue(e)||tr(e)?[]:Hn(n).filter(t=>t.name&&ke.test(t.name)&&t.value?.type!=="lambda_expression"&&(_||t.value||/vector|atomic|string|shared_ptr|unique_ptr/.test(e))).map(t=>({name:t.name,atomic:/atomic/.test(e)}))}function Di(n){return Array.from(new Map(n.map(_=>[_.name,_])).values()).slice(-16)}function hl(n,_,e,t=[],a=[],r=""){let s=new Set(t),o=new Set(a),l=Di(e).map(({name:m})=>{let d=o.has(m)?"w":s.has(m)?"r":"-";return k_+'watch("'+d+m+'",'+m+");"}).join("");return" "+k_+"begin("+n+',"'+_+'");'+l+r+"::corelab_trace::end();"+xn}var ae=65536;function Fi(n){return n.namedChildren.flatMap(_=>/^preproc_if/.test(_.type)?Fi(_):[_])}function ir(n,_){let e=new Set,t=new Set,a=new Set,r=new Map;for(let[l,m]of Object.entries(_)){let d=n.parse(m);try{let c=[],f=[],u=[];for(let w of Fi(d.rootNode))if(w.type==="preproc_include"&&c.push(e_(w,"path").text.slice(1,-1)),w.type==="declaration"&&e_(w,"declarator")?.type!=="function_declarator"&&f.push(...Oe(w,!0)),w.type==="function_definition"){let p=At(e_(w,"declarator"));p&&ke.test(p)&&(u.push({name:p,first:w.startPosition.row+1,last:w.endPosition.row+1}),e_(w,"type")?.text==="void"&&a.add(p))}for(let w of d.rootNode.descendantsOfType("declaration")){let p=e_(w,"type")?.text;if(Ue(p))for(let b of Hn(w))t.add(b.name);if(Et(p))for(let{value:b}of Hn(w)){let T=b?.namedChildren[0]?.text.trim();T&&ke.test(T)&&e.add(T)}}r.set(l,{globals:f,headers:c,functions:u})}finally{d.delete()}}let s={},o=Object.keys(_);for(let[l,m]of o.entries()){let c=function(f){if(d.has(f)||!r.has(f))return[];d.add(f);let{globals:u,headers:w}=r.get(f);return[...w.flatMap(c),...u]},d=new Set;s[m]={workers:e,locks:t,helpers:a,file:m,offset:l*ae,globals:c(m),functions:r.get(m).functions}}return s}function St(n,_,e,t=0,a=null){let r=l=>(a?.offset||0)+l.startPosition.row+1,s=(l,...m)=>hl(r(l),...m),o=n.parse(_);try{let u=function(g,x){let I=e_(g,"body"),R=e_(g,"declarator"),C=e_(g,"captures").text,F=kn(I),O=x.filter(W=>F.has(W.name)&&(/^\[\s*[&=]/.test(C)||new RegExp("\\b"+W.name+"\\b").test(C))),M=er(R).map(W=>({name:W}));return C+(R?R.text.replace(/->.*$/,""):"()")+" -> "+k_+"task "+w(I,[...m,...O,...M],!0)},w=function(g,x,I=!1){let R=[...x],C=[];for(let O of g.namedChildren)O.type!=="comment"&&C.push([O,T(O,R)]);let F=Rn(g,C);return I?"{"+s(g,"enter",x)+F.slice(1,-1)+" co_return; }":F},p=function(g,x){return g.type==="compound_statement"?w(g,x):g.type==="else_clause"?"else "+p(g.lastNamedChild,x):"{"+T(g,[...x])+"}"},b=function(g,x){return Pi(x,g)," while(!"+k_+"acquire("+g+","+r(x)+',"'+g+'")){'+xn+"} "+xn},T=function(g,x){let I=g.text,R=g.type,C=r(g);if(R==="compound_statement")return w(g,x);if(R==="declaration"){let F=e_(g,"type")?.text;if(Ue(F))return I.replace(F,k_+"mutex");if(Et(F)){let L=[[e_(g,"type"),k_+"thread"]];for(let{node:W,name:D,value:P}of Hn(g)){if(!P||!P.namedChildCount)throw Error("Line "+C%ae+" needs a thread handle and worker.");Pi(g,D);let H=P.namedChildren.filter(__=>__.type==="lambda_expression"),s_=Rn(P,H.map(__=>[__,u(__,x)]));L.push([W,D+"("+C+',"'+D+'",'+s_.slice(1,-1)+")"])}return Rn(g,L)+xn}if(tr(F)){let[{name:L,value:W}]=Hn(g),D=W?.text.slice(1,-1).trim();if(!c.has(D))throw Error("Line "+C%ae+" needs one named std::mutex per guard.");return b(D,g)+k_+"guard "+Pi(g,L)+"{"+D+","+C+',"'+D+'"};'}let O=g.namedChildren.flatMap(L=>L.type==="init_declarator"&&e_(L,"value")?.type==="lambda_expression"?[e_(L,"value")]:[]);if(O.length)return Rn(g,O.map(L=>[L,u(L,x)]));let M=kn(g);return x.push(...Oe(g)),I+s(g,"declare",x,M)}if(R==="expression_statement"){let F=I.match(/^([A-Za-z_]\w*)\s*\.\s*(join|lock|unlock)\s*\(\s*\)\s*;/);if(F){let[,n_,d_]=F;return d_==="lock"?b(n_,g):d_==="unlock"?k_+"release("+n_+","+C+',"'+n_+'");'+xn:"while(!"+k_+"joining("+n_+","+C+',"'+n_+'")){'+xn+"}"+xn}let O=e_(g.firstNamedChild,"function")?.text;if(O&&f(O)&&!x.some(n_=>n_.name===O))return"{ auto corelab_child="+I+" while(true){corelab_child.frame.resume();if(corelab_child.frame.done()){corelab_child.frame.destroy(); break;}"+xn+"}"+s(g,"execute",x)+"}";if(/^(?:std::)?this_thread::yield\s*\(/.test(I))return s(g,"yield",x);let M=kn(g),L=I.match(/^(?:(\+\+|--)\s*(\w+)|(\w+)\s*(\+\+|--))\s*;$/),W=I.match(/^(\w+)\s*([+\-*/])=\s*(.+);$/s),D=I.match(/^(\w+)\s*=\s*\1\s*([+\-*/])\s*(.+);$/s),P=W||D,H=L?.[2]||L?.[3]||P?.[1];if(H&&Di(x).some(n_=>n_.name===H&&!n_.atomic)){let n_=L?(L[1]||L[4])[0]+" 1":P[2]+" ("+P[3]+")",d_=k_+'watch("-snapshot",corelab_read);';return"{auto corelab_read="+H+";"+s(g,"read",x,M,[],d_)+H+"=corelab_read "+n_+";"+s(g,"write",x,[],[H],d_)+"}"}let s_=I.match(/^(\w+)\s*(?:=(?!=)|\.(?:push_back|pop_back|emplace_back|clear|store|fetch_add|fetch_sub|reset|exchange)\s*\()/)?.[1]||H,__=Di(x).some(n_=>n_.atomic&&M.has(n_.name));return I+s(g,__?"atomic":/\b(cout|printf|puts)\b/.test(I)?"output":"execute",x,M,s_?[s_]:[])}if(["for_statement","while_statement","for_range_loop","do_statement"].includes(R)){let F=e_(g,"body"),O=e_(g,"initializer"),M=[...x,...O?.type==="declaration"?Oe(O):[]],L=e_(g,"condition");return Rn(g,[[F,"{"+s(g,"loop",M,L?kn(L):[])+p(F,M)+"}"]])}if(R==="if_statement"){let F=e_(g,"condition");return s(g,"check",x,kn(F))+Rn(g,["consequence","alternative"].map(O=>e_(g,O)).filter(Boolean).map(O=>[O,p(O,x)]))}if(R==="return_statement"){let F=I.slice(6,-1).trim();return(F?k_+"status=("+F+");":"")+" co_return;"}if(["break_statement","continue_statement","comment","using_declaration"].includes(R))return I;throw Error("Line "+C%ae+" uses "+R.replaceAll("_"," ")+". Try a loop, an if block or a direct worker statement.")},l=o.rootNode,m=a?.globals||l.namedChildren.filter(g=>g.type==="declaration").flatMap(g=>Oe(g,!0)),d=new Set(a?.workers),c=new Set(a?.locks);for(let g of l.descendantsOfType("declaration")){let x=e_(g,"type")?.text;if(Ue(x))for(let I of Hn(g))c.add(I.name);if(Et(x))for(let{value:I}of Hn(g)){let R=I?.namedChildren[0]?.text.trim();R&&ke.test(R)&&d.add(R)}}let f=g=>d.has(g)||a?.helpers.has(g),y=[],S=!1;for(let g of Fi(l)){if(g.type==="preproc_include"&&/[<"](thread|mutex)[>"]/.test(g.text)){y.push([g,`
`]);continue}if(g.type==="declaration"&&Ue(e_(g,"type")?.text)){y.push([g,g.text.replace(e_(g,"type").text,k_+"mutex")]);continue}if(g.type==="declaration"&&e_(g,"declarator")?.type==="function_declarator"&&f(At(e_(g,"declarator")))){y.push([e_(g,"type"),k_+"task"]);continue}if(g.type!=="function_definition")continue;let x=e_(g,"declarator"),I=At(x),R=e_(g,"body"),C=er(x).map(O=>({name:O}));if(I!=="main"&&!f(I)){if(!a||!R||/\b(constexpr|consteval)\b/.test(g.text.split("{")[0]))continue;let O=[...m,...C],M=(D,P,H=[])=>s(D,P,O,H).slice(0,-xn.length),L=[];for(let D of R.namedChildren)D.type==="return_statement"?L.push([D,M(D,"return",kn(D))+D.text]):(D.type==="declaration"||D.type==="expression_statement")&&(D.type==="declaration"&&O.push(...Oe(D)),L.push([D,D.text+M(D,"execute",kn(D))]));let W=Rn(R,L);y.push([R,"{"+M(R,"enter")+W.slice(1)]);continue}let F=I==="main"?"corelab_main()":x.text;I==="main"&&(S=!0),y.push([g,(g.text.trimStart().startsWith("inline ")?"inline ":"")+k_+"task "+F+w(R,[...m,...C],!0)])}if(!S&&!a)throw Error("Add an int main() function to start the thread simulation.");let h=[0,1,2].includes(t)?t:0,A=a?.file||"main.cpp";return(A.endsWith(".hpp")?"":xt.replaceAll("@TRACE@",e)+`
`+_r+`
`)+'#line 1 "'+A+`"
`+Rn(l,y)+(S?`
int main(){return `+k_+"run(corelab_main(),"+h+`);}
`:"")}finally{o.delete()}}function It(n,_,e=["main.cpp"]){let t=ie(n,_,{"-1":{}}),a=[],r=[],s=new Map,o=new Map,l=new Map,m=()=>Array(9).fill(0),d=(w,p)=>p?.forEach((b,T)=>w[T]=Math.max(w[T],b)),c=(w,p)=>{a[w]={id:w,name:p,status:"ready",core:w===0?0:(w-1)%2},r[w]=m()};c(0,"main");let f=new Map;for(let{variables:w}of t.events)for(let p of w.slice(2))p.name!=="-snapshot"&&(f.has(p.address)||f.set(p.address,new Set),f.get(p.address).add(w[0].address));let u=0;for(let w of t.events){let[p,b,...T]=w.variables,y=Number(p.address),S=Number(p.value),h=p.kind,A=e[Math.floor(Number(p.target)/ae)],E=Number(p.target)%ae,g=b.value,x=a[y],I=r[y],R=s.get(g)||{name:g,owner:null,clock:m()};if(h==="lock"&&d(I,R.clock),h==="join"&&d(I,r[S]),I[y]++,x.status="ready",h==="spawn"&&(c(S,g),d(r[S],I)),h==="waitJoin"&&(x.status="join "+g),h==="finish"&&(x.status="done"),h==="blocked"&&(x.status="wait "+g),h==="lock"&&(R.owner=y,s.set(g,R)),h==="unlock"){R.owner=null,R.clock=[...I];for(let M of a)M.status==="wait "+g&&(M.status="ready")}let C=[],F=[];for(let M of T){let L=M.name[0];if(M.name=M.name.slice(1),M.name==="snapshot"&&L==="-"&&["read","write"].includes(h)&&M===T.at(-1)){x.snapshot=M.value;continue}l.has(M.address)||l.set(M.address,{...M,seen:new Set});let W=l.get(M.address);if(W.value=M.value,W.seen.add(y),L==="-"||(F.push(M.name),M.kind==="atomic"))continue;let D=o.get(M.address)||[];for(let P of D)P.id===y||L==="r"&&P.mode==="r"||P.tick<=I[P.id]||C.push({name:M.name,thread:a[P.id].name,line:P.line,file:P.file});o.set(M.address,[...D.filter(P=>P.id!==y||P.mode!==L),{mode:L,id:y,line:E,file:A,tick:I[y]}])}h==="write"&&delete x.snapshot,C.length&&u++;let O=[...l.values()].filter(M=>f.get(M.address)?.size>1).slice(-12);Object.assign(w,{line:E,file:A,action:h,fn:x.name,variables:T,id:y,label:g,target:S,accesses:F,conflicts:C,races:u,threads:a.map(M=>({...M})),locks:[...s.values()].map(({name:M,owner:L})=>({name:M,owner:L})),shared:O.map(({name:M,value:L,address:W,kind:D,seen:P})=>({name:M,value:L,address:W,kind:D,shared:P.size>1}))})}return{...t,threaded:!0,races:u}}function x_(n){return n.reason===void 0?new DOMException("Runtime asset load aborted","AbortError"):n.reason}function re(n,_,e){return _?new Promise((t,a)=>{let r=!1,s=()=>{r||(r=!0,_.removeEventListener("abort",s),a(x_(_)))};_.addEventListener("abort",s,{once:!0}),n.then(o=>{if(r){e&&Promise.resolve().then(()=>e(o,_.reason)).catch(()=>{});return}r=!0,_.removeEventListener("abort",s),t(o)},o=>{r||(r=!0,_.removeEventListener("abort",s),a(o))}),_.aborted&&s()}):n}var He=class extends Error{code;phase;runtimeId;profileId;recoverable;constructor(_,e){super(_,{cause:e.cause}),this.name="WasmIdleError",this.code=e.code,this.phase=e.phase,this.runtimeId=e.runtimeId,this.profileId=e.profileId,this.recoverable=e.recoverable??!1}};var V_=class extends He{constructor(_,e={}){super(_,{...e,code:"runtime-configuration",phase:e.phase??"configuration",recoverable:e.recoverable??!1}),this.name="RuntimeConfigurationError"}};var F_=class extends He{constructor(_,e={}){super(_,{...e,code:"asset-integrity",phase:e.phase??"asset",recoverable:e.recoverable??!1}),this.name="AssetIntegrityError"}};var ar=new Set(["application/javascript","text/javascript"]);async function rr(n){let _=n.stage??"compressed",e={runtimeId:n.runtimeId,profileId:n.profileId};if(!n.asset||n.asset.includes("\0"))throw new F_("Runtime asset identity must be a non-empty safe string",e);if(!ArrayBuffer.isView(n.bytes)||Object.prototype.toString.call(n.bytes)!=="[object Uint8Array]")throw new F_(`Runtime asset ${n.asset} did not provide byte data`,e);let t,a,r;if(typeof n.expected=="string"){if(_==="uncompressed")throw new F_(`Runtime asset ${n.asset} is missing uncompressed integrity metadata`,e);t=n.expected}else if(n.expected&&typeof n.expected=="object")if(_==="compressed")t=n.expected.sha256,a=n.expected.bytes,n.expected.uncompressedSha256===void 0&&n.expected.uncompressedBytes===void 0&&(r=n.expected.mediaType);else{if(n.expected.uncompressedSha256===void 0||n.expected.uncompressedBytes===void 0)throw new F_(`Runtime asset ${n.asset} is missing uncompressed integrity metadata`,e);t=n.expected.uncompressedSha256,a=n.expected.uncompressedBytes,r=n.expected.mediaType}else throw new F_(`Runtime asset ${n.asset} has invalid integrity metadata`,e);if(!/^[a-f0-9]{64}$/u.test(t))throw new F_(`Runtime asset ${n.asset} has an invalid expected ${_} SHA-256 digest`,e);if(a!==void 0&&(!Number.isSafeInteger(a)||a<0))throw new F_(`Runtime asset ${n.asset} has an invalid expected ${_} byte size`,e);if(a!==void 0&&n.bytes.byteLength!==a)throw new F_(`Runtime asset ${n.asset} ${_} size mismatch: expected ${a} bytes, received ${n.bytes.byteLength}`,e);if(r!==void 0){if(!r.includes("/"))throw new F_(`Runtime asset ${n.asset} has an invalid expected MIME type`,e);let m=n.mimeType?.split(";",1)[0]?.trim().toLowerCase()||"missing",d=r.trim().toLowerCase();if(m!==d&&!(ar.has(m)&&ar.has(d)))throw new F_(`Runtime asset ${n.asset} MIME type mismatch: expected ${d}, received ${m}`,e)}if(!globalThis.crypto?.subtle)throw new F_("Web Crypto SHA-256 is unavailable",e);let s=n.bytes.byteOffset===0&&n.bytes.byteLength===n.bytes.buffer.byteLength&&n.bytes.buffer instanceof ArrayBuffer?n.bytes.buffer:Uint8Array.from(n.bytes).buffer,o=new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",s)),l=Array.from(o,m=>m.toString(16).padStart(2,"0")).join("");if(l!==t)throw new F_(`Runtime asset ${n.asset} ${_} SHA-256 mismatch: expected ${t}, received ${l}`,e);return Object.freeze({asset:n.asset,stage:_,sha256:l,bytes:n.bytes.byteLength,mediaType:r?n.mimeType?.split(";",1)[0]?.trim().toLowerCase():void 0})}var bl="1.6.0",sr=bl;var or=64*1024*1024;function Gi(n){let _=Object.freeze(Lt(n)),e=async a=>{if(!(!_.enabled||typeof a!="string"||!a||a.length>64*1024))try{let r=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(a)),s=Array.from(new Uint8Array(r),o=>o.toString(16).padStart(2,"0")).join("");return{url:`https://wasm-idle.invalid/.generated-assets/${_.namespace}/${s}`,validationKey:`generated-v1:${s}`}}catch{return}},t=(a,r)=>a.references.some(s=>s.url===r.url&&s.validationKey===r.validationKey);return Object.freeze({async read(a,r){v_(r);let s=await e(a);if(s)return ki(_,r,async(o,l,m)=>{let d=(await Nt(l)).find(f=>t(f,s));if(!d||d.bytes>Math.min(_.maxEntryBytes,_.maxBytes,or))return;let c=await o.match(Ge(_,d.sha256));try{if(!c)throw new Error("Generated artifact body is missing");let f=await yl(c,d.bytes,m);await Gn(rr({asset:s.url,bytes:f,expected:d}),m),v_(m);try{mr(d,{...s,sha256:d.sha256,bytes:d.bytes},_),await Bn(l,"readwrite",u=>u.put(d))}catch{}return f}catch{v_(m),await Rt(o,l,_,d);return}})},async write(a,r,s){if(v_(s),!cr(_)||!r.byteLength||r.byteLength>Math.min(_.maxBytes,_.maxEntryBytes,or))return!1;let o=await e(a);if(!o)return!1;let l=Uint8Array.from(r),m;try{m=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",l)),d=>d.toString(16).padStart(2,"0")).join("")}catch{return!1}return await ki(_,s,async(d,c)=>{let f=await Nt(c),u=new Set(f.map(b=>Ge(_,b.sha256)));for(let b of await d.keys())u.has(b.url)||await d.delete(b);for(let b of f)b.sha256===m||!t(b,o)||(b.references=b.references.filter(T=>T.url!==o.url||T.validationKey!==o.validationKey),b.references.length?await Bn(c,"readwrite",T=>T.put(b)):await Rt(d,c,_,b));f=await Nt(c);let w=f.find(b=>b.sha256===m),p=w??{sha256:m,bytes:l.byteLength,lastUsed:0,references:[]};if(p.bytes!==l.byteLength||(mr(p,{...o,sha256:m,bytes:l.byteLength},_),!await El(d,c,_,f,w?0:l.byteLength,w?0:1,m)))return!1;v_(s),await d.put(Ge(_,m),new Response(l,{headers:{"Content-Type":"application/octet-stream","Content-Length":String(l.byteLength)}}));try{await Bn(c,"readwrite",b=>b.put(p))}catch(b){throw w||await d.delete(Ge(_,m)),b}return!0})??!1},async remove(a,r){let s=await e(a);s&&await ki(_,r,async(o,l)=>{for(let m of await Nt(l))t(m,s)&&(m.references=m.references.filter(d=>d.url!==s.url||d.validationKey!==s.validationKey),m.references.length?await Bn(l,"readwrite",d=>d.put(m)):await Rt(o,l,_,m))})}})}var lr=Object.freeze({enabled:!0,maxBytes:512*1024*1024,maxEntryBytes:512*1024*1024,maxEntries:4096,storageReserveBytes:64*1024*1024,eviction:"lru",namespace:"wasm-idle",version:sr}),Hi=3e3,vl=3e4,Oi=new Set,gl={};function Lt(...n){return wl([gl,...n])}function wl(n){let _={...lr};for(let e of n)if(e===!1)_.enabled=!1;else if(e)for(let[t,a]of Object.entries(e))a!==void 0&&Object.hasOwn(lr,t)&&(_[t]=a);for(let e of["maxBytes","maxEntryBytes","maxEntries","storageReserveBytes"])if(!Number.isSafeInteger(_[e])||_[e]<0)throw new TypeError(`Invalid asset cache ${e}`);if(typeof _.enabled!="boolean"||!["lru","none"].includes(_.eviction))throw new TypeError("Invalid asset cache policy");if(typeof _.namespace!="string"||!/^[a-zA-Z0-9._-]{1,100}$/u.test(_.namespace))throw new TypeError("Invalid asset cache namespace");if(typeof _.version!="string"||!_.version||_.version.length>256)throw new TypeError("Invalid asset cache version");return _}function v_(n){if(n?.aborted)throw n.reason!==void 0?n.reason:new DOMException("Aborted","AbortError")}function Ui(n){return`wasm-idle-assets-v1:${n.namespace}`}function Ge(n,_){return`https://wasm-idle.invalid/.runtime-assets/${n.namespace}/${_}`}function cr(n){try{return n.enabled&&n.maxBytes>0&&n.maxEntryBytes>0&&n.maxEntries>0&&typeof globalThis.caches<"u"&&typeof globalThis.indexedDB<"u"&&typeof globalThis.navigator?.locks?.request=="function"}catch{return!1}}function Gn(n,_){return new Promise((e,t)=>{let a=()=>{_.removeEventListener("abort",a),t(_.reason)};n.then(r=>{_.removeEventListener("abort",a),_.aborted?t(_.reason):e(r)},r=>{_.removeEventListener("abort",a),t(r)}),_.aborted?a():_.addEventListener("abort",a,{once:!0})})}function Tl(n,_){return v_(_),new Promise((e,t)=>{let a=!1,r=indexedDB.open(n,1),s=()=>{a=!0,_.removeEventListener("abort",s),t(_.reason)};_.addEventListener("abort",s,{once:!0}),r.onupgradeneeded=()=>{a?r.transaction?.abort():r.result.createObjectStore("assets",{keyPath:"sha256"})},r.onsuccess=()=>{_.removeEventListener("abort",s),a?r.result.close():(a=!0,e(r.result))},r.onerror=()=>{_.removeEventListener("abort",s),a=!0,t(r.error)}})}function Bn(n,_,e){return v_(n.signal),new Promise((t,a)=>{let r=n.connection.transaction("assets",_),s=()=>{try{r.abort()}catch{}},o=setTimeout(s,Hi);n.signal.addEventListener("abort",s,{once:!0});let l=()=>{clearTimeout(o),n.signal.removeEventListener("abort",s)},m;try{m=e(r.objectStore("assets"))}catch(d){l();try{r.abort()}catch{}a(d);return}r.oncomplete=()=>{l(),n.signal.aborted?a(n.signal.reason):t(m.result)},r.onabort=()=>{l(),a(n.signal.aborted?n.signal.reason:r.error??new Error("Asset cache database transaction failed"))}})}async function ki(n,_,e,t="exclusive"){if(v_(_),!cr(n))return;let a=new AbortController,r=()=>a.abort(_?.reason);_?.addEventListener("abort",r,{once:!0});let s=Ui(n),o=setTimeout(()=>{Oi.add(s),a.abort(new Error("Asset cache lock timed out"))},Oi.has(s)?Hi:vl);try{let l=navigator.locks.request(s,{signal:a.signal,mode:t},async()=>{let m=a.signal;Oi.delete(s),v_(m),clearTimeout(o),o=setTimeout(()=>a.abort(new Error("Asset cache operation timed out")),Hi);let d=await Tl(Ui(n),m);try{v_(m);let c=await Gn(caches.open(Ui(n)),m);v_(m);let u=await e({match:(...w)=>(v_(m),Gn(c.match(...w),m)),keys:(...w)=>(v_(m),Gn(c.keys(...w),m)),put:async(...w)=>{v_(m),await c.put(...w),v_(m)},delete:async(...w)=>{v_(m);let p=await c.delete(...w);return v_(m),p}},{connection:d,signal:m},m);return v_(m),u}finally{d.close()}});return await Gn(l,a.signal)}catch{v_(_);return}finally{clearTimeout(o),_?.removeEventListener("abort",r)}}function mr(n,_,e){let t=_.version??e.version;if(!n.references.some(a=>a.version===t&&a.url===_.url&&a.validationKey===_.validationKey)){if(n.references.length>=4096)throw new Error("Asset cache reference limit reached");n.references.push({version:t,url:_.url,validationKey:_.validationKey})}n.lastUsed=Date.now()}function dr(n){return!!n&&/^[a-f0-9]{64}$/u.test(n.sha256)&&Number.isSafeInteger(n.bytes)&&n.bytes>=0&&Number.isFinite(n.lastUsed)&&Array.isArray(n.references)&&n.references.length<=4096&&n.references.every(_=>typeof _?.version=="string"&&typeof _.url=="string"&&(_.validationKey===void 0||typeof _.validationKey=="string"))}async function Nt(n){let _=await Bn(n,"readonly",e=>e.getAll());for(let e of _)dr(e)||await Bn(n,"readwrite",t=>t.delete(e.sha256));return _.filter(dr)}async function Rt(n,_,e,t){await n.delete(Ge(e,t.sha256)),await Bn(_,"readwrite",a=>a.delete(t.sha256))}async function xl(n){try{return v_(n),await Gn(Promise.resolve(navigator.storage?.estimate?.()),n)}catch{v_(n);return}}async function yl(n,_,e){v_(e);let t=n.body?.getReader();if(!t)return new Uint8Array;let a=[],r=0;try{for(;;){v_(e);let{done:l,value:m}=await Gn(t.read(),e);if(l)break;if(r+=m.byteLength,r>_)throw new Error("Cached asset exceeds expected size");a.push(m)}}catch(l){throw t.cancel().catch(()=>{}),l}finally{t.releaseLock()}let s=new Uint8Array(r),o=0;for(let l of a)s.set(l,o),o+=l.byteLength;return s}async function Al(n,_,e){let t=await xl(e);return typeof t?.quota!="number"||typeof t.usage!="number"||!Number.isFinite(t.quota)||!Number.isFinite(t.usage)?n.maxBytes:Math.max(0,Math.min(n.maxBytes,t.quota-t.usage+_-n.storageReserveBytes))}async function El(n,_,e,t,a,r,s){let o=t.reduce((c,f)=>c+f.bytes,0),l=t.length,m=await Al(e,o,_.signal);if(a>m||r>e.maxEntries)return!1;let d=()=>o+a<=m&&l+r<=e.maxEntries;if(d())return!0;if(e.eviction==="none")return!1;for(let c of[...t].sort((f,u)=>f.lastUsed-u.lastUsed||f.sha256.localeCompare(u.sha256)))if(c.sha256!==s&&(await Rt(n,_,e,c),o-=c.bytes,l--,d()))return!0;return d()}var Ln=class extends Error{code;path;limit;actual;constructor(_,e,t={}){super(e),this.name="WorkspaceValidationError",this.code=_,this.path=t.path,this.limit=t.limit,this.actual=t.actual}},Sl=Object.freeze({maxFiles:256,maxFileBytes:2*1024*1024,maxTotalBytes:8*1024*1024,maxPathBytes:1024,caseSensitive:!1}),Jf=new TextEncoder;var Ct=Object.getPrototypeOf(Uint8Array.prototype),Zf=Object.getOwnPropertyDescriptor(Ct,Symbol.toStringTag).get,_p=Object.getOwnPropertyDescriptor(Ct,"byteLength").get,np=Object.getOwnPropertyDescriptor(Ct,"byteOffset").get,ep=Object.getOwnPropertyDescriptor(Ct,"buffer").get;function H_(n){if(n.debugMode!==void 0){if(n.debugMode==="none"||n.debugMode==="trace"||n.debugMode==="lldb")return n.debugMode;throw new Error(`unsupported wasm-clang debug mode: ${String(n.debugMode)}`)}return n.debug?"trace":"none"}function se(n,..._){let e={};for(let t of _)e[t]=(n[t]||(()=>0)).bind(n);return e}function Wn(n,_,e=-1){let t=e===-1?n.length:_+e,a="";for(let r=_;r<t&&n[r];++r)a+=String.fromCharCode(n[r]);return a}function ur(n,_,e=-1){let t=e===-1?n.length:_+e,a=[];for(let r=_;r<t&&n[r];++r)a.push(n[r]);return new TextDecoder().decode(Uint8Array.from(a))}function zn(n,_,e){(_<0||!Number.isInteger(_))&&(n=n.subarray(_,_+e),_=0);let t=_+e;if(!Number.isInteger(e)||e<=0||t>n.length)throw new Error("TAR has an invalid octal number");if(n[_]===128||n[_]===255){let s=BigInt(n[_]&127);for(let l=_+1;l<t;++l)s=s<<8n|BigInt(n[l]);let o=Number(BigInt.asIntN(e*8-1,s));if(!Number.isSafeInteger(o))throw new Error("TAR number exceeds the safe integer range");return o}for(;_<t&&n[_]===32;)++_;let a=_,r=0;for(;_<t;++_){let s=n[_]-48;if(s<0||s>7)break;r=r*8+s}if(_===a)throw new Error("TAR has an invalid octal number");for(;_<t&&(n[_]===0||n[_]===32);)++_;if(_!==t)throw new Error("TAR has an invalid octal number");if(!Number.isSafeInteger(r))throw new Error("TAR number exceeds the safe integer range");return r}var Vn=class{memory;view;buffer;u8;u32;constructor(_){this.memory=_,this.buffer=_.buffer,this.view=new DataView(this.buffer),this.u8=new Uint8Array(this.buffer),this.u32=new Uint32Array(this.buffer)}check(){this.buffer.byteLength===0&&(this.buffer=this.memory.buffer,this.view=new DataView(this.buffer),this.u8=new Uint8Array(this.buffer),this.u32=new Uint32Array(this.buffer))}read8(_){return this.u8[_]}read32(_){return this.u32[_>>2]}readInt32(_){return this.view.getInt32(_,!0)}readFloat32(_){return this.view.getFloat32(_,!0)}readFloat64(_){return this.view.getFloat64(_,!0)}readStr(_,e){return Wn(this.u8,_,e)}readStrR(_,e){return ur(this.u8,_,e)}write8(_,e){this.u8[_]=e}write32(_,e){this.u32[_>>2]=e}write64(_,e,t=0){this.write32(_,e),this.write32(_+4,t)}writeStr(_,e){return _+=this.write(_,e),this.write8(_,0),e.length+1}writeUint8(_,e){return new Uint8Array(this.buffer,_,e.length).set(e),e.length}write(_,e){if(e instanceof ArrayBuffer)return this.writeUint8(_,new Uint8Array(e));if(e instanceof SharedArrayBuffer)return this.writeUint8(_,new Uint8Array(e));if(typeof e=="string"){let t=new Uint8Array(this.buffer,_,e.length);for(let a=0;a<e.length;a++)t[a]=e.charCodeAt(a);return t.length}return this.writeUint8(_,e)}};var Qr=new WeakMap;function Kr(n){let _=n??globalThis.fetch;if(!_)throw new Error("Fetch is unavailable while loading runtime assets");let e=Qr.get(_);return e||(e={modules:new Map,buffers:new Map},Qr.set(_,e)),{provider:_,cache:e}}var Jr=new WeakMap;function Zr(n){return Jr.get(n)??Promise.resolve(void 0)}async function Yl(n){try{return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",n)),_=>_.toString(16).padStart(2,"0")).join("")}catch{return}}var Ql=n=>n.byteLength>=2&&n[0]===31&&n[1]===139,Te=128*1024*1024,$t=4*1024*1024,_s=64*1024,Kl=64*1024*1024;function ns(n,_,e,t,a){let r=_+e.byteLength;if(r>n.byteLength){let s=new Uint8Array(Math.min(t,Math.max(r,n.byteLength*2,a)));_>0&&s.set(n.subarray(0,_)),n=s}return n.set(e,_),n}async function es(n,_,e,t,a=0){let r=n.getReader(),s=t,o=!1;if(s?.aborted){o=!0;let p=x_(s);try{Promise.resolve(r.cancel(p)).catch(()=>{})}catch{}try{r.releaseLock()}catch{}throw p}let l,m=s?new Promise((p,b)=>{l=()=>{if(o)return;o=!0;let T=x_(s);try{Promise.resolve(r.cancel(T)).catch(()=>{})}catch{}b(T)},s.addEventListener("abort",l,{once:!0})}):void 0,d=new Uint8Array(a?0:Math.min(_s,e)),c=0,f=!1,u,w;try{for(y_(s);;){let p=r.read(),{done:b,value:T}=m?await Promise.race([p,m]):await p;if(y_(s),b)break;if(!T)continue;let y=c+T.byteLength;if(y>e)throw new Error(`Runtime asset ${_} decompressed size exceeds the ${e} byte limit`);d=ns(d,c,T,e,a),c=y}y_(s),u=d.subarray(0,c),f=!0}catch(p){if(s?.aborted)throw x_(s);if(!o){o=!0;try{Promise.resolve(r.cancel(p)).catch(()=>{})}catch{}}throw p}finally{l&&s?.removeEventListener("abort",l);try{r.releaseLock()}catch(p){f&&(w={error:p})}}if(w)throw w.error;return u}function la(n){let _;try{_=new URL(n,typeof location<"u"?location.href:void 0)}catch{throw new Error("Runtime asset URL must be absolute outside a browser document")}if(_.protocol!=="http:"&&_.protocol!=="https:")throw new Error("Runtime assets must use HTTP(S)");if(_.username||_.password)throw new Error("Runtime asset URLs must not include credentials");if(_.hash)throw new Error("Runtime asset URLs must not include fragments");return _}function ts(n){let _=n.headers.get("Content-Length");if(_===null)return 0;let e=Number(_);if(!/^\d+$/u.test(_)||!Number.isSafeInteger(e))throw new Error("Runtime asset has an invalid Content-Length");return e}function y_(n){if(n?.aborted)throw x_(n)}function O_(n,_){try{n.body?.cancel(_).catch(()=>{})}catch{}}async function is(n,_,e,t,a,r=0){if(a?.aborted){let T=x_(a);throw O_(n,T),T}let s;try{s=ts(n)}catch(T){throw O_(n,T),T}if(s>e)throw O_(n),new Error(`Runtime asset ${_} size exceeds the ${e} byte limit`);if(!n.body){let T=new Uint8Array(await re(n.arrayBuffer(),a));if(a?.aborted)throw x_(a);if(T.byteLength>e)throw new Error(`Runtime asset ${_} size exceeds the ${e} byte limit`);let y=T.slice();return t?.set?.(1),{bytes:y,ownsExactBuffer:!0}}let o=a,l=n.body.getReader(),m=!1,d=T=>{if(!m){m=!0;try{Promise.resolve(l.cancel(T)).catch(()=>{})}catch{}}};if(o?.aborted){let T=x_(o);d(T);try{l.releaseLock()}catch{}throw T}let c,f=o?new Promise((T,y)=>{c=()=>{let S=x_(o);d(S),y(S)},o.addEventListener("abort",c,{once:!0})}):void 0,u,w=0,p,b;try{for(u=new Uint8Array(r?0:Math.min(e,s||_s));;){y_(o);let T=l.read(),{done:y,value:S}=f?await Promise.race([T,f]):await T;if(y_(o),y)break;if(!S)continue;let h=w+S.byteLength;if(h>e){let A=new Error(`Runtime asset ${_} size exceeds the ${e} byte limit`);throw d(A),A}u=ns(u,w,S,e,r),w=h,s>0&&t?.set?.(w/s)}y_(o),p=u.subarray(0,w)}catch(T){if(o?.aborted){let y=x_(o);throw d(y),y}throw d(T),T}finally{c&&o?.removeEventListener("abort",c);try{l.releaseLock()}catch(T){o?.aborted||(b={error:T})}}if(o?.aborted){let T=x_(o);throw d(T),T}if(b)throw b.error;return{bytes:p,ownsExactBuffer:p.byteLength===u.byteLength}}async function as(n,_={}){let e=_.maxBytes??$t;if(!Number.isSafeInteger(e)||e<=0)throw new Error("Runtime JSON byte limit must be a positive safe integer");let t=la(n.toString()),a=_.label?.trim()||"runtime JSON",r=_.fetchImpl??globalThis.fetch?.bind(globalThis);if(!r)throw new Error(`Fetch is unavailable while loading ${a}`);if(_.signal?.aborted)throw x_(_.signal);let s={cache:"no-store",credentials:"omit",redirect:"error",referrerPolicy:"no-referrer"};_.signal&&(s.signal=_.signal);let o=Promise.resolve(r(t.toString(),s)),l=await re(o,_.signal,(c,f)=>{O_(c,f)});if(_.signal?.aborted){let c=x_(_.signal);throw O_(l,c),c}if(l.url){let c;try{c=new URL(l.url)}catch{throw O_(l),new Error(`${a} returned an invalid final URL`)}if(c.href!==t.href)throw O_(l),new Error(`${a} returned an unexpected final URL`)}if(!l.ok)throw O_(l),new Error(`Failed to load ${a} from ${t}: ${l.status}`);let{bytes:m}=await is(l,t,e,void 0,_.signal),d;try{d=new TextDecoder("utf-8",{fatal:!0}).decode(m)}catch(c){throw new Error(`${a} is not valid UTF-8`,{cause:c})}try{return JSON.parse(d)}catch(c){throw new Error(`${a} is not valid JSON`,{cause:c})}}async function Jl(n,_="runtime asset",e=Te,t){if(!Number.isSafeInteger(e)||e<0)throw new Error("Runtime asset decompression limit must be a non-negative safe integer");if(y_(t),!Ql(n)){if(n.byteLength>e)throw new Error(`Runtime asset ${_} decompressed size exceeds the ${e} byte limit`);return n}if(typeof DecompressionStream!="function")throw new Error(`Failed to decompress runtime asset ${_}: DecompressionStream('gzip') is unavailable`);try{let a=Uint8Array.from(n),r=new ReadableStream({start(l){l.enqueue(a),l.close()}}),s=new DecompressionStream("gzip"),o=r.pipeThrough({readable:s.readable,writable:s.writable});return await es(o,_,e,t)}catch(a){throw t?.aborted?x_(t):new Error(`Failed to decompress runtime asset ${_}: ${a instanceof Error?a.message:String(a)}`)}}async function Zl(n,_,e,t,a,r=0){if(a?.aborted){let g=x_(a);throw O_(n,g),g}let s;try{s=ts(n)}catch(g){throw O_(n,g),g}if(s>e)throw O_(n),new Error(`Runtime asset ${_} download size exceeds the ${e} byte limit`);if(!n.body){let g=new Uint8Array(await re(n.arrayBuffer(),a));if(y_(a),g.byteLength>e)throw new Error(`Runtime asset ${_} download size exceeds the ${e} byte limit`);let x=await Jl(g,_,e,a);y_(a);let I=x===g?g.slice():x;return t?.set?.(1),I}let o=n.body.getReader(),l=[],m=0,d=0,c=!1,f=!1,u=!1,w=()=>{f||(f=!0,o.releaseLock())},p=g=>{if(!(f||u)){u=!0;try{Promise.resolve(o.cancel(g)).catch(()=>{})}catch{}try{w()}catch{}}};if(a?.aborted){let g=x_(a);throw p(g),g}let b,T=a?new Promise((g,x)=>{b=()=>{let I=x_(a);p(I),x(I)},a.addEventListener("abort",b,{once:!0})}):void 0;try{for(y_(a);m<2;){let g=o.read(),{done:x,value:I}=T?await Promise.race([g,T]):await g;if(y_(a),x){c=!0,w();break}if(!I)continue;let R=d+I.byteLength;if(R>e){let C=new Error(`Runtime asset ${_} download size exceeds the ${e} byte limit`);throw p(C),C}l.push(I),m+=I.byteLength,d=R,s>0&&t?.set?.(Math.min(d/s,1))}y_(a)}catch(g){throw p(g),a?.aborted?x_(a):g}finally{b&&a?.removeEventListener("abort",b)}let y,S;for(let g of l){for(let x of g)if(y===void 0?y=x:S===void 0&&(S=x),S!==void 0)break;if(S!==void 0)break}let h=0,A=new ReadableStream({async pull(g){if(h<l.length){g.enqueue(l[h++]);return}if(c){g.close();return}try{let{done:x,value:I}=await o.read();if(y_(a),x){c=!0,w(),g.close();return}if(!I)return;let R=d+I.byteLength;if(R>e){let C=new Error(`Runtime asset ${_} download size exceeds the ${e} byte limit`);p(C),g.error(C);return}d=R,s>0&&t?.set?.(Math.min(d/s,1)),g.enqueue(I)}catch(x){p(x),g.error(x)}},cancel(g){p(g)}}),E=A;if(y===31&&S===139){if(typeof DecompressionStream!="function"){let x=new Error(`Failed to decompress runtime asset ${_}: DecompressionStream('gzip') is unavailable`);throw p(x),x}let g=new DecompressionStream("gzip");E=A.pipeThrough({readable:g.readable,writable:g.writable})}try{let g=await es(E,_,e,a,r);return t?.set?.(1),g}catch(g){throw p(g),a?.aborted?x_(a):new Error(`Failed to decompress runtime asset ${_}: ${g instanceof Error?g.message:String(g)}`)}}async function _m(n,_,e,t){y_(t);let{unzipSync:a}=await Promise.resolve().then(()=>(Yr(),qr));y_(t);let r,s=a(n,{filter(o){if(o.name.endsWith("/")||r!==void 0)return!1;if(o.originalSize>e)throw new Error(`Runtime asset ${_} extracted size exceeds the ${e} byte limit`);return r=o.name,!0}});y_(t);for(let[o,l]of Object.entries(s))if(!o.endsWith("/"))return l;throw new Error("No entry found")}var rs=async(n,_,e=Te,t,a,r)=>{if(!Number.isSafeInteger(e)||e<0)throw new Error("Runtime asset byte limit must be a non-negative safe integer");y_(t);let{provider:s,cache:o}=Kr(a),l=o.buffers,m=la(n),d=`${m.href}\0${e}`,c,f=t?void 0:l.get(d);f||(f=(async()=>{let w={credentials:"omit",redirect:"error",referrerPolicy:"no-referrer"};t&&(w.signal=t);let p;try{let h=Promise.resolve(s(m,w));p=await re(h,t,(A,E)=>{O_(A,E)})}catch(h){throw t?.aborted?x_(t):h}if(t?.aborted){let h=x_(t);throw O_(p,h),h}if(p.url){let h;try{h=new URL(p.url)}catch{throw O_(p),new Error("Runtime asset returned an invalid final URL")}if(h.href!==m.href)throw O_(p),new Error("Runtime asset returned an unexpected final URL")}if(!p.ok)throw O_(p),new Error(`Failed to load runtime asset ${m}: ${p.status}`);let b=t&&r?.bytes===e&&e<=Kl?e:0;if(m.pathname.endsWith(".gz")){let h=await Zl(p,m,e,_,t,b),{buffer:A}=h;return t&&A instanceof ArrayBuffer&&h.byteLength===A.byteLength&&(c=new Uint8Array(A)),h}let T=m.pathname.endsWith(".zip"),{bytes:y,ownsExactBuffer:S}=await is(p,m,e,_,t,T?0:b);return T?await _m(y,m,e,t):(t&&S&&(c=y),y)})(),t||(f=f.catch(w=>{throw l.get(d)===f&&l.delete(d),w}),l.set(d,f)));let u=await f;return y_(t),_?.set?.(1),{data:u,ownedBytes:c}},fn=async(n,_,e=Te,t,a,r)=>{let{data:s,ownedBytes:o}=await rs(n,_,e,t,a,r);return y_(t),o??Uint8Array.from(s)};async function Dn(n,_,e,t=Te,a){y_(e);let{provider:r,cache:s}=Kr(a),o=s.modules,l=la(n),m=`${l.href}\0${t}`,d=e?void 0:o.get(m);if(d){let f=await d;return _?.set?.(1),f}let c=(async()=>{let{data:f}=await rs(l.href,_,t,e,r);y_(e);let u=f.buffer;if(!(u instanceof ArrayBuffer))throw new TypeError("Runtime asset compilation requires an ArrayBuffer");let w=new Uint8Array(u,f.byteOffset,f.byteLength),p=await re(WebAssembly.compile(w),e);return y_(e),Jr.set(p,Yl(w)),p})();return e||(c=c.catch(f=>{throw o.get(m)===c&&o.delete(m),f}),o.set(m,c)),c}function ss(n,_){return WebAssembly.instantiate(n,_)}var qe=class extends Error{code;constructor(_){super(`process exited with code ${_}.`),this.code=_}},Ye=class extends Error{constructor(_,e){super(`${_}.${e} not implemented.`)}},jn=class extends Error{constructor(_="abort"){super(_)}},ma=class extends Error{constructor(_){super(_)}};function da(n){if(!n)throw new ma("assertion failed.")}var nm=["&&","||","==","!=","<=",">=","+","-","*","/","%","<",">","!"],ca=n=>!!n&&typeof n=="object"&&!Array.isArray(n)&&n.__debugExpressionKind==="array",os=n=>!!n&&typeof n=="object"&&!Array.isArray(n)&&n.__debugExpressionKind==="object",ua=(n,_)=>{let e=n[_];if(e!=="'"&&e!=='"')throw new Error("expected quoted string");let t=_+1,a="";for(;t<n.length;){let r=n[t];if(!r)break;if(r==="\\"){let s=n[t+1];if(!s)throw new Error("unterminated string literal");s==="n"?a+=`
`:s==="r"?a+="\r":s==="t"?a+="	":a+=s,t+=2;continue}if(r===e)return{value:a,next:t+1};a+=r,t+=1}throw new Error("unterminated string literal")},em=n=>{let _=[];for(let e=0;e<n.length;){let t=n[e];if(!t)break;if(/\s/.test(t)){e+=1;continue}if(t==="("||t===")"){_.push({type:"paren",value:t}),e+=1;continue}if(t==="["||t==="]"){_.push({type:"bracket",value:t}),e+=1;continue}if(t==="."){_.push({type:"dot"}),e+=1;continue}let a=nm.find(o=>n.startsWith(o,e));if(a){_.push({type:"operator",value:a}),e+=a.length;continue}if(t==="'"||t==='"'){let o=ua(n,e);_.push({type:"string",value:o.value}),e=o.next;continue}let r=n.slice(e).match(/^\d+(?:\.\d+)?/);if(r?.[0]){_.push({type:"number",value:r[0]}),e+=r[0].length;continue}let s=n.slice(e).match(/^[A-Za-z_]\w*/);if(s?.[0]){s[0]==="true"||s[0]==="false"||s[0]==="True"||s[0]==="False"?_.push({type:"boolean",value:s[0]==="true"||s[0]==="True"}):s[0]==="null"||s[0]==="None"?_.push({type:"null"}):s[0]==="and"?_.push({type:"operator",value:"&&"}):s[0]==="or"?_.push({type:"operator",value:"||"}):s[0]==="not"?_.push({type:"operator",value:"!"}):_.push({type:"identifier",value:s[0]}),e+=s[0].length;continue}throw new Error(`unsupported token near "${n.slice(e)}"`)}return _},Xt=(n,_=0)=>{let e=_;for(;/\s/.test(n[e]||"");)e+=1;let t=n[e];if(t==="["){e+=1;let r=[];for(;;){for(;/\s/.test(n[e]||"");)e+=1;if(n[e]==="]")return{value:r,next:e+1};if(n.startsWith("...",e)){for(r.truncated=!0,e+=3;/\s/.test(n[e]||"");)e+=1;if(n[e]==="]")return{value:r,next:e+1};throw new Error("unsupported array preview")}let s=Xt(n,e);for(r.push(s.value),e=s.next;/\s/.test(n[e]||"");)e+=1;if(n[e]===","){e+=1;continue}if(n[e]==="]")return{value:r,next:e+1};throw new Error("unsupported array preview")}}if(t==="("){e+=1;let r=[];for(;;){for(;/\s/.test(n[e]||"");)e+=1;if(n[e]===")")return{value:r,next:e+1};if(n.startsWith("...",e)){for(r.truncated=!0,e+=3;/\s/.test(n[e]||"");)e+=1;if(n[e]===")")return{value:r,next:e+1};throw new Error("unsupported tuple preview")}let s=Xt(n,e);for(r.push(s.value),e=s.next;/\s/.test(n[e]||"");)e+=1;if(n[e]===","){e+=1;continue}if(n[e]===")")return{value:r,next:e+1};throw new Error("unsupported tuple preview")}}if(t==="{"){e+=1;let r={};for(;;){for(;/\s/.test(n[e]||"");)e+=1;if(n[e]==="}")return{value:r,next:e+1};if(n.startsWith("...",e))throw new Error("unavailable");let s="";if(n[e]==="'"||n[e]==='"'){let l=ua(n,e);s=l.value,e=l.next}else{let l=n.slice(e).match(/^[A-Za-z_]\w*/)?.[0];if(!l)throw new Error("unsupported object preview");s=l,e+=l.length}for(;/\s/.test(n[e]||"");)e+=1;if(n[e]!==":")throw new Error("unsupported object preview");e+=1;let o=Xt(n,e);for(r[s]=o.value,e=o.next;/\s/.test(n[e]||"");)e+=1;if(n[e]===","){e+=1;continue}if(n[e]==="}")return{value:r,next:e+1};throw new Error("unsupported object preview")}}if(t==="'"||t==='"')return ua(n,e);if(n.startsWith("true",e))return{value:!0,next:e+4};if(n.startsWith("false",e))return{value:!1,next:e+5};if(n.startsWith("True",e))return{value:!0,next:e+4};if(n.startsWith("False",e))return{value:!1,next:e+5};if(n.startsWith("null",e))return{value:null,next:e+4};if(n.startsWith("None",e))return{value:null,next:e+4};let a=n.slice(e).match(/^-?\d+(?:\.\d+)?/);if(a?.[0])return{value:Number(a[0]),next:e+a[0].length};throw new Error("unsupported preview")},ls=n=>{let _=n.trim();if(!_||_==="?")throw new Error("unavailable");if(_==="true"||_==="false"||_==="True"||_==="False")return _==="true"||_==="True";if(_==="null"||_==="None")return null;let e=Number(_);if(!Number.isNaN(e))return e;if(_.startsWith("[")||_.startsWith("(")||_.startsWith("{")||_.startsWith("'")||_.startsWith('"')){let t=Xt(_);if(_.slice(t.next).trim())throw new Error("unsupported preview");return t.value}throw new Error("unsupported preview")},tm=n=>`'${n.replaceAll("\\","\\\\").replaceAll("'","\\'").replaceAll(`
`,"\\n").replaceAll("\r","\\r").replaceAll("	","\\t")}'`,Qe=(n,_,e)=>{if(n===null)return"null";if(typeof n=="number"||typeof n=="boolean")return`${n}`;if(typeof n=="string")return _?tm(n):n;if(e>=4)return"...";if(Array.isArray(n)){let s=Math.min(n.length,8);return`[${n.slice(0,s).map(l=>Qe(l,!0,e+1)).join(", ")}${n.truncated||n.length>s?", ...":""}]`}if(ca(n)){let s=n.keys?.()||[],o=Math.min(s.length||n.length||0,8),l=[];for(let d=0;d<o;d+=1){let c=s[d]??d;l.push(Qe(n.get(c),!0,e+1))}let m=n.truncated||n.length!=null&&n.length>o;return`[${l.join(", ")}${m?", ...":""}]`}if(os(n)){let s=n.keys?.()||[],o=Math.min(s.length,8);return`{${s.slice(0,o).map(m=>`${m}: ${Qe(n.get(m),!0,e+1)}`).join(", ")}${s.length>o?", ...":""}}`}let t=Object.keys(n),a=Math.min(t.length,8);return`{${t.slice(0,a).map(s=>`${s}: ${Qe(n[s],!0,e+1)}`).join(", ")}${t.length>a?", ...":""}}`},im=n=>Qe(n,!1,0),ms=(n,_)=>{let e=n.trim();if(!e)throw new Error("empty expression");let t=em(e),a=new Map,r=h=>{if(a.has(h))return a.get(h);let A=_(h);return a.set(h,A),A},s=(h,A)=>{if(!Number.isInteger(A))throw new Error("unsupported index access");if(Array.isArray(h)){if(A<0||A>=h.length)throw new Error("unavailable");return h[A]}if(ca(h)){if(h.length!=null&&(A<0||A>=h.length))throw new Error("unavailable");return h.get(A)}throw new Error("unsupported index access")},o=(h,A)=>{if(Array.isArray(h)||ca(h)||!h)throw new Error("unsupported member access");if(os(h)){if(!h.has(A))throw new Error("unavailable");return h.get(A)}if(typeof h!="object"||!Object.hasOwn(h,A))throw new Error("unavailable");return h[A]},l=0,m=!0,d=h=>{let A=m;m=!1;try{return h()}finally{m=A}},c=()=>{let h=t[l];if(!h)throw new Error("unexpected end of expression");if(h.type==="number")return l+=1,Number(h.value);if(h.type==="boolean")return l+=1,h.value;if(h.type==="null")return l+=1,null;if(h.type==="string")return l+=1,h.value;if(h.type==="identifier"){l+=1;let A=m?r(h.value):null;for(;;){let E=t[l];if(E?.type==="bracket"&&E.value==="["){l+=1;let g=Number(y()),x=t[l];if(!x||x.type!=="bracket"||x.value!=="]")throw new Error("missing closing bracket");l+=1,A=m?s(A,g):null;continue}if(E?.type==="dot"){l+=1;let g=t[l];if(!g||g.type!=="identifier")throw new Error("missing property name");l+=1,A=m?o(A,g.value):null;continue}break}return A}if(h.type==="paren"&&h.value==="("){l+=1;let A=y(),E=t[l];if(!E||E.type!=="paren"||E.value!==")")throw new Error("missing closing parenthesis");return l+=1,A}throw new Error("expected value")},f=()=>{let h=t[l];return h?.type==="operator"&&h.value==="!"?(l+=1,!f()):h?.type==="operator"&&h.value==="-"?(l+=1,-Number(f())):h?.type==="operator"&&h.value==="+"?(l+=1,Number(f())):c()},u=()=>{let h=f();for(;;){let A=t[l];if(A?.type!=="operator"||!["*","/","%"].includes(A.value))return h;l+=1;let E=f();A.value==="*"&&(h=Number(h)*Number(E)),A.value==="/"&&(h=Number(h)/Number(E)),A.value==="%"&&(h=Number(h)%Number(E))}},w=()=>{let h=u();for(;;){let A=t[l];if(A?.type!=="operator"||!["+","-"].includes(A.value))return h;l+=1;let E=u();A.value==="+"&&(typeof h=="string"||typeof E=="string"?h=`${h??"null"}${E??"null"}`:h=Number(h)+Number(E)),A.value==="-"&&(h=Number(h)-Number(E))}},p=()=>{let h=w();for(;;){let A=t[l];if(A?.type!=="operator"||!["<","<=",">",">="].includes(A.value))return h;l+=1;let E=w(),g=typeof h=="string"&&typeof E=="string"?h:Number(h),x=typeof h=="string"&&typeof E=="string"?E:Number(E);A.value==="<"&&(h=g<x),A.value==="<="&&(h=g<=x),A.value===">"&&(h=g>x),A.value===">="&&(h=g>=x)}},b=()=>{let h=p();for(;;){let A=t[l];if(A?.type!=="operator"||!["==","!="].includes(A.value))return h;l+=1;let E=p();A.value==="=="&&(h=h===E),A.value==="!="&&(h=h!==E)}},T=()=>{let h=b();for(;;){let A=t[l];if(!A||A.type!=="operator"||A.value!=="&&")break;l+=1;let E=m&&h?b():d(b);m&&(h=!!h&&!!E)}return h},y=()=>{let h=T();for(;;){let A=t[l];if(!A||A.type!=="operator"||A.value!=="||")break;l+=1;let E=m&&!h?T():d(T);m&&(h=!!h||!!E)}return h},S=y();if(l!==t.length)throw new Error("unexpected trailing tokens");return im(S)};var ds=Int32Array.BYTES_PER_ELEMENT*2,am=-1,fa=new TextEncoder,rm=new TextDecoder,cs=n=>n instanceof Int32Array?n:new Int32Array(n),us=n=>new Uint8Array(n.buffer,n.byteOffset+ds,n.byteLength-ds),sm=(n,_)=>{let e=fa.encode(n);if(e.length<=_)return{bytes:e,rest:""};let t=0,a=n.length;for(;t<a;){let s=Math.ceil((t+a)/2);fa.encode(n.slice(0,s)).length<=_?t=s:a=s-1}let r=n.slice(0,t);return{bytes:fa.encode(r),rest:n.slice(t)}},ps=(n,_)=>{if(!n.length)return!1;let e=cs(_),t=us(e),a=n[0]||"",{bytes:r,rest:s}=sm(a,t.length);return t.fill(0),t.set(r),Atomics.store(e,1,r.length),Atomics.add(e,0,1),Atomics.notify(e,0),s?n[0]=s:n.shift(),!0},hs=n=>{let _=cs(n),e=Atomics.load(_,1);if(e===am)return null;let t=us(_);return rm.decode(t.slice(0,e))};var z=0,qn=44,om=20,jt=58,qt=2,bs=4,lm=16,vs=32,gs=64,ws=1<<21,mm=1<<22,pa=1,dm=4,Ts=8,xs=4,cm=0,um=1,fm=2,pm=789514,Ke=class{ready;mem=null;memfs;instance=null;exports;trace=()=>{};isTraceEnabled;debugSession;useJsReadOverlay=!1;useJsSourceReadOverlay=!1;argv;environ;handles=new Map;nextHandle=1024;syntheticFileHandles=new Set;nextSyntheticInode=1;syntheticInodes=new Map;readFileHandles=new Map;writeFileHandles=new Map;temporaryOutputs=new Set;constructor(_,e,t,...a){let r=a.at(-1),s=r&&typeof r=="object"?a.pop():{},o=a;this.argv=[t,...o],this.environ={USER:"wasm-clang"},this.memfs=e,this.useJsReadOverlay=t==="wasm-ld"||t==="ld.lld"||t==="lld",this.useJsSourceReadOverlay=t==="clang"||t==="clang++"||t==="cobc";let l=se(this,"__wasm_idle_debug_enter","__wasm_idle_debug_leave","__wasm_idle_debug_line","__wasm_idle_debug_value_num","__wasm_idle_debug_value_bool","__wasm_idle_debug_value_addr","__wasm_idle_debug_value_text"),m={...se(this,"proc_exit","environ_sizes_get","environ_get","args_sizes_get","args_get","random_get","clock_time_get","poll_oneoff","fd_filestat_set_times","path_filestat_set_times","sock_accept","sock_recv","sock_send","sock_shutdown","path_link","path_rename"),...this.memfs.exports,...se(this,"path_open","path_filestat_get","path_readlink","path_unlink_file","fd_fdstat_get","fd_fdstat_set_flags","fd_filestat_get","fd_filestat_set_size","fd_datasync","fd_read","fd_pread","fd_seek","fd_tell","fd_write","fd_close")},d=s.extraImports?.env||{};this.ready=ss(_,{...s.extraImports,wasi_unstable:m,wasi_snapshot_preview1:m,env:{...d,...l}}).then(c=>{this.instance=c,s.instanceRef&&(s.instanceRef.current=c),this.exports=this.instance.exports,this.mem=new Vn(this.exports.memory),this.memfs.hostMem=this.mem})}async run(){await this.ready,this.isTraceEnabled?.()!==!1&&this.trace(`start(argv=${JSON.stringify(this.argv)}, exports=${JSON.stringify(Object.keys(this.exports||{}))})`);try{this.exports._start()}catch(_){let e=!0;if(_ instanceof qe){if(this.isTraceEnabled?.()!==!1&&this.trace(`proc_exit(code=${_.code})`),_.code===pm)return this.isTraceEnabled?.()!==!1&&this.trace("allow_rAF_after_exit"),!0;if(this.memfs.flushOutput?.(),this.isTraceEnabled?.()!==!1&&this.trace(`disallow_rAF_after_exit(code=${_.code})`),_.code==0)return!1;e=!1}this.memfs.flushOutput?.(),_ instanceof Ye&&this.isTraceEnabled?.()!==!1&&this.trace(`not_implemented(${_.message})`);let t=`\x1B[91mError: ${_.message}`;throw e&&(t=t+`
${_.stack}`),t+=`\x1B[0m
`,this.memfs.stdout(t),_}finally{for(let _ of this.temporaryOutputs??[])this.memfs.removeFile(_);this.temporaryOutputs?.clear()}this.memfs.flushOutput?.(),this.isTraceEnabled?.()!==!1&&this.trace("start() returned without proc_exit")}proc_exit(_){throw this.isTraceEnabled?.()!==!1&&this.trace(`proc_exit_throw(code=${_})`),new qe(_)}toNumber(_){return typeof _=="bigint"?Number(_):_}writeU32(_,e){this.mem.view.setUint32(_,e>>>0,!0)}writeU64(_,e){let t=BigInt(e);this.mem.view.setUint32(_,Number(t&0xffffffffn),!0),this.mem.view.setUint32(_+4,Number(t>>32n&0xffffffffn),!0)}readMemfsFile(_){let e=[_,_.replace(/^\/+/,""),_.replace(/^\.\//,""),_.replace(/^\/+/,"").replace(/^\.\//,"")];for(let t of e)if(this.memfs.hasFile(t))try{return Uint8Array.from(this.memfs.getFileContents(t))}catch{}return null}shouldUseJsReadForPath(_){return this.useJsReadOverlay?!0:this.useJsSourceReadOverlay}syntheticInodeForPath(_){let t=_.replace(/^\/+/,"").replace(/^\.\//,"")||_,a=this.syntheticInodes.get(t);return a||(a=this.nextSyntheticInode++,this.syntheticInodes.set(t,a)),a}copyFileToIovs(_,e,t,a,r){this.mem.check();let s=0;for(let o=0;o<a;o+=1){let l=this.mem.read32(t);t+=4;let m=this.mem.read32(t);if(t+=4,m<=0)continue;let d=Math.max(0,_.length-e),c=Math.min(m,d);if(c>0&&(this.mem.write(l,_.subarray(e,e+c)),e+=c,s+=c),c<m)break}return this.writeU32(r,s),{copied:s,position:e}}writeRegularFileStat(_,e,t){this.mem.check(),this.writeU64(_,1),this.writeU64(_+8,this.syntheticInodeForPath(t)),this.mem.write8(_+16,xs),this.writeU64(_+24,1),this.writeU64(_+32,e),this.writeU64(_+40,0),this.writeU64(_+48,0),this.writeU64(_+56,0)}seekPosition(_,e,t,a){let r=this.toNumber(t);return a===cm?Math.max(0,r):a===um?Math.max(0,_+r):a===fm?Math.max(0,e+r):null}ensureWriteCapacity(_,e){if(_.contents.length>=e)return;let t=Math.max(1024,_.contents.length);for(;t<e;)t*=2;let a=new Uint8Array(t);a.set(_.contents.subarray(0,_.size)),_.contents=a}atomicOutputTarget(_){let e=_.match(/^(.+)-[0-9a-f]+(\.[^.]+)\.tmp$/);return e?`${e[1]}${e[2]}`:null}storeFileContents(_,e){if(this.useJsReadOverlay||this.useJsSourceReadOverlay){this.memfs.setFile(_,e);return}this.memfs.addFile(_,e)}path_open(_,e,t,a,r,s,o,l,m){this.mem.check();let d=this.mem.readStr(t,a),c=this.toNumber(s),f=(c&gs)!==0||(r&(pa|Ts))!==0;this.isTraceEnabled?.()!==!1&&this.trace(`path_open_request(path=${JSON.stringify(d)}, rights=${c}, oflags=${r}, write=${f})`);let u=!f&&this.shouldUseJsReadForPath(d)&&(c&qt)!==0?this.readMemfsFile(d):null;if(!f&&this.shouldUseJsReadForPath(d)&&(c&qt)!==0&&!u)return this.isTraceEnabled?.()!==!1&&this.trace(`path_open_read_missing(path=${JSON.stringify(d)})`),qn;let w=z,p;if((this.useJsReadOverlay||this.useJsSourceReadOverlay)&&(f||u)){if(f){let T=this.memfs.hasFile(d);if(!T&&(r&pa)===0)return qn;if(T&&(r&pa)!==0&&(r&dm)!==0)return om}p=this.nextHandle++,this.syntheticFileHandles.add(p),this.writeU32(m,p),this.isTraceEnabled?.()!==!1&&this.trace(`path_open_overlay(fd=${p}, path=${JSON.stringify(d)})`)}else{if(w=this.memfs.exports.path_open(_,e,t,a,r,s,o,l,m),w!==z)return w;p=this.mem.read32(m)}if(f){let y=((r&Ts)===0?this.readMemfsFile(d):null)||new Uint8Array(0);return this.writeFileHandles.set(p,{path:d,contents:y,position:0,size:y.length}),this.readFileHandles.delete(p),this.isTraceEnabled?.()!==!1&&this.trace(`path_open_write(fd=${p}, path=${JSON.stringify(d)}, size=${y.length})`),w}if(!this.shouldUseJsReadForPath(d)||(c&qt)===0)return w;let b=u||this.readMemfsFile(d);return b&&(this.readFileHandles.set(p,{path:d,contents:b,position:0}),this.isTraceEnabled?.()!==!1&&this.trace(`path_open_read(fd=${p}, path=${JSON.stringify(d)}, size=${b.length})`)),w}path_filestat_get(_,e,t,a,r){this.mem.check();let s=this.mem.readStr(t,a);if(!this.shouldUseJsReadForPath(s))return this.memfs.exports.path_filestat_get(_,e,t,a,r);let o=this.memfs.getFileSize(s);return o===void 0?this.memfs.isFileDeleted(s)?qn:this.memfs.exports.path_filestat_get(_,e,t,a,r):(this.writeRegularFileStat(r,o,s),this.isTraceEnabled?.()!==!1&&this.trace(`path_filestat_get(path=${JSON.stringify(s)}, size=${o})`),z)}fd_fdstat_get(_,e){let t=this.readFileHandles.get(_)||this.writeFileHandles.get(_);if(!t)return this.memfs.exports.fd_fdstat_get(_,e);let a=this.writeFileHandles.has(_)?gs|bs|vs|lm|ws|mm:qt|bs|vs|ws;return this.mem.check(),this.mem.write8(e,xs),this.mem.write8(e+1,0),this.mem.write8(e+2,0),this.mem.write8(e+3,0),this.writeU64(e+8,a),this.writeU64(e+16,0),this.isTraceEnabled?.()!==!1&&this.trace(`fd_fdstat_get(fd=${_}, path=${JSON.stringify(t.path)})`),z}fd_filestat_get(_,e){let t=this.writeFileHandles.get(_),a=this.readFileHandles.get(_),r=t||a;if(!r)return this.memfs.exports.fd_filestat_get(_,e);let s=t?t.size:a?.contents.length||0;return this.writeRegularFileStat(e,s,r.path),this.isTraceEnabled?.()!==!1&&this.trace(`fd_filestat_get(fd=${_}, path=${JSON.stringify(r.path)}, size=${s})`),z}fd_filestat_set_size(_,e){let t=this.writeFileHandles.get(_);if(!t)return this.memfs.exports.fd_filestat_set_size(_,e);let a=this.toNumber(e);return this.ensureWriteCapacity(t,a),a>t.size&&t.contents.fill(0,t.size,a),t.size=a,t.position>a&&(t.position=a),this.isTraceEnabled?.()!==!1&&this.trace(`fd_filestat_set_size(fd=${_}, size=${a})`),z}fd_read(_,e,t,a){let r=this.readFileHandles.get(_);if(!r)return this.memfs.exports.fd_read(_,e,t,a);let s=this.copyFileToIovs(r.contents,r.position,e,t,a);return r.position=s.position,this.isTraceEnabled?.()!==!1&&this.trace(`fd_read(fd=${_}, bytes=${s.copied})`),z}fd_pread(_,e,t,a,r){let s=this.readFileHandles.get(_);if(!s)return this.memfs.exports.fd_pread(_,e,t,a,r);let o=this.copyFileToIovs(s.contents,this.toNumber(a),e,t,r);return this.isTraceEnabled?.()!==!1&&this.trace(`fd_pread(fd=${_}, offset=${this.toNumber(a)}, bytes=${o.copied})`),z}fd_seek(_,e,t,a){let r=this.writeFileHandles.get(_);if(r){let l=this.seekPosition(r.position,r.size,e,t);return l==null?this.memfs.exports.fd_seek(_,e,t,a):(r.position=l,this.mem.check(),this.writeU64(a,r.position),this.isTraceEnabled?.()!==!1&&this.trace(`fd_seek_write(fd=${_}, offset=${this.toNumber(e)}, whence=${t})`),z)}let s=this.readFileHandles.get(_);if(!s)return this.memfs.exports.fd_seek(_,e,t,a);let o=this.seekPosition(s.position,s.contents.length,e,t);return o==null?this.memfs.exports.fd_seek(_,e,t,a):(s.position=o,this.mem.check(),this.writeU64(a,s.position),this.isTraceEnabled?.()!==!1&&this.trace(`fd_seek(fd=${_}, offset=${this.toNumber(e)}, whence=${t})`),z)}fd_tell(_,e){let t=this.writeFileHandles.get(_)?.position??this.readFileHandles.get(_)?.position;if(t==null){let a=this.memfs.exports.fd_tell;return typeof a=="function"?a(_,e):qn}return this.mem.check(),this.writeU64(e,t),this.isTraceEnabled?.()!==!1&&this.trace(`fd_tell(fd=${_}, offset=${t})`),z}fd_datasync(_){if(this.writeFileHandles.has(_)||this.readFileHandles.has(_))return z;let e=this.memfs.exports.fd_datasync;return typeof e=="function"?e(_):z}fd_fdstat_set_flags(_,e){if(this.writeFileHandles.has(_)||this.readFileHandles.has(_))return z;let t=this.memfs.exports.fd_fdstat_set_flags;return typeof t=="function"?t(_,e):z}path_readlink(_,e,t,a,r,s){return this.mem.check(),this.writeU32(s,0),this.isTraceEnabled?.()!==!1&&this.trace(`path_readlink(path=${JSON.stringify(this.mem.readStr(e,t))})`),qn}path_unlink_file(_,e,t){this.mem.check();let a=this.mem.readStr(e,t);return this.isTraceEnabled?.()!==!1&&this.trace(`path_unlink_file(path=${JSON.stringify(a)})`),this.memfs.removeFile(a)?z:qn}fd_write(_,e,t,a){let r=this.writeFileHandles.get(_);if(!r)return this.memfs.exports.fd_write(_,e,t,a);this.mem.check();let s=0;for(let o=0;o<t;o+=1){let l=this.mem.read32(e);e+=4;let m=this.mem.read32(e);e+=4,!(m<=0)&&(this.ensureWriteCapacity(r,r.position+m),r.contents.set(new Uint8Array(this.mem.buffer,l,m),r.position),r.position+=m,r.size=Math.max(r.size,r.position),s+=m)}return this.writeU32(a,s),this.isTraceEnabled?.()!==!1&&this.trace(`fd_write(fd=${_}, bytes=${s})`),z}fd_close(_){let e=this.syntheticFileHandles.delete(_);if(this.readFileHandles.has(_)){this.readFileHandles.delete(_);let r=e?z:this.memfs.exports.fd_close(_);return this.isTraceEnabled?.()!==!1&&this.trace(`fd_close_read(fd=${_}, close=${r})`),r}let t=this.writeFileHandles.get(_);if(t){this.writeFileHandles.delete(_);let r=e?z:this.memfs.exports.fd_close(_),s=t.contents.subarray(0,t.size);this.storeFileContents(t.path,s);let o=this.atomicOutputTarget(t.path);return o&&(this.storeFileContents(o,s),(this.useJsReadOverlay||this.useJsSourceReadOverlay)&&this.temporaryOutputs.add(t.path)),this.isTraceEnabled?.()!==!1&&this.trace(`fd_close_write(fd=${_}, path=${JSON.stringify(t.path)}, size=${t.size}, close=${r}, target=${JSON.stringify(o)})`),z}if(e)return z;let a=this.memfs.exports.fd_close(_);return a===z&&(_===1||_===2)&&this.memfs.flushOutput?.(_),a}debugEvaluate(_){let e=this.debugSession;if(!e)throw new Error("unavailable");let t=[...e.frames].reverse().find(o=>o.functionId===e.currentFunctionId),a=e.currentLine,r=[...e.variableMetadata[e.currentFunctionId]||[]].reverse().filter(o=>a>=o.fromLine&&a<=o.toLine),s=[...e.globalVariableMetadata||[]].reverse().filter(o=>a>=o.fromLine&&a<=o.toLine);return ms(_,o=>{let l=(f,u)=>{let w=f.dimensions?.length?f.dimensions:f.length?[f.length]:[],p=Number(u);if(!Number.isFinite(p)||p<=0||!w.length||!f.elementKind&&!f.structFields?.length)throw new Error("unavailable");this.mem?.check?.();let b=f.structFields?.length&&f.structSize?f.structSize:f.elementKind==="double"?8:f.elementKind==="bool"||f.elementKind==="char"?1:4,T=(h,A)=>{if(h==="bool")return!!this.mem.read8(A);if(h==="char"){let E=this.mem.read8(A);return E>=32&&E<=126?String.fromCharCode(E):E}return h==="float"?this.mem.readFloat32(A):h==="double"?this.mem.readFloat64(A):this.mem.readInt32(A)},y=h=>({__debugExpressionKind:"object",has:A=>!!f.structFields?.some(E=>E.name===A),get:A=>{let E=f.structFields?.find(g=>g.name===A);if(!E)throw new Error("unavailable");return T(E.kind,h+E.offset)},keys:()=>f.structFields?.map(A=>A.name)||[]}),S=(h,A)=>({__debugExpressionKind:"array",length:A[0],truncated:A[0]>8,get:E=>{if(!Number.isInteger(E)||E<0||E>=A[0])throw new Error("unavailable");if(A.length>1){let g=A.slice(1).reduce((x,I)=>x*I,1)*b;return S(h+E*g,A.slice(1))}if(f.structFields?.length&&f.structSize)return y(h+E*f.structSize);if(!f.elementKind)throw new Error("unavailable");return T(f.elementKind,h+E*b)},keys:()=>Array.from({length:Math.min(A[0],8)},(E,g)=>g)});return S(p,w)},m=(f,u)=>{if(u==null||u==="?")throw new Error("unavailable");return f.kind==="array"?l(f,u):ls(u)},d=r.find(f=>f.name===o);if(d)return m(d,t?.values.get(d.slot));let c=s.find(f=>f.name===o);if(c)return m(c,e.globalValues.get(c.slot));throw new Error("unavailable")})}pauseDebugSession(_,e,t,a){let r=_.buffer;if(!r)return z;_.currentFunctionId=e,_.currentLine=t;let s=[..._.frames].reverse().find(u=>u.functionId===e);s&&(s.line=t),_.pauseOnEntry=!1,_.stepArmed=!1,_.nextLineArmed=!1,_.nextLineDepth=0,_.stepOutArmed=!1,this.isTraceEnabled?.()!==!1&&this.trace(`pause(function=${e}, line=${t}, reason=${a})`);let o=_.variableMetadata[e]?.flatMap(u=>{if(t<u.fromLine||t>u.toLine)return[];if(u.kind==="array"){this.mem?.check?.();let p=Number(s?.values.get(u.slot)??Number.NaN),b=u.dimensions?.length?u.dimensions:u.length?[u.length]:[];if(!Number.isFinite(p)||p<=0||!b.length||!u.elementKind&&!u.structFields?.length)return[{name:u.name,value:"?"}];if(u.structFields?.length&&u.structSize){let h=Math.min(b[0],8),A=[];for(let E=0;E<h;E+=1){let g=[];for(let x of u.structFields){let I=p+E*u.structSize+x.offset;if(x.kind==="bool"){g.push(`${x.name}: ${this.mem.read8(I)?"true":"false"}`);continue}if(x.kind==="char"){let R=this.mem.read8(I);g.push(`${x.name}: ${R>=32&&R<=126?`'${String.fromCharCode(R)}'`:`${R}`}`);continue}if(x.kind==="float"){g.push(`${x.name}: ${this.mem.readFloat32(I)}`);continue}if(x.kind==="double"){g.push(`${x.name}: ${this.mem.readFloat64(I)}`);continue}g.push(`${x.name}: ${this.mem.readInt32(I)}`)}A.push(`{${g.join(", ")}}`)}return[{name:u.name,value:`[${A.join(", ")}${b[0]>h?", ...":""}]`}]}if(!u.elementKind)return[{name:u.name,value:"?"}];let T=u.elementKind==="double"?8:u.elementKind==="bool"||u.elementKind==="char"?1:4;if(b.length===2){let h=Math.min(b[0],4),A=Math.min(b[1],8),E=[];for(let g=0;g<h;g+=1){let x=[];for(let I=0;I<A;I+=1){let R=p+(g*b[1]+I)*T;if(u.elementKind==="bool"){x.push(this.mem.read8(R)?"true":"false");continue}if(u.elementKind==="char"){let C=this.mem.read8(R);x.push(C>=32&&C<=126?`'${String.fromCharCode(C)}'`:`${C}`);continue}if(u.elementKind==="float"){x.push(`${this.mem.readFloat32(R)}`);continue}if(u.elementKind==="double"){x.push(`${this.mem.readFloat64(R)}`);continue}x.push(`${this.mem.readInt32(R)}`)}E.push(`[${x.join(", ")}${b[1]>A?", ...":""}]`)}return[{name:u.name,value:`[${E.join(", ")}${b[0]>h?", ...":""}]`}]}let y=Math.min(b[0],8),S=[];for(let h=0;h<y;h+=1){let A=p+h*T;if(u.elementKind==="bool"){S.push(this.mem.read8(A)?"true":"false");continue}if(u.elementKind==="char"){let E=this.mem.read8(A);S.push(E>=32&&E<=126?`'${String.fromCharCode(E)}'`:`${E}`);continue}if(u.elementKind==="float"){S.push(`${this.mem.readFloat32(A)}`);continue}if(u.elementKind==="double"){S.push(`${this.mem.readFloat64(A)}`);continue}S.push(`${this.mem.readInt32(A)}`)}return[{name:u.name,value:`[${S.join(", ")}${b[0]>y?", ...":""}]`}]}let w=s?.values.get(u.slot)??"?";return[{name:u.name,value:w}]})||[],l=new Set(o.map(u=>u.name)),m=(_.globalVariableMetadata||[]).flatMap(u=>{if(l.has(u.name))return[];if(t<u.fromLine||t>u.toLine)return[];if(u.kind==="array"){this.mem?.check?.();let p=Number(_.globalValues?.get(u.slot)??Number.NaN),b=u.dimensions?.length?u.dimensions:u.length?[u.length]:[];if(!Number.isFinite(p)||p<=0||!b.length||!u.elementKind&&!u.structFields?.length)return[{name:u.name,value:"?"}];if(u.structFields?.length&&u.structSize){let h=Math.min(b[0],8),A=[];for(let E=0;E<h;E+=1){let g=[];for(let x of u.structFields){let I=p+E*u.structSize+x.offset;if(x.kind==="bool"){g.push(`${x.name}: ${this.mem.read8(I)?"true":"false"}`);continue}if(x.kind==="char"){let R=this.mem.read8(I);g.push(`${x.name}: ${R>=32&&R<=126?`'${String.fromCharCode(R)}'`:`${R}`}`);continue}if(x.kind==="float"){g.push(`${x.name}: ${this.mem.readFloat32(I)}`);continue}if(x.kind==="double"){g.push(`${x.name}: ${this.mem.readFloat64(I)}`);continue}g.push(`${x.name}: ${this.mem.readInt32(I)}`)}A.push(`{${g.join(", ")}}`)}return[{name:u.name,value:`[${A.join(", ")}${b[0]>h?", ...":""}]`}]}if(!u.elementKind)return[{name:u.name,value:"?"}];let T=u.elementKind==="double"?8:u.elementKind==="bool"||u.elementKind==="char"?1:4;if(b.length===2){let h=Math.min(b[0],4),A=Math.min(b[1],8),E=[];for(let g=0;g<h;g+=1){let x=[];for(let I=0;I<A;I+=1){let R=p+(g*b[1]+I)*T;if(u.elementKind==="bool"){x.push(this.mem.read8(R)?"true":"false");continue}if(u.elementKind==="char"){let C=this.mem.read8(R);x.push(C>=32&&C<=126?`'${String.fromCharCode(C)}'`:`${C}`);continue}if(u.elementKind==="float"){x.push(`${this.mem.readFloat32(R)}`);continue}if(u.elementKind==="double"){x.push(`${this.mem.readFloat64(R)}`);continue}x.push(`${this.mem.readInt32(R)}`)}E.push(`[${x.join(", ")}${b[1]>A?", ...":""}]`)}return[{name:u.name,value:`[${E.join(", ")}${b[0]>h?", ...":""}]`}]}let y=Math.min(b[0],8),S=[];for(let h=0;h<y;h+=1){let A=p+h*T;if(u.elementKind==="bool"){S.push(this.mem.read8(A)?"true":"false");continue}if(u.elementKind==="char"){let E=this.mem.read8(A);S.push(E>=32&&E<=126?`'${String.fromCharCode(E)}'`:`${E}`);continue}if(u.elementKind==="float"){S.push(`${this.mem.readFloat32(A)}`);continue}if(u.elementKind==="double"){S.push(`${this.mem.readFloat64(A)}`);continue}S.push(`${this.mem.readInt32(A)}`)}return[{name:u.name,value:`[${S.join(", ")}${b[0]>y?", ...":""}]`}]}let w=_.globalValues?.get(u.slot)??"?";return[{name:u.name,value:w}]})||[],d=new Map(o.map(u=>[u.name,u])),c=new Map(m.map(u=>[u.name,u]));for(let u of d.keys())c.delete(u);_.onPause?.({type:"pause",line:t,reason:a,locals:[...d.values(),...c.values()],callStack:[..._.frames].reverse().map(u=>({functionName:u.functionName,line:u.line}))});let f=Atomics.load(r,0);for(;;){if(_.interruptBuffer?.[0]===2)throw new jn;if(Atomics.wait(r,0,f,100),_.interruptBuffer?.[0]===2)throw new jn;let u=Atomics.exchange(r,1,0);if(u===1)return _.resumeSkipActive=!0,_.resumeSkipFunctionId=_.currentFunctionId,_.resumeSkipLine=_.currentLine,z;if(u===2)return _.stepArmed=!0,_.resumeSkipActive=!0,_.resumeSkipFunctionId=_.currentFunctionId,_.resumeSkipLine=_.currentLine,z;if(u===3)return _.nextLineArmed=!0,_.nextLineFunctionId=_.currentFunctionId,_.nextLineLine=_.currentLine,_.nextLineDepth=_.callDepth,_.resumeSkipActive=!0,_.resumeSkipFunctionId=_.currentFunctionId,_.resumeSkipLine=_.currentLine,z;if(u===4)return _.stepOutArmed=!0,_.stepOutDepth=Math.max(0,_.callDepth-1),_.resumeSkipActive=!0,_.resumeSkipFunctionId=_.currentFunctionId,_.resumeSkipLine=_.currentLine,z;if(u===5){let w=_.watchBuffer?hs(_.watchBuffer):"",p="?";try{p=w?this.debugEvaluate(w):"?"}catch(b){p=b instanceof Error&&b.message==="unavailable"?"?":"error"}_.watchResultBuffer&&ps([p],_.watchResultBuffer)}}}__wasm_idle_debug_enter(_,e){let t=this.debugSession;return t?.buffer?(t.callDepth+=1,t.currentFunctionId=_,t.currentLine=e,t.frames.push({functionId:_,functionName:t.functionMetadata[_]||`fn_${_}`,line:e,values:new Map}),this.isTraceEnabled?.()!==!1&&this.trace(`enter(function=${_}, line=${e}, depth=${t.callDepth})`),t.pauseOnEntry?this.pauseDebugSession(t,_,e,"entry"):t.stepArmed?this.pauseDebugSession(t,_,e,"step"):z):z}__wasm_idle_debug_leave(_){let e=this.debugSession;if(!e?.buffer)return z;this.isTraceEnabled?.()!==!1&&this.trace(`leave(function=${_}, depth=${e.callDepth})`),e.nextLineArmed&&_===e.nextLineFunctionId&&e.callDepth<=(e.nextLineDepth??e.callDepth)&&(e.nextLineArmed=!1,e.nextLineDepth=0,e.stepArmed=!0),e.callDepth=Math.max(0,e.callDepth-1),e.currentFunctionId===_&&(e.currentFunctionId=0);for(let t=e.frames.length-1;t>=0;t-=1)if(e.frames[t]?.functionId===_){e.frames.splice(t,1);break}return z}__wasm_idle_debug_value_num(_,e,t){let a=this.debugSession;if(!a?.buffer)return z;if(_===0)return a.globalValues.set(e,Number.isInteger(t)?String(t):`${t}`),z;for(let r=a.frames.length-1;r>=0;r-=1){let s=a.frames[r];if(s?.functionId===_){s.values.set(e,Number.isInteger(t)?String(t):`${t}`);break}}return z}__wasm_idle_debug_value_bool(_,e,t){let a=this.debugSession;if(!a?.buffer)return z;if(_===0)return a.globalValues.set(e,t?"true":"false"),z;for(let r=a.frames.length-1;r>=0;r-=1){let s=a.frames[r];if(s?.functionId===_){s.values.set(e,t?"true":"false");break}}return z}__wasm_idle_debug_value_addr(_,e,t){let a=this.debugSession;if(!a?.buffer)return z;if(_===0)return a.globalValues.set(e,String(t>>>0)),z;for(let r=a.frames.length-1;r>=0;r-=1){let s=a.frames[r];if(s?.functionId===_){s.values.set(e,String(t>>>0));break}}return z}__wasm_idle_debug_value_text(_,e,t,a){let r=this.debugSession;if(!r?.buffer)return z;this.mem?.check?.();let s=this.mem?.readStr?this.mem.readStr(t,a):"?";if(_===0)return r.globalValues.set(e,s),z;for(let o=r.frames.length-1;o>=0;o-=1){let l=r.frames[o];if(l?.functionId===_){l.values.set(e,s);break}}return z}__wasm_idle_debug_line(_,e){let t=this.debugSession;if(!t?.buffer)return z;let a=Atomics.load(t.buffer,2);if(a!==t.breakpointVersion){let s=Math.max(0,Atomics.load(t.buffer,3)),o=new Set;for(let l=0;l<s&&l+4<t.buffer.length;l+=1){let m=Atomics.load(t.buffer,l+4);m>0&&o.add(m)}t.breakpoints=o,t.breakpointVersion=a}if(t.resumeSkipActive){if(_===t.resumeSkipFunctionId&&e===t.resumeSkipLine)return z;t.resumeSkipActive=!1,t.resumeSkipFunctionId=0,t.resumeSkipLine=0}let r="";return t.pauseOnEntry?r="entry":t.breakpoints.has(e)?r="breakpoint":t.stepArmed?r="step":t.nextLineArmed&&t.callDepth<=(t.nextLineDepth??t.callDepth)&&_===t.nextLineFunctionId&&e!==t.nextLineLine?r="nextLine":t.stepOutArmed&&t.callDepth<=t.stepOutDepth&&(r="stepOut"),r?this.pauseDebugSession(t,_,e,r):z}environ_sizes_get(_,e){this.mem.check();let t=0,a=Object.getOwnPropertyNames(this.environ);for(let r of a){let s=this.environ[r];t+=r.length+s.length+2}return this.mem.write32(_,a.length),this.mem.write32(e,t),this.isTraceEnabled?.()!==!1&&this.trace(`environ_sizes_get(count=${a.length}, bytes=${t})`),z}environ_get(_,e){this.mem.check();let t=Object.getOwnPropertyNames(this.environ);this.isTraceEnabled?.()!==!1&&this.trace(`environ_get(entries=${JSON.stringify(t)})`);for(let a of t)this.mem.write32(_,e),_+=4,e+=this.mem.writeStr(e,`${a}=${this.environ[a]}`);return z}args_sizes_get(_,e){this.mem.check();let t=0;for(let a of this.argv)t+=a.length+1;return this.mem.write32(_,this.argv.length),this.mem.write32(e,t),this.isTraceEnabled?.()!==!1&&this.trace(`args_sizes_get(count=${this.argv.length}, bytes=${t})`),z}args_get(_,e){this.mem.check(),this.isTraceEnabled?.()!==!1&&this.trace(`args_get(argv=${JSON.stringify(this.argv)})`);for(let t of this.argv)this.mem.write32(_,e),_+=4,e+=this.mem.writeStr(e,t);return z}random_get(_,e){let t=new Uint8Array(this.mem.buffer,_,e);for(let a=0;a<e;++a)t[a]=Math.random()*256|0}clock_time_get(_,e,t){this.mem.check();let a=_===1&&typeof performance<"u"?performance.now():Date.now(),r=BigInt(Math.floor(a*1e6));return this.mem.view.setBigUint64(t,r,!0),this.isTraceEnabled?.()!==!1&&this.trace(`clock_time_get(clock=${_}, ns=${r})`),z}poll_oneoff(){throw new Ye("wasi_unstable","poll_oneoff")}fd_filestat_set_times(){return this.isTraceEnabled?.()!==!1&&this.trace("fd_filestat_set_times()"),z}path_filestat_set_times(){return this.isTraceEnabled?.()!==!1&&this.trace("path_filestat_set_times()"),z}sock_accept(){return this.isTraceEnabled?.()!==!1&&this.trace("sock_accept() unsupported"),jt}sock_recv(){return this.isTraceEnabled?.()!==!1&&this.trace("sock_recv() unsupported"),jt}sock_send(){return this.isTraceEnabled?.()!==!1&&this.trace("sock_send() unsupported"),jt}sock_shutdown(){return this.isTraceEnabled?.()!==!1&&this.trace("sock_shutdown() unsupported"),jt}path_link(_,e,t,a,r,s,o){this.mem.check();let l=this.mem.readStr(t,a).replace(/^\/+/,"").replace(/^\.\//,""),m=this.mem.readStr(s,o).replace(/^\/+/,"").replace(/^\.\//,"");return this.isTraceEnabled?.()!==!1&&this.trace(`path_link(source=${JSON.stringify(l)}, target=${JSON.stringify(m)})`),this.storeFileContents(m,new Uint8Array(this.memfs.getFileContents(l))),z}path_rename(_,e,t,a,r,s){this.mem.check();let o=this.mem.readStr(e,t).replace(/^\/+/,"").replace(/^\.\//,""),l=this.mem.readStr(r,s).replace(/^\/+/,"").replace(/^\.\//,"");return this.isTraceEnabled?.()!==!1&&this.trace(`path_rename(source=${JSON.stringify(o)}, target=${JSON.stringify(l)})`),this.memfs.renameFile(o,l)?z:qn}};var As="wasm32-wasi";var Yt=["-fobjc-runtime=gnustep-2.0","-fblocks"];var hm="-std=gnu++20",bm="-std=gnu11";function Es(n){return/\.(?:c|C|cc|cpp|cxx)$/.test(n)}function vm(n,_,e){return n===_&&(e==="OBJC"||!Es(n))?e:n.endsWith(".c")?"C":"CPP"}var gm=new Set(["-I","-isystem","-iquote","-idirafter","-include","-include-pch","-imacros","-isysroot","--sysroot","-resource-dir","-D","-U","-o","-L","-l","-B","-target","--target","-Xclang","-Xpreprocessor","-Xassembler","-Xlinker","-mllvm","-MF","-MT","-MQ","-u","-T","-z","-framework","-F","-iframework","-isystem-after","-include-pth","-gcc-toolchain","--gcc-toolchain","-arch"]);function wm(n){return gm.has(n)}function Tm(n){if(n==="c"||n==="c-header"||n==="cpp-output")return"C";if(n==="c++"||n==="c++-header"||n==="c++-cpp-output")return"CPP"}function Qt(n,_,e,t){let a=n.filter(m=>m.path===_||Es(m.path)),r,s=!1,o;for(let m=0;m<t.length;m++){let d=t[m];if(typeof d!="string"||d.startsWith("@"))s=!0,r=void 0;else if(wm(d))m++;else if(/^--?std=/.test(d))o=d.includes("++")?"CPP":"C";else if(d.startsWith("-x")){let c=d.slice(2)||t[++m];s=!0,r=c==="objective-c"?"OBJC":Tm(c)}}!s&&o===e&&(r=e);let l=a.map(m=>({...m,language:r??(a.length===1||s&&m.path===_?e:vm(m.path,_,e))}));return{units:l,cOnly:!s&&e==="C"&&l.every(m=>m.language==="C")}}function Ss(n){return(n||"").trim().toUpperCase().replaceAll(/\s+/g,"")}function xm(n){let _=/^(?:CPP|C\+\+|GNU\+\+|GNUC\+\+)?(98|03|11|14|17|20|23|26)$/.exec(Ss(n));return _?`-std=gnu++${_[1]}`:hm}function ys(n){switch(Ss(n)){case"89":case"90":case"C89":case"C90":case"GNU89":case"GNU90":case"GNUC89":case"GNUC90":return"-std=gnu89";case"99":case"C99":case"GNU99":case"GNUC99":return"-std=gnu99";case"11":case"C11":case"GNU11":case"GNUC11":return"-std=gnu11";case"17":case"18":case"C17":case"C18":case"GNU17":case"GNU18":case"GNUC17":case"GNUC18":return"-std=gnu17";case"23":case"2X":case"C23":case"C2X":case"GNU23":case"GNU2X":case"GNUC23":case"GNUC2X":return"-std=gnu23";case"2Y":case"C2Y":case"GNU2Y":case"GNUC2Y":return"-std=gnu2y";default:return bm}}function Is(n,_){return n==="C"?{languageArg:"c",standardArg:ys(_.cVersion)}:n==="OBJC"?{languageArg:"objective-c",standardArg:ys(_.cVersion)}:{languageArg:"c++",standardArg:xm(_.cppVersion)}}function Kt(n,_="",e){return[...["CPP","OBJCXX"].includes(n)?[`${_}/include/c++/v1`,`${_}/include/wasm32-wasi/c++/v1`]:[],...e?[`${e.replace(/\/+$/,"")}/include`]:[],`${_}/include/wasm32-wasi`,`${_}/include`]}var ym=String.raw`#ifndef WASM_CLANG_EXT_PB_DS_TREE_POLICY_HPP
#define WASM_CLANG_EXT_PB_DS_TREE_POLICY_HPP

#include <cstddef>

namespace __gnu_pbds {

struct null_type {};
struct rb_tree_tag {};
struct splay_tree_tag {};
struct ov_tree_tag {};

template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn, typename Allocator>
class null_node_update {
public:
	typedef Node_CItr node_const_iterator;
	typedef Node_Itr node_iterator;
	typedef Cmp_Fn cmp_fn;
	typedef Allocator allocator_type;
};

template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn, typename Allocator>
class tree_order_statistics_node_update {
public:
	typedef Node_CItr node_const_iterator;
	typedef Node_Itr node_iterator;
	typedef Cmp_Fn cmp_fn;
	typedef Allocator allocator_type;
};

} // namespace __gnu_pbds

#endif
`,Am=String.raw`#ifndef WASM_CLANG_EXT_PB_DS_ASSOC_CONTAINER_HPP
#define WASM_CLANG_EXT_PB_DS_ASSOC_CONTAINER_HPP

#include <algorithm>
#include <cstddef>
#include <functional>
#include <iterator>
#include <map>
#include <memory>
#include <set>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <ext/pb_ds/tree_policy.hpp>

namespace __gnu_pbds {

namespace detail {

template <typename Allocator, typename Value>
struct rebind_allocator {
	typedef typename std::allocator_traits<Allocator>::template rebind_alloc<Value> type;
};

template <typename Iterator>
Iterator advance_to_order(Iterator first, Iterator last, std::size_t order) {
	if (order >= static_cast<std::size_t>(std::distance(first, last))) return last;
	std::advance(
		first,
		static_cast<typename std::iterator_traits<Iterator>::difference_type>(order)
	);
	return first;
}

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn,
	typename Eq_Fn,
	typename Allocator
>
struct hash_table_selector {
	typedef std::pair<const Key, Mapped> value_type;
	typedef typename rebind_allocator<Allocator, value_type>::type allocator_type;
	typedef std::unordered_map<Key, Mapped, Hash_Fn, Eq_Fn, allocator_type> type;
};

template <typename Key, typename Hash_Fn, typename Eq_Fn, typename Allocator>
struct hash_table_selector<Key, null_type, Hash_Fn, Eq_Fn, Allocator> {
	typedef typename rebind_allocator<Allocator, Key>::type allocator_type;
	typedef std::unordered_set<Key, Hash_Fn, Eq_Fn, allocator_type> type;
};

} // namespace detail

template <
	typename Key,
	typename Mapped,
	typename Cmp_Fn = std::less<Key>,
	typename Tag = rb_tree_tag,
	template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn_, typename Allocator_>
	class Node_Update = null_node_update,
	typename Allocator = std::allocator<char>
>
class tree {
public:
	typedef Key key_type;
	typedef Mapped mapped_type;
	typedef std::pair<const Key, Mapped> value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;

private:
	typedef typename detail::rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::map<Key, Mapped, Cmp_Fn, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator iterator;
	typedef typename container_type::const_iterator const_iterator;
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;
	typedef typename container_type::reverse_iterator reverse_iterator;
	typedef typename container_type::const_reverse_iterator const_reverse_iterator;

	tree() = default;
	explicit tree(const Cmp_Fn& compare) : values_(compare) {}

	template <typename InputIt>
	tree(InputIt first, InputIt last) : values_(first, last) {}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	size_type max_size() const { return values_.max_size(); }

	iterator begin() { return values_.begin(); }
	const_iterator begin() const { return values_.begin(); }
	const_iterator cbegin() const { return values_.cbegin(); }
	iterator end() { return values_.end(); }
	const_iterator end() const { return values_.end(); }
	const_iterator cend() const { return values_.cend(); }
	reverse_iterator rbegin() { return values_.rbegin(); }
	const_reverse_iterator rbegin() const { return values_.rbegin(); }
	reverse_iterator rend() { return values_.rend(); }
	const_reverse_iterator rend() const { return values_.rend(); }

	std::pair<iterator, bool> insert(const value_type& value) { return values_.insert(value); }
	std::pair<iterator, bool> insert(value_type&& value) { return values_.insert(std::move(value)); }

	template <typename InputIt>
	void insert(InputIt first, InputIt last) {
		values_.insert(first, last);
	}

	mapped_type& operator[](const key_type& key) { return values_[key]; }
	mapped_type& at(const key_type& key) { return values_.at(key); }
	const mapped_type& at(const key_type& key) const { return values_.at(key); }

	iterator find(const key_type& key) { return values_.find(key); }
	const_iterator find(const key_type& key) const { return values_.find(key); }
	bool contains(const key_type& key) const { return values_.find(key) != values_.end(); }
	size_type count(const key_type& key) const { return values_.count(key); }

	iterator lower_bound(const key_type& key) { return values_.lower_bound(key); }
	const_iterator lower_bound(const key_type& key) const { return values_.lower_bound(key); }
	iterator upper_bound(const key_type& key) { return values_.upper_bound(key); }
	const_iterator upper_bound(const key_type& key) const { return values_.upper_bound(key); }

	size_type erase(const key_type& key) { return values_.erase(key); }
	iterator erase(const_iterator position) { return values_.erase(position); }
	iterator erase(const_iterator first, const_iterator last) { return values_.erase(first, last); }
	void clear() { values_.clear(); }
	void swap(tree& other) { values_.swap(other.values_); }

	iterator find_by_order(size_type order) {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	const_iterator find_by_order(size_type order) const {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	size_type order_of_key(const key_type& key) const {
		return static_cast<size_type>(std::distance(values_.begin(), values_.lower_bound(key)));
	}

	void join(tree& other) {
		values_.insert(other.values_.begin(), other.values_.end());
		other.values_.clear();
	}

	void split(const key_type& key, tree& other) {
		iterator first = values_.upper_bound(key);
		other.values_.insert(first, values_.end());
		values_.erase(first, values_.end());
	}

private:
	container_type values_;
};

template <
	typename Key,
	typename Cmp_Fn,
	typename Tag,
	template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn_, typename Allocator_>
	class Node_Update,
	typename Allocator
>
class tree<Key, null_type, Cmp_Fn, Tag, Node_Update, Allocator> {
public:
	typedef Key key_type;
	typedef null_type mapped_type;
	typedef Key value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;

private:
	typedef typename detail::rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::set<Key, Cmp_Fn, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator iterator;
	typedef typename container_type::const_iterator const_iterator;
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;
	typedef typename container_type::reverse_iterator reverse_iterator;
	typedef typename container_type::const_reverse_iterator const_reverse_iterator;

	tree() = default;
	explicit tree(const Cmp_Fn& compare) : values_(compare) {}

	template <typename InputIt>
	tree(InputIt first, InputIt last) : values_(first, last) {}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	size_type max_size() const { return values_.max_size(); }

	iterator begin() { return values_.begin(); }
	const_iterator begin() const { return values_.begin(); }
	const_iterator cbegin() const { return values_.cbegin(); }
	iterator end() { return values_.end(); }
	const_iterator end() const { return values_.end(); }
	const_iterator cend() const { return values_.cend(); }
	reverse_iterator rbegin() { return values_.rbegin(); }
	const_reverse_iterator rbegin() const { return values_.rbegin(); }
	reverse_iterator rend() { return values_.rend(); }
	const_reverse_iterator rend() const { return values_.rend(); }

	std::pair<iterator, bool> insert(const value_type& value) { return values_.insert(value); }
	std::pair<iterator, bool> insert(value_type&& value) { return values_.insert(std::move(value)); }

	template <typename InputIt>
	void insert(InputIt first, InputIt last) {
		values_.insert(first, last);
	}

	iterator find(const key_type& key) { return values_.find(key); }
	const_iterator find(const key_type& key) const { return values_.find(key); }
	bool contains(const key_type& key) const { return values_.find(key) != values_.end(); }
	size_type count(const key_type& key) const { return values_.count(key); }

	iterator lower_bound(const key_type& key) { return values_.lower_bound(key); }
	const_iterator lower_bound(const key_type& key) const { return values_.lower_bound(key); }
	iterator upper_bound(const key_type& key) { return values_.upper_bound(key); }
	const_iterator upper_bound(const key_type& key) const { return values_.upper_bound(key); }

	size_type erase(const key_type& key) { return values_.erase(key); }
	iterator erase(const_iterator position) { return values_.erase(position); }
	iterator erase(const_iterator first, const_iterator last) { return values_.erase(first, last); }
	void clear() { values_.clear(); }
	void swap(tree& other) { values_.swap(other.values_); }

	iterator find_by_order(size_type order) {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	const_iterator find_by_order(size_type order) const {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	size_type order_of_key(const key_type& key) const {
		return static_cast<size_type>(std::distance(values_.begin(), values_.lower_bound(key)));
	}

	void join(tree& other) {
		values_.insert(other.values_.begin(), other.values_.end());
		other.values_.clear();
	}

	void split(const key_type& key, tree& other) {
		iterator first = values_.upper_bound(key);
		other.values_.insert(first, values_.end());
		values_.erase(first, values_.end());
	}

private:
	container_type values_;
};

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn = std::hash<Key>,
	typename Eq_Fn = std::equal_to<Key>,
	typename Comb_Hash_Fn = void,
	typename Resize_Policy = void,
	bool Store_Hash = false,
	typename Allocator = std::allocator<char>
>
using gp_hash_table = typename detail::hash_table_selector<
	Key,
	Mapped,
	Hash_Fn,
	Eq_Fn,
	Allocator
>::type;

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn = std::hash<Key>,
	typename Eq_Fn = std::equal_to<Key>,
	typename Comb_Hash_Fn = void,
	typename Resize_Policy = void,
	bool Store_Hash = false,
	typename Allocator = std::allocator<char>
>
using cc_hash_table = typename detail::hash_table_selector<
	Key,
	Mapped,
	Hash_Fn,
	Eq_Fn,
	Allocator
>::type;

} // namespace __gnu_pbds

#endif
`,Em=String.raw`#ifndef WASM_CLANG_EXT_PB_DS_HASH_POLICY_HPP
#define WASM_CLANG_EXT_PB_DS_HASH_POLICY_HPP

#include <cstddef>

namespace __gnu_pbds {

template <typename Size_Type = std::size_t>
class direct_mask_range_hashing {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class direct_mod_range_hashing {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class linear_probe_fn {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class quadratic_probe_fn {
public:
	typedef Size_Type size_type;
};

class hash_exponential_size_policy {};
class hash_prime_size_policy {};

template <bool External_Load_Access = false, typename Size_Type = std::size_t>
class hash_load_check_resize_trigger {
public:
	typedef Size_Type size_type;
	explicit hash_load_check_resize_trigger(float = 0.125, float = 0.5) {}
};

template <bool External_Load_Access = false, typename Size_Type = std::size_t>
class cc_hash_max_collision_check_resize_trigger {
public:
	typedef Size_Type size_type;
	explicit cc_hash_max_collision_check_resize_trigger(float = 0.5) {}
};

template <
	typename Size_Policy = hash_exponential_size_policy,
	typename Trigger_Policy = hash_load_check_resize_trigger<>,
	bool External_Size_Access = false,
	typename Size_Type = std::size_t
>
class hash_standard_resize_policy {
public:
	typedef Size_Type size_type;
	hash_standard_resize_policy() = default;
	explicit hash_standard_resize_policy(const Size_Policy&) {}
	hash_standard_resize_policy(const Size_Policy&, const Trigger_Policy&) {}
};

} // namespace __gnu_pbds

#endif
`,Sm=String.raw`#ifndef WASM_CLANG_EXT_PB_DS_PRIORITY_QUEUE_HPP
#define WASM_CLANG_EXT_PB_DS_PRIORITY_QUEUE_HPP

#include <algorithm>
#include <cstddef>
#include <functional>
#include <memory>
#include <queue>
#include <utility>
#include <vector>

namespace __gnu_pbds {

struct pairing_heap_tag {};
struct binary_heap_tag {};
struct binomial_heap_tag {};
struct rc_binomial_heap_tag {};
struct thin_heap_tag {};

namespace detail {

template <typename Allocator, typename Value>
struct priority_queue_rebind_allocator {
	typedef typename std::allocator_traits<Allocator>::template rebind_alloc<Value> type;
};

} // namespace detail

template <
	typename Value_Type,
	typename Cmp_Fn = std::less<Value_Type>,
	typename Tag = pairing_heap_tag,
	typename Allocator = std::allocator<char>
>
class priority_queue {
public:
	typedef Value_Type value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;
	typedef value_type& reference;
	typedef const value_type& const_reference;

private:
	typedef typename detail::priority_queue_rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::vector<value_type, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;

	priority_queue() : values_(), compare_() {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	explicit priority_queue(const Cmp_Fn& compare) : values_(), compare_(compare) {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	template <typename InputIt>
	priority_queue(InputIt first, InputIt last) : values_(first, last), compare_() {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	const_reference top() const { return values_.front(); }
	void clear() { values_.clear(); }
	void swap(priority_queue& other) {
		values_.swap(other.values_);
		std::swap(compare_, other.compare_);
	}

	point_iterator push(const_reference value) {
		values_.push_back(value);
		std::push_heap(values_.begin(), values_.end(), compare_);
		return values_.empty() ? values_.end() : values_.begin();
	}

	void pop() {
		std::pop_heap(values_.begin(), values_.end(), compare_);
		values_.pop_back();
	}

	void modify(point_iterator position, const_reference value) {
		if (position == values_.end()) return;
		*position = value;
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	void erase(point_iterator position) {
		if (position == values_.end()) return;
		values_.erase(position);
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	void join(priority_queue& other) {
		values_.insert(values_.end(), other.values_.begin(), other.values_.end());
		other.values_.clear();
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

private:
	container_type values_;
	Cmp_Fn compare_;
};

} // namespace __gnu_pbds

#endif
`,Im=String.raw`#ifndef WASM_CLANG_EXT_ROPE
#define WASM_CLANG_EXT_ROPE

#include <algorithm>
#include <cstddef>
#include <iosfwd>
#include <iterator>
#include <memory>
#include <ostream>
#include <string>
#include <utility>

namespace __gnu_cxx {

template <typename CharT, typename Alloc = std::allocator<CharT>>
class rope {
public:
	typedef CharT value_type;
	typedef Alloc allocator_type;
	typedef std::basic_string<CharT, std::char_traits<CharT>, Alloc> string_type;
	typedef typename string_type::traits_type traits_type;
	typedef typename string_type::size_type size_type;
	typedef typename string_type::difference_type difference_type;
	typedef typename string_type::reference reference;
	typedef typename string_type::const_reference const_reference;
	typedef typename string_type::iterator iterator;
	typedef typename string_type::const_iterator const_iterator;

	static const size_type npos = string_type::npos;

	rope() = default;
	rope(const rope&) = default;
	rope(rope&&) = default;
	rope& operator=(const rope&) = default;
	rope& operator=(rope&&) = default;

	rope(const CharT* value) : data_(value ? value : empty_c_str()) {}
	rope(const CharT* value, size_type count) : data_(value, count) {}
	rope(size_type count, CharT value) : data_(count, value) {}
	rope(const string_type& value) : data_(value) {}
	rope(string_type&& value) : data_(std::move(value)) {}

	template <typename InputIt>
	rope(InputIt first, InputIt last) : data_(first, last) {}

	bool empty() const { return data_.empty(); }
	size_type size() const { return data_.size(); }
	size_type length() const { return data_.length(); }
	size_type max_size() const { return data_.max_size(); }
	void clear() { data_.clear(); }

	const CharT* c_str() const { return data_.c_str(); }
	const string_type& str() const { return data_; }

	iterator begin() { return data_.begin(); }
	const_iterator begin() const { return data_.begin(); }
	const_iterator cbegin() const { return data_.cbegin(); }
	iterator end() { return data_.end(); }
	const_iterator end() const { return data_.end(); }
	const_iterator cend() const { return data_.cend(); }

	reference operator[](size_type index) { return data_[index]; }
	const_reference operator[](size_type index) const { return data_[index]; }
	reference at(size_type index) { return data_.at(index); }
	const_reference at(size_type index) const { return data_.at(index); }
	reference mutable_reference_at(size_type index) { return data_.at(index); }

	void push_back(CharT value) { data_.push_back(value); }
	void pop_back() { data_.pop_back(); }

	rope& append(const rope& value) {
		data_.append(value.data_);
		return *this;
	}

	rope& append(const CharT* value) {
		data_.append(value ? value : empty_c_str());
		return *this;
	}

	rope& append(const CharT* value, size_type count) {
		data_.append(value, count);
		return *this;
	}

	rope& append(size_type count, CharT value) {
		data_.append(count, value);
		return *this;
	}

	rope& insert(size_type position, const rope& value) {
		data_.insert(position, value.data_);
		return *this;
	}

	rope& insert(size_type position, const CharT* value) {
		data_.insert(position, value ? value : empty_c_str());
		return *this;
	}

	rope& insert(size_type position, const CharT* value, size_type count) {
		data_.insert(position, value, count);
		return *this;
	}

	rope& insert(size_type position, size_type count, CharT value) {
		data_.insert(position, count, value);
		return *this;
	}

	rope& erase(size_type position = 0, size_type count = npos) {
		data_.erase(position, count);
		return *this;
	}

	rope& replace(size_type position, size_type count, const rope& value) {
		data_.replace(position, count, value.data_);
		return *this;
	}

	rope& replace(size_type position, size_type count, const CharT* value) {
		data_.replace(position, count, value ? value : empty_c_str());
		return *this;
	}

	rope substr(size_type position = 0, size_type count = npos) const {
		return rope(data_.substr(position, count));
	}

	size_type copy(size_type position, size_type count, CharT* target) const {
		if (position > data_.size()) return 0;
		const size_type copied = std::min(count, data_.size() - position);
		traits_type::copy(target, data_.data() + position, copied);
		return copied;
	}

	int compare(const rope& value) const { return data_.compare(value.data_); }

	rope& operator+=(const rope& value) { return append(value); }
	rope& operator+=(const CharT* value) { return append(value); }
	rope& operator+=(CharT value) {
		push_back(value);
		return *this;
	}

private:
	static const CharT* empty_c_str() {
		static const CharT empty[1] = {};
		return empty;
	}

	string_type data_;
};

template <typename CharT, typename Alloc>
rope<CharT, Alloc> operator+(rope<CharT, Alloc> left, const rope<CharT, Alloc>& right) {
	left += right;
	return left;
}

template <typename CharT, typename Alloc>
bool operator==(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return left.compare(right) == 0;
}

template <typename CharT, typename Alloc>
bool operator!=(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return !(left == right);
}

template <typename CharT, typename Alloc>
bool operator<(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return left.compare(right) < 0;
}

template <typename CharT, typename Alloc>
std::basic_ostream<CharT>& operator<<(
	std::basic_ostream<CharT>& output,
	const rope<CharT, Alloc>& value
) {
	return output << value.str();
}

typedef rope<char> crope;
typedef rope<wchar_t> wrope;

} // namespace __gnu_cxx

#endif
`,Nm=String.raw`#ifndef WASM_CLANG_SETJMP_H
#define WASM_CLANG_SETJMP_H

#ifdef __cplusplus
extern "C" {
#endif

typedef long jmp_buf[32];
int setjmp(jmp_buf);
__attribute__((noreturn)) void longjmp(jmp_buf, int);

#ifdef __cplusplus
}
#endif

#endif
`,Rm=String.raw`#ifndef WASM_CLANG_BITS_STDCPP_H
#define WASM_CLANG_BITS_STDCPP_H

#include <algorithm>
#include <array>
#include <bitset>
#include <cassert>
#include <cctype>
#include <cerrno>
#include <cfloat>
#include <climits>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <deque>
#include <functional>
#include <iomanip>
#include <iostream>
#include <iterator>
#include <limits>
#include <list>
#include <map>
#include <memory>
#include <numeric>
#include <queue>
#include <set>
#include <sstream>
#include <stack>
#include <string>
#include <string_view>
#include <tuple>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

#endif
`,Lm=String.raw`#ifndef WASM_CLANG_BITS_EXTCXX_H
#define WASM_CLANG_BITS_EXTCXX_H

#include <bits/stdc++.h>
#include <ext/hash_map>
#include <ext/hash_set>
#include <ext/rope>
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/hash_policy.hpp>
#include <ext/pb_ds/priority_queue.hpp>
#include <ext/pb_ds/tree_policy.hpp>

#endif
`,Cm=[{path:"include/setjmp.h",contents:Nm},{path:"include/bits/stdc++.h",contents:Rm},{path:"include/bits/extc++.h",contents:Lm},{path:"include/c++/v1/ext/rope",contents:Im},{path:"include/c++/v1/ext/pb_ds/tree_policy.hpp",contents:ym},{path:"include/c++/v1/ext/pb_ds/assoc_container.hpp",contents:Am},{path:"include/c++/v1/ext/pb_ds/hash_policy.hpp",contents:Em},{path:"include/c++/v1/ext/pb_ds/priority_queue.hpp",contents:Sm}];function Ns(n){n.addDirectory("include/c++/v1/ext/pb_ds"),n.addDirectory("include/bits");for(let _ of Cm)n.addFile(_.path,_.contents)}var Rs=Object.freeze({"builtins.h":`/*===---- builtins.h - Standard header for extra builtins -----------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

/// Some legacy compilers have builtin definitions in a file named builtins.h.
/// This header file has been added to allow compatibility with code that was
/// written for those compilers. Code may have an include line for this file
/// and to avoid an error an empty file with this name is provided.
#ifndef __BUILTINS_H
#define __BUILTINS_H

#if defined(__MVS__) && __has_include_next(<builtins.h>)
#include_next <builtins.h>
#endif /* __MVS__ */
#endif /* __BUILTINS_H */
`,"float.h":`/*===---- float.h - Characteristics of floating point types ----------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#if defined(__MVS__) && __has_include_next(<float.h>)
#include <__float_header_macro.h>
#include_next <float.h>
#else

#if !defined(__need_infinity_nan)
#define __need_float_float
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
#define __need_infinity_nan
#endif
#include <__float_header_macro.h>
#endif

#ifdef __need_float_float
/* If we're on MinGW, fall back to the system's float.h, which might have
 * additional definitions provided for Windows.
 * For more details see http://msdn.microsoft.com/en-us/library/y0ybw9fy.aspx
 *
 * Also fall back on AIX to allow additional definitions and
 * implementation-defined values.
 */
#if (defined(__MINGW32__) || defined(_MSC_VER) || defined(_AIX)) &&            \\
    __STDC_HOSTED__ && __has_include_next(<float.h>)

#  include_next <float.h>

#endif

#include <__float_float.h>
#undef __need_float_float
#endif

#ifdef __need_infinity_nan
#include <__float_infinity_nan.h>
#undef __need_infinity_nan
#endif

#endif /* __MVS__ */
`,"__float_float.h":`/*===---- __float_float.h --------------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_FLOAT_FLOAT_H
#define __CLANG_FLOAT_FLOAT_H

#if (defined(__MINGW32__) || defined(_MSC_VER) || defined(_AIX)) &&            \\
    __STDC_HOSTED__

/* Undefine anything that we'll be redefining below. */
#  undef FLT_EVAL_METHOD
#  undef FLT_ROUNDS
#  undef FLT_RADIX
#  undef FLT_MANT_DIG
#  undef DBL_MANT_DIG
#  undef LDBL_MANT_DIG
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#    undef DECIMAL_DIG
#  endif
#  undef FLT_DIG
#  undef DBL_DIG
#  undef LDBL_DIG
#  undef FLT_MIN_EXP
#  undef DBL_MIN_EXP
#  undef LDBL_MIN_EXP
#  undef FLT_MIN_10_EXP
#  undef DBL_MIN_10_EXP
#  undef LDBL_MIN_10_EXP
#  undef FLT_MAX_EXP
#  undef DBL_MAX_EXP
#  undef LDBL_MAX_EXP
#  undef FLT_MAX_10_EXP
#  undef DBL_MAX_10_EXP
#  undef LDBL_MAX_10_EXP
#  undef FLT_MAX
#  undef DBL_MAX
#  undef LDBL_MAX
#  undef FLT_EPSILON
#  undef DBL_EPSILON
#  undef LDBL_EPSILON
#  undef FLT_MIN
#  undef DBL_MIN
#  undef LDBL_MIN
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201703L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#    undef FLT_TRUE_MIN
#    undef DBL_TRUE_MIN
#    undef LDBL_TRUE_MIN
#    undef FLT_DECIMAL_DIG
#    undef DBL_DECIMAL_DIG
#    undef LDBL_DECIMAL_DIG
#    undef FLT_HAS_SUBNORM
#    undef DBL_HAS_SUBNORM
#    undef LDBL_HAS_SUBNORM
#  endif
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
#    undef FLT_NORM_MAX
#    undef DBL_NORM_MAX
#    undef LDBL_NORM_MAX
#endif
#endif

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
#  undef FLT_SNAN
#  undef DBL_SNAN
#  undef LDBL_SNAN
#endif

/* Characteristics of floating point types, C99 5.2.4.2.2 */

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L)
#define FLT_EVAL_METHOD __FLT_EVAL_METHOD__
#endif
#define FLT_ROUNDS (__builtin_flt_rounds())
#define FLT_RADIX __FLT_RADIX__

#define FLT_MANT_DIG __FLT_MANT_DIG__
#define DBL_MANT_DIG __DBL_MANT_DIG__
#define LDBL_MANT_DIG __LDBL_MANT_DIG__

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#  define DECIMAL_DIG __DECIMAL_DIG__
#endif

#define FLT_DIG __FLT_DIG__
#define DBL_DIG __DBL_DIG__
#define LDBL_DIG __LDBL_DIG__

#define FLT_MIN_EXP __FLT_MIN_EXP__
#define DBL_MIN_EXP __DBL_MIN_EXP__
#define LDBL_MIN_EXP __LDBL_MIN_EXP__

#define FLT_MIN_10_EXP __FLT_MIN_10_EXP__
#define DBL_MIN_10_EXP __DBL_MIN_10_EXP__
#define LDBL_MIN_10_EXP __LDBL_MIN_10_EXP__

#define FLT_MAX_EXP __FLT_MAX_EXP__
#define DBL_MAX_EXP __DBL_MAX_EXP__
#define LDBL_MAX_EXP __LDBL_MAX_EXP__

#define FLT_MAX_10_EXP __FLT_MAX_10_EXP__
#define DBL_MAX_10_EXP __DBL_MAX_10_EXP__
#define LDBL_MAX_10_EXP __LDBL_MAX_10_EXP__

#define FLT_MAX __FLT_MAX__
#define DBL_MAX __DBL_MAX__
#define LDBL_MAX __LDBL_MAX__

#define FLT_EPSILON __FLT_EPSILON__
#define DBL_EPSILON __DBL_EPSILON__
#define LDBL_EPSILON __LDBL_EPSILON__

#define FLT_MIN __FLT_MIN__
#define DBL_MIN __DBL_MIN__
#define LDBL_MIN __LDBL_MIN__

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201703L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#  define FLT_TRUE_MIN __FLT_DENORM_MIN__
#  define DBL_TRUE_MIN __DBL_DENORM_MIN__
#  define LDBL_TRUE_MIN __LDBL_DENORM_MIN__
#  define FLT_DECIMAL_DIG __FLT_DECIMAL_DIG__
#  define DBL_DECIMAL_DIG __DBL_DECIMAL_DIG__
#  define LDBL_DECIMAL_DIG __LDBL_DECIMAL_DIG__
#  define FLT_HAS_SUBNORM __FLT_HAS_DENORM__
#  define DBL_HAS_SUBNORM __DBL_HAS_DENORM__
#  define LDBL_HAS_SUBNORM __LDBL_HAS_DENORM__
#endif

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
   /* C23 5.2.5.3.2p28 */
#  define FLT_SNAN (__builtin_nansf(""))
#  define DBL_SNAN (__builtin_nans(""))
#  define LDBL_SNAN (__builtin_nansl(""))

   /* C23 5.2.5.3.3p32 */
#  define FLT_NORM_MAX __FLT_NORM_MAX__
#  define DBL_NORM_MAX __DBL_NORM_MAX__
#  define LDBL_NORM_MAX __LDBL_NORM_MAX__
#endif

#ifdef __STDC_WANT_IEC_60559_TYPES_EXT__
#  define FLT16_MANT_DIG    __FLT16_MANT_DIG__
#  define FLT16_DECIMAL_DIG __FLT16_DECIMAL_DIG__
#  define FLT16_DIG         __FLT16_DIG__
#  define FLT16_MIN_EXP     __FLT16_MIN_EXP__
#  define FLT16_MIN_10_EXP  __FLT16_MIN_10_EXP__
#  define FLT16_MAX_EXP     __FLT16_MAX_EXP__
#  define FLT16_MAX_10_EXP  __FLT16_MAX_10_EXP__
#  define FLT16_MAX         __FLT16_MAX__
#  define FLT16_EPSILON     __FLT16_EPSILON__
#  define FLT16_MIN         __FLT16_MIN__
#  define FLT16_TRUE_MIN    __FLT16_TRUE_MIN__
#endif /* __STDC_WANT_IEC_60559_TYPES_EXT__ */

#endif /* __CLANG_FLOAT_FLOAT_H */
`,"__float_header_macro.h":`/*===---- __float_header_macro.h -------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_FLOAT_H
#define __CLANG_FLOAT_H
#endif /* __CLANG_FLOAT_H */
`,"__float_infinity_nan.h":`/*===---- __float_infinity_nan.h -------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_FLOAT_INFINITY_NAN_H
#define __CLANG_FLOAT_INFINITY_NAN_H

/* C23 5.2.5.3.3p29-30 */
#undef INFINITY
#undef NAN

#define INFINITY (__builtin_inff())
#define NAN (__builtin_nanf(""))

#endif /* __CLANG_FLOAT_INFINITY_NAN_H */
`,"inttypes.h":`/*===---- inttypes.h - Standard header for integer printf macros ----------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_INTTYPES_H
// AIX system headers need inttypes.h to be re-enterable while _STD_TYPES_T
// is defined until an inclusion of it without _STD_TYPES_T occurs, in which
// case the header guard macro is defined.
#if !defined(_AIX) || !defined(_STD_TYPES_T)
#define __CLANG_INTTYPES_H
#endif
#if defined(__MVS__) && __has_include_next(<inttypes.h>)
#include_next <inttypes.h>
#else

#if defined(_MSC_VER) && _MSC_VER < 1800
#error MSVC does not have inttypes.h prior to Visual Studio 2013
#endif

#include_next <inttypes.h>

#if defined(_MSC_VER) && _MSC_VER < 1900
/* MSVC headers define int32_t as int, but PRIx32 as "lx" instead of "x".
 * This triggers format warnings, so fix it up here. */
#undef PRId32
#undef PRIdLEAST32
#undef PRIdFAST32
#undef PRIi32
#undef PRIiLEAST32
#undef PRIiFAST32
#undef PRIo32
#undef PRIoLEAST32
#undef PRIoFAST32
#undef PRIu32
#undef PRIuLEAST32
#undef PRIuFAST32
#undef PRIx32
#undef PRIxLEAST32
#undef PRIxFAST32
#undef PRIX32
#undef PRIXLEAST32
#undef PRIXFAST32

#undef SCNd32
#undef SCNdLEAST32
#undef SCNdFAST32
#undef SCNi32
#undef SCNiLEAST32
#undef SCNiFAST32
#undef SCNo32
#undef SCNoLEAST32
#undef SCNoFAST32
#undef SCNu32
#undef SCNuLEAST32
#undef SCNuFAST32
#undef SCNx32
#undef SCNxLEAST32
#undef SCNxFAST32

#define PRId32 "d"
#define PRIdLEAST32 "d"
#define PRIdFAST32 "d"
#define PRIi32 "i"
#define PRIiLEAST32 "i"
#define PRIiFAST32 "i"
#define PRIo32 "o"
#define PRIoLEAST32 "o"
#define PRIoFAST32 "o"
#define PRIu32 "u"
#define PRIuLEAST32 "u"
#define PRIuFAST32 "u"
#define PRIx32 "x"
#define PRIxLEAST32 "x"
#define PRIxFAST32 "x"
#define PRIX32 "X"
#define PRIXLEAST32 "X"
#define PRIXFAST32 "X"

#define SCNd32 "d"
#define SCNdLEAST32 "d"
#define SCNdFAST32 "d"
#define SCNi32 "i"
#define SCNiLEAST32 "i"
#define SCNiFAST32 "i"
#define SCNo32 "o"
#define SCNoLEAST32 "o"
#define SCNoFAST32 "o"
#define SCNu32 "u"
#define SCNuLEAST32 "u"
#define SCNuFAST32 "u"
#define SCNx32 "x"
#define SCNxLEAST32 "x"
#define SCNxFAST32 "x"
#endif

#endif /* __MVS__ */
#endif /* __CLANG_INTTYPES_H */
`,"iso646.h":`/*===---- iso646.h - Standard header for alternate spellings of operators---===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __ISO646_H
#define __ISO646_H
#if defined(__MVS__) && __has_include_next(<iso646.h>)
#include_next <iso646.h>
#else

#ifndef __cplusplus
#define and    &&
#define and_eq &=
#define bitand &
#define bitor  |
#define compl  ~
#define not    !
#define not_eq !=
#define or     ||
#define or_eq  |=
#define xor    ^
#define xor_eq ^=
#endif

#endif /* __MVS__ */
#endif /* __ISO646_H */
`,"limits.h":`/*===---- limits.h - Standard header for integer sizes --------------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_LIMITS_H
#define __CLANG_LIMITS_H

#if defined(__MVS__) && __has_include_next(<limits.h>)
#include_next <limits.h>
#else

/* The system's limits.h may, in turn, try to #include_next GCC's limits.h.
   Avert this #include_next madness. */
#if defined __GNUC__ && !defined _GCC_LIMITS_H_
#define _GCC_LIMITS_H_
#endif

/* System headers include a number of constants from POSIX in <limits.h>.
   Include it if we're hosted. */
#if __STDC_HOSTED__ && __has_include_next(<limits.h>)
#include_next <limits.h>
#endif

/* Many system headers try to "help us out" by defining these.  No really, we
   know how big each datatype is. */
#undef  SCHAR_MIN
#undef  SCHAR_MAX
#undef  UCHAR_MAX
#undef  SHRT_MIN
#undef  SHRT_MAX
#undef  USHRT_MAX
#undef  INT_MIN
#undef  INT_MAX
#undef  UINT_MAX
#undef  LONG_MIN
#undef  LONG_MAX
#undef  ULONG_MAX

#undef  CHAR_BIT
#undef  CHAR_MIN
#undef  CHAR_MAX

/* C90/99 5.2.4.2.1 */
#define SCHAR_MAX __SCHAR_MAX__
#define SHRT_MAX  __SHRT_MAX__
#define INT_MAX   __INT_MAX__
#define LONG_MAX  __LONG_MAX__

#define SCHAR_MIN (-__SCHAR_MAX__-1)
#define SHRT_MIN  (-__SHRT_MAX__ -1)
#define INT_MIN   (-__INT_MAX__  -1)
#define LONG_MIN  (-__LONG_MAX__ -1L)

#define UCHAR_MAX (__SCHAR_MAX__*2  +1)
#if __SHRT_WIDTH__ < __INT_WIDTH__
#define USHRT_MAX (__SHRT_MAX__ * 2 + 1)
#else
#define USHRT_MAX (__SHRT_MAX__ * 2U + 1U)
#endif
#define UINT_MAX  (__INT_MAX__  *2U +1U)
#define ULONG_MAX (__LONG_MAX__ *2UL+1UL)

#ifndef MB_LEN_MAX
#define MB_LEN_MAX 1
#endif

#define CHAR_BIT  __CHAR_BIT__

/* C23 5.2.4.2.1 */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define BOOL_WIDTH   __BOOL_WIDTH__
#define CHAR_WIDTH   CHAR_BIT
#define SCHAR_WIDTH  CHAR_BIT
#define UCHAR_WIDTH  CHAR_BIT
#define USHRT_WIDTH  __SHRT_WIDTH__
#define SHRT_WIDTH   __SHRT_WIDTH__
#define UINT_WIDTH   __INT_WIDTH__
#define INT_WIDTH    __INT_WIDTH__
#define ULONG_WIDTH  __LONG_WIDTH__
#define LONG_WIDTH   __LONG_WIDTH__
#define ULLONG_WIDTH __LLONG_WIDTH__
#define LLONG_WIDTH  __LLONG_WIDTH__

#define BITINT_MAXWIDTH __BITINT_MAXWIDTH__
#endif

#ifdef __CHAR_UNSIGNED__  /* -funsigned-char */
#define CHAR_MIN 0
#define CHAR_MAX UCHAR_MAX
#else
#define CHAR_MIN SCHAR_MIN
#define CHAR_MAX __SCHAR_MAX__
#endif

/* C99 5.2.4.2.1: Added long long.
   C++11 18.3.3.2: same contents as the Standard C Library header <limits.h>.
 */
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L)

#undef  LLONG_MIN
#undef  LLONG_MAX
#undef  ULLONG_MAX

#define LLONG_MAX  __LONG_LONG_MAX__
#define LLONG_MIN  (-__LONG_LONG_MAX__-1LL)
#define ULLONG_MAX (__LONG_LONG_MAX__*2ULL+1ULL)
#endif

/* LONG_LONG_MIN/LONG_LONG_MAX/ULONG_LONG_MAX are a GNU extension. Android's
   bionic also defines them. It's too bad that we don't have something like
   #pragma poison that could be used to deprecate a macro - the code should just
   use LLONG_MAX and friends.
 */
#if (defined(__GNU_LIBRARY__) ? defined(__USE_GNU)                             \\
                              : !defined(__STRICT_ANSI__)) ||                  \\
    defined(__BIONIC__)

#undef   LONG_LONG_MIN
#undef   LONG_LONG_MAX
#undef   ULONG_LONG_MAX

#define LONG_LONG_MAX  __LONG_LONG_MAX__
#define LONG_LONG_MIN  (-__LONG_LONG_MAX__-1LL)
#define ULONG_LONG_MAX (__LONG_LONG_MAX__*2ULL+1ULL)
#endif

#endif /* __MVS__ */
#endif /* __CLANG_LIMITS_H */
`,"stdalign.h":`/*===---- stdalign.h - Standard header for alignment ------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDALIGN_H
#define __STDALIGN_H

#if defined(__cplusplus) ||                                                    \\
    (defined(__STDC_VERSION__) && __STDC_VERSION__ < 202311L)
#ifndef __cplusplus
#define alignas _Alignas
#define alignof _Alignof
#endif

#define __alignas_is_defined 1
#define __alignof_is_defined 1
#endif /* __STDC_VERSION__ */

#endif /* __STDALIGN_H */
`,"stdarg.h":`/*===---- stdarg.h - Variable argument handling ----------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * This header is designed to be included multiple times. If any of the __need_
 * macros are defined, then only that subset of interfaces are provided. This
 * can be useful for POSIX headers that need to not expose all of stdarg.h, but
 * need to use some of its interfaces. Otherwise this header provides all of
 * the expected interfaces.
 *
 * When clang modules are enabled, this header is a textual header to support
 * the multiple include behavior. As such, it doesn't directly declare anything
 * so that it doesn't add duplicate declarations to all of its includers'
 * modules.
 */
#if defined(__MVS__) && __has_include_next(<stdarg.h>)
#undef __need___va_list
#undef __need_va_list
#undef __need_va_arg
#undef __need___va_copy
#undef __need_va_copy
#include <__stdarg_header_macro.h>
#include_next <stdarg.h>

#else
#if !defined(__need___va_list) && !defined(__need_va_list) &&                  \\
    !defined(__need_va_arg) && !defined(__need___va_copy) &&                   \\
    !defined(__need_va_copy)
#define __need___va_list
#define __need_va_list
#define __need_va_arg
#define __need___va_copy
/* GCC always defines __va_copy, but does not define va_copy unless in c99 mode
 * or -ansi is not specified, since it was not part of C90.
 */
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\
    !defined(__STRICT_ANSI__)
#define __need_va_copy
#endif
#include <__stdarg_header_macro.h>
#endif

#ifdef __need___va_list
#include <__stdarg___gnuc_va_list.h>
#undef __need___va_list
#endif /* defined(__need___va_list) */

#ifdef __need_va_list
#include <__stdarg_va_list.h>
#undef __need_va_list
#endif /* defined(__need_va_list) */

#ifdef __need_va_arg
#include <__stdarg_va_arg.h>
#undef __need_va_arg
#endif /* defined(__need_va_arg) */

#ifdef __need___va_copy
#include <__stdarg___va_copy.h>
#undef __need___va_copy
#endif /* defined(__need___va_copy) */

#ifdef __need_va_copy
#include <__stdarg_va_copy.h>
#undef __need_va_copy
#endif /* defined(__need_va_copy) */

#endif /* __MVS__ */
`,"__stdarg___gnuc_va_list.h":`/*===---- __stdarg___gnuc_va_list.h - Definition of __gnuc_va_list ---------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __GNUC_VA_LIST
#define __GNUC_VA_LIST
typedef __builtin_va_list __gnuc_va_list;
#endif
`,"__stdarg___va_copy.h":`/*===---- __stdarg___va_copy.h - Definition of __va_copy -------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __va_copy
#define __va_copy(d, s) __builtin_va_copy(d, s)
#endif
`,"__stdarg_header_macro.h":`/*===---- __stdarg_header_macro.h ------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDARG_H
#define __STDARG_H
#endif
`,"__stdarg_va_arg.h":`/*===---- __stdarg_va_arg.h - Definitions of va_start, va_arg, va_end-------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef va_arg

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
/* C23 uses a special builtin. */
#define va_start(...) __builtin_c23_va_start(__VA_ARGS__)
#else
/* Versions before C23 do require the second parameter. */
#define va_start(ap, param) __builtin_va_start(ap, param)
#endif
#define va_end(ap) __builtin_va_end(ap)
#define va_arg(ap, type) __builtin_va_arg(ap, type)

#endif
`,"__stdarg_va_copy.h":`/*===---- __stdarg_va_copy.h - Definition of va_copy------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef va_copy
#define va_copy(dest, src) __builtin_va_copy(dest, src)
#endif
`,"__stdarg_va_list.h":`/*===---- __stdarg_va_list.h - Definition of va_list -----------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef _VA_LIST
#define _VA_LIST
typedef __builtin_va_list va_list;
#endif
`,"stdatomic.h":`/*===---- stdatomic.h - Standard header for atomic types and operations -----===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_STDATOMIC_H
#define __CLANG_STDATOMIC_H

/* If we're hosted, fall back to the system's stdatomic.h. FreeBSD, for
 * example, already has a Clang-compatible stdatomic.h header.
 *
 * Exclude the MSVC path as well as the MSVC header as of the 14.31.30818
 * explicitly disallows \`stdatomic.h\` in the C mode via an \`#error\`.  Fallback
 * to the clang resource header until that is fully supported.  The
 * \`stdatomic.h\` header requires C++23 or newer.
 */
#if __STDC_HOSTED__ &&                                                         \\
    __has_include_next(<stdatomic.h>) &&                                       \\
    (!defined(_MSC_VER) || (defined(__cplusplus) && __cplusplus >= 202002L))
# include_next <stdatomic.h>
#else

#include <stddef.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/* 7.17.1 Introduction */

#define ATOMIC_BOOL_LOCK_FREE       __CLANG_ATOMIC_BOOL_LOCK_FREE
#define ATOMIC_CHAR_LOCK_FREE       __CLANG_ATOMIC_CHAR_LOCK_FREE
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define ATOMIC_CHAR8_T_LOCK_FREE    __CLANG_ATOMIC_CHAR8_T_LOCK_FREE
#endif
#define ATOMIC_CHAR16_T_LOCK_FREE   __CLANG_ATOMIC_CHAR16_T_LOCK_FREE
#define ATOMIC_CHAR32_T_LOCK_FREE   __CLANG_ATOMIC_CHAR32_T_LOCK_FREE
#define ATOMIC_WCHAR_T_LOCK_FREE    __CLANG_ATOMIC_WCHAR_T_LOCK_FREE
#define ATOMIC_SHORT_LOCK_FREE      __CLANG_ATOMIC_SHORT_LOCK_FREE
#define ATOMIC_INT_LOCK_FREE        __CLANG_ATOMIC_INT_LOCK_FREE
#define ATOMIC_LONG_LOCK_FREE       __CLANG_ATOMIC_LONG_LOCK_FREE
#define ATOMIC_LLONG_LOCK_FREE      __CLANG_ATOMIC_LLONG_LOCK_FREE
#define ATOMIC_POINTER_LOCK_FREE    __CLANG_ATOMIC_POINTER_LOCK_FREE

/* 7.17.2 Initialization */
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ < 202311L) ||               \\
    defined(__cplusplus)
/* ATOMIC_VAR_INIT was removed in C23, but still remains in C++23. */
#define ATOMIC_VAR_INIT(value) (value)
#endif

#if ((defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201710L &&              \\
      __STDC_VERSION__ < 202311L) ||                                           \\
     (defined(__cplusplus) && __cplusplus >= 202002L)) &&                      \\
    !defined(_CLANG_DISABLE_CRT_DEPRECATION_WARNINGS)
/* ATOMIC_VAR_INIT was deprecated in C17 and C++20. */
#pragma clang deprecated(ATOMIC_VAR_INIT)
#endif
#define atomic_init __c11_atomic_init

/* 7.17.3 Order and consistency */

typedef enum memory_order {
  memory_order_relaxed = __ATOMIC_RELAXED,
  memory_order_consume = __ATOMIC_CONSUME,
  memory_order_acquire = __ATOMIC_ACQUIRE,
  memory_order_release = __ATOMIC_RELEASE,
  memory_order_acq_rel = __ATOMIC_ACQ_REL,
  memory_order_seq_cst = __ATOMIC_SEQ_CST
} memory_order;

#define kill_dependency(y) (y)

/* 7.17.4 Fences */

/* These should be provided by the libc implementation. */
void atomic_thread_fence(memory_order);
void atomic_signal_fence(memory_order);

#define atomic_thread_fence(order) __c11_atomic_thread_fence(order)
#define atomic_signal_fence(order) __c11_atomic_signal_fence(order)

/* 7.17.5 Lock-free property */

#define atomic_is_lock_free(obj) __c11_atomic_is_lock_free(sizeof(*(obj)))

/* 7.17.6 Atomic integer types */

#ifdef __cplusplus
typedef _Atomic(bool)               atomic_bool;
#else
typedef _Atomic(_Bool)              atomic_bool;
#endif
typedef _Atomic(char)               atomic_char;
typedef _Atomic(signed char)        atomic_schar;
typedef _Atomic(unsigned char)      atomic_uchar;
typedef _Atomic(short)              atomic_short;
typedef _Atomic(unsigned short)     atomic_ushort;
typedef _Atomic(int)                atomic_int;
typedef _Atomic(unsigned int)       atomic_uint;
typedef _Atomic(long)               atomic_long;
typedef _Atomic(unsigned long)      atomic_ulong;
typedef _Atomic(long long)          atomic_llong;
typedef _Atomic(unsigned long long) atomic_ullong;
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
typedef _Atomic(unsigned char)      atomic_char8_t;
#endif
typedef _Atomic(uint_least16_t)     atomic_char16_t;
typedef _Atomic(uint_least32_t)     atomic_char32_t;
typedef _Atomic(wchar_t)            atomic_wchar_t;
typedef _Atomic(int_least8_t)       atomic_int_least8_t;
typedef _Atomic(uint_least8_t)      atomic_uint_least8_t;
typedef _Atomic(int_least16_t)      atomic_int_least16_t;
typedef _Atomic(uint_least16_t)     atomic_uint_least16_t;
typedef _Atomic(int_least32_t)      atomic_int_least32_t;
typedef _Atomic(uint_least32_t)     atomic_uint_least32_t;
typedef _Atomic(int_least64_t)      atomic_int_least64_t;
typedef _Atomic(uint_least64_t)     atomic_uint_least64_t;
typedef _Atomic(int_fast8_t)        atomic_int_fast8_t;
typedef _Atomic(uint_fast8_t)       atomic_uint_fast8_t;
typedef _Atomic(int_fast16_t)       atomic_int_fast16_t;
typedef _Atomic(uint_fast16_t)      atomic_uint_fast16_t;
typedef _Atomic(int_fast32_t)       atomic_int_fast32_t;
typedef _Atomic(uint_fast32_t)      atomic_uint_fast32_t;
typedef _Atomic(int_fast64_t)       atomic_int_fast64_t;
typedef _Atomic(uint_fast64_t)      atomic_uint_fast64_t;
typedef _Atomic(intptr_t)           atomic_intptr_t;
typedef _Atomic(uintptr_t)          atomic_uintptr_t;
typedef _Atomic(size_t)             atomic_size_t;
typedef _Atomic(ptrdiff_t)          atomic_ptrdiff_t;
typedef _Atomic(intmax_t)           atomic_intmax_t;
typedef _Atomic(uintmax_t)          atomic_uintmax_t;

/* 7.17.7 Operations on atomic types */

#define atomic_store(object, desired) __c11_atomic_store(object, desired, __ATOMIC_SEQ_CST)
#define atomic_store_explicit __c11_atomic_store

#define atomic_load(object) __c11_atomic_load(object, __ATOMIC_SEQ_CST)
#define atomic_load_explicit __c11_atomic_load

#define atomic_exchange(object, desired) __c11_atomic_exchange(object, desired, __ATOMIC_SEQ_CST)
#define atomic_exchange_explicit __c11_atomic_exchange

#define atomic_compare_exchange_strong(object, expected, desired) __c11_atomic_compare_exchange_strong(object, expected, desired, __ATOMIC_SEQ_CST, __ATOMIC_SEQ_CST)
#define atomic_compare_exchange_strong_explicit __c11_atomic_compare_exchange_strong

#define atomic_compare_exchange_weak(object, expected, desired) __c11_atomic_compare_exchange_weak(object, expected, desired, __ATOMIC_SEQ_CST, __ATOMIC_SEQ_CST)
#define atomic_compare_exchange_weak_explicit __c11_atomic_compare_exchange_weak

#define atomic_fetch_add(object, operand) __c11_atomic_fetch_add(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_add_explicit __c11_atomic_fetch_add

#define atomic_fetch_sub(object, operand) __c11_atomic_fetch_sub(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_sub_explicit __c11_atomic_fetch_sub

#define atomic_fetch_or(object, operand) __c11_atomic_fetch_or(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_or_explicit __c11_atomic_fetch_or

#define atomic_fetch_xor(object, operand) __c11_atomic_fetch_xor(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_xor_explicit __c11_atomic_fetch_xor

#define atomic_fetch_and(object, operand) __c11_atomic_fetch_and(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_and_explicit __c11_atomic_fetch_and

/* 7.17.8 Atomic flag type and operations */

typedef struct atomic_flag { atomic_bool _Value; } atomic_flag;

#ifdef __cplusplus
#define ATOMIC_FLAG_INIT {false}
#else
#define ATOMIC_FLAG_INIT { 0 }
#endif

/* These should be provided by the libc implementation. */
#ifdef __cplusplus
bool atomic_flag_test_and_set(volatile atomic_flag *);
bool atomic_flag_test_and_set_explicit(volatile atomic_flag *, memory_order);
#else
_Bool atomic_flag_test_and_set(volatile atomic_flag *);
_Bool atomic_flag_test_and_set_explicit(volatile atomic_flag *, memory_order);
#endif
void atomic_flag_clear(volatile atomic_flag *);
void atomic_flag_clear_explicit(volatile atomic_flag *, memory_order);

#define atomic_flag_test_and_set(object) __c11_atomic_exchange(&(object)->_Value, 1, __ATOMIC_SEQ_CST)
#define atomic_flag_test_and_set_explicit(object, order) __c11_atomic_exchange(&(object)->_Value, 1, order)

#define atomic_flag_clear(object) __c11_atomic_store(&(object)->_Value, 0, __ATOMIC_SEQ_CST)
#define atomic_flag_clear_explicit(object, order) __c11_atomic_store(&(object)->_Value, 0, order)

#ifdef __cplusplus
}
#endif

#endif /* __STDC_HOSTED__ */
#endif /* __CLANG_STDATOMIC_H */

`,"stdbool.h":`/*===---- stdbool.h - Standard header for booleans -------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDBOOL_H
#define __STDBOOL_H

#define __bool_true_false_are_defined 1

#if defined(__MVS__) && __has_include_next(<stdbool.h>)
#include_next <stdbool.h>
#else

#if defined(__STDC_VERSION__) && __STDC_VERSION__ > 201710L
/* FIXME: We should be issuing a deprecation warning here, but cannot yet due
 * to system headers which include this header file unconditionally.
 */
#elif !defined(__cplusplus)
#define bool _Bool
#define true 1
#define false 0
#elif defined(__GNUC__) && !defined(__STRICT_ANSI__)
/* Define _Bool as a GNU extension. */
#define _Bool bool
#if defined(__cplusplus) && __cplusplus < 201103L
/* For C++98, define bool, false, true as a GNU extension. */
#define bool bool
#define false false
#define true true
#endif
#endif

#endif /* __MVS__ */
#endif /* __STDBOOL_H */
`,"stdcountof.h":`/*===---- stdcountof.h - Standard header for countof -----------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDCOUNTOF_H
#define __STDCOUNTOF_H

#define countof _Countof

#endif /* __STDCOUNTOF_H */
`,"stdckdint.h":`/*===---- stdckdint.h - Standard header for checking integer----------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDCKDINT_H
#define __STDCKDINT_H

/* If we're hosted, fall back to the system's stdckdint.h. FreeBSD, for
 * example, already has a Clang-compatible stdckdint.h header.
 *
 * The \`stdckdint.h\` header requires C 23 or newer.
 */
#if __STDC_HOSTED__ && __has_include_next(<stdckdint.h>)
#include_next <stdckdint.h>
#else

/* C23 7.20.1 Defines several macros for performing checked integer arithmetic*/

#define __STDC_VERSION_STDCKDINT_H__ 202311L

// Both A and B shall be any integer type other than "plain" char, bool, a bit-
// precise integer type, or an enumerated type, and they need not be the same.

// R shall be a modifiable lvalue of any integer type other than "plain" char,
// bool, a bit-precise integer type, or an enumerated type. It shouldn't be
// short type, either. Otherwise, it may be unable to hold two the result of
// operating two 'int's.

// A diagnostic message will be produced if A or B are not suitable integer
// types, or if R is not a modifiable lvalue of a suitable integer type or R
// is short type.
#define ckd_add(R, A, B) __builtin_add_overflow((A), (B), (R))
#define ckd_sub(R, A, B) __builtin_sub_overflow((A), (B), (R))
#define ckd_mul(R, A, B) __builtin_mul_overflow((A), (B), (R))

#endif /* __STDC_HOSTED__ */
#endif /* __STDCKDINT_H */
`,"stddef.h":`/*===---- stddef.h - Basic type definitions --------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * This header is designed to be included multiple times. If any of the __need_
 * macros are defined, then only that subset of interfaces are provided. This
 * can be useful for POSIX headers that need to not expose all of stddef.h, but
 * need to use some of its interfaces. Otherwise this header provides all of
 * the expected interfaces.
 *
 * When clang modules are enabled, this header is a textual header to support
 * the multiple include behavior. As such, it doesn't directly declare anything
 * so that it doesn't add duplicate declarations to all of its includers'
 * modules.
 */
#if defined(__MVS__) && __has_include_next(<stddef.h>)
#undef __need_ptrdiff_t
#undef __need_size_t
#undef __need_rsize_t
#undef __need_wchar_t
#undef __need_NULL
#undef __need_nullptr_t
#undef __need_unreachable
#undef __need_max_align_t
#undef __need_offsetof
#undef __need_wint_t
#include <__stddef_header_macro.h>
#include_next <stddef.h>

#else

#if !defined(__need_ptrdiff_t) && !defined(__need_size_t) &&                   \\
    !defined(__need_rsize_t) && !defined(__need_wchar_t) &&                    \\
    !defined(__need_NULL) && !defined(__need_nullptr_t) &&                     \\
    !defined(__need_unreachable) && !defined(__need_max_align_t) &&            \\
    !defined(__need_offsetof) && !defined(__need_wint_t)
#define __need_ptrdiff_t
#define __need_size_t
/* ISO9899:2011 7.20 (C11 Annex K): Define rsize_t if __STDC_WANT_LIB_EXT1__ is
 * enabled. */
#if defined(__STDC_WANT_LIB_EXT1__) && __STDC_WANT_LIB_EXT1__ >= 1
#define __need_rsize_t
#endif
#define __need_wchar_t
#if !defined(__STDDEF_H) || __has_feature(modules)
/*
 * __stddef_null.h is special when building without modules: if __need_NULL is
 * set, then it will unconditionally redefine NULL. To avoid stepping on client
 * definitions of NULL, __need_NULL should only be set the first time this
 * header is included, that is when __STDDEF_H is not defined. However, when
 * building with modules, this header is a textual header and needs to
 * unconditionally include __stdef_null.h to support multiple submodules
 * exporting _Builtin_stddef.null. Take module SM with submodules A and B, whose
 * headers both include stddef.h When SM.A builds, __STDDEF_H will be defined.
 * When SM.B builds, the definition from SM.A will leak when building without
 * local submodule visibility. stddef.h wouldn't include __stddef_null.h, and
 * SM.B wouldn't import _Builtin_stddef.null, and SM.B's \`export *\` wouldn't
 * export NULL as expected. When building with modules, always include
 * __stddef_null.h so that everything works as expected.
 */
#define __need_NULL
#endif
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    defined(__cplusplus)
#define __need_nullptr_t
#endif
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define __need_unreachable
#endif
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L)
#define __need_max_align_t
#endif
#define __need_offsetof
/* wint_t is provided by <wchar.h> and not <stddef.h>. It's here
 * for compatibility, but must be explicitly requested. Therefore
 * __need_wint_t is intentionally not defined here. */
#include <__stddef_header_macro.h>
#endif

#if defined(__need_ptrdiff_t)
#include <__stddef_ptrdiff_t.h>
#undef __need_ptrdiff_t
#endif /* defined(__need_ptrdiff_t) */

#if defined(__need_size_t)
#include <__stddef_size_t.h>
#undef __need_size_t
#endif /*defined(__need_size_t) */

#if defined(__need_rsize_t)
#include <__stddef_rsize_t.h>
#undef __need_rsize_t
#endif /* defined(__need_rsize_t) */

#if defined(__need_wchar_t)
#include <__stddef_wchar_t.h>
#undef __need_wchar_t
#endif /* defined(__need_wchar_t) */

#if defined(__need_NULL)
#include <__stddef_null.h>
#undef __need_NULL
#endif /* defined(__need_NULL) */

#if defined(__need_nullptr_t)
#include <__stddef_nullptr_t.h>
#undef __need_nullptr_t
#endif /* defined(__need_nullptr_t) */

#if defined(__need_unreachable)
#include <__stddef_unreachable.h>
#undef __need_unreachable
#endif /* defined(__need_unreachable) */

#if defined(__need_max_align_t)
#include <__stddef_max_align_t.h>
#undef __need_max_align_t
#endif /* defined(__need_max_align_t) */

#if defined(__need_offsetof)
#include <__stddef_offsetof.h>
#undef __need_offsetof
#endif /* defined(__need_offsetof) */

/* Some C libraries expect to see a wint_t here. Others (notably MinGW) will use
__WINT_TYPE__ directly; accommodate both by requiring __need_wint_t */
#if defined(__need_wint_t)
#include <__stddef_wint_t.h>
#undef __need_wint_t
#endif /* __need_wint_t */

#endif /* __MVS__ */
`,"stddefer.h":`/*===---- stddefer.h - Standard header for 'defer' -------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_STDDEFER_H
#define __CLANG_STDDEFER_H

/* Provide 'defer' if '_Defer' is supported. */
#ifdef __STDC_DEFER_TS25755__
#define __STDC_VERSION_STDDEFER_H__ 202602L
#define defer _Defer
#endif

#endif /* __CLANG_STDDEFER_H */
`,"__stddef_header_macro.h":`/*===---- __stddef_header_macro.h ------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDDEF_H
#define __STDDEF_H
#endif
`,"__stddef_max_align_t.h":`/*===---- __stddef_max_align_t.h - Definition of max_align_t ---------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_MAX_ALIGN_T_DEFINED
#define __CLANG_MAX_ALIGN_T_DEFINED

#if defined(_MSC_VER)
typedef double max_align_t;
#elif defined(__APPLE__)
typedef long double max_align_t;
#else
// Define 'max_align_t' to match the GCC definition.
typedef struct {
  long long __clang_max_align_nonce1
      __attribute__((__aligned__(__alignof__(long long))));
  long double __clang_max_align_nonce2
      __attribute__((__aligned__(__alignof__(long double))));
} max_align_t;
#endif

#endif
`,"__stddef_null.h":`/*===---- __stddef_null.h - Definition of NULL -----------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#if !defined(NULL) || !__building_module(_Builtin_stddef)

/* linux/stddef.h will define NULL to 0. glibc (and other) headers then define
 * __need_NULL and rely on stddef.h to redefine NULL to the correct value again.
 * Modules don't support redefining macros like that, but support that pattern
 * in the non-modules case.
 */
#undef NULL

#ifdef __cplusplus
#if !defined(__MINGW32__) && !defined(_MSC_VER)
#define NULL __null
#else
#define NULL 0
#endif
#else
#define NULL ((void*)0)
#endif

#endif
`,"__stddef_nullptr_t.h":`/*===---- __stddef_nullptr_t.h - Definition of nullptr_t -------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_NULLPTR_T) ||                                                    \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _NULLPTR_T

#ifdef __cplusplus
#if defined(_MSC_EXTENSIONS) && defined(_NATIVE_NULLPTR_SUPPORTED)
namespace std {
typedef decltype(nullptr) nullptr_t;
}
using ::std::nullptr_t;
#endif
#elif defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
typedef typeof(nullptr) nullptr_t;
#endif

#endif
`,"__stddef_offsetof.h":`/*===---- __stddef_offsetof.h - Definition of offsetof ---------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(offsetof) ||                                                      \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define offsetof(t, d) __builtin_offsetof(t, d)
#endif
`,"__stddef_ptrdiff_t.h":`/*===---- __stddef_ptrdiff_t.h - Definition of ptrdiff_t -------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_PTRDIFF_T) ||                                                    \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _PTRDIFF_T

typedef __PTRDIFF_TYPE__ ptrdiff_t;

#endif
`,"__stddef_rsize_t.h":`/*===---- __stddef_rsize_t.h - Definition of rsize_t -----------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_RSIZE_T) ||                                                      \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _RSIZE_T

typedef __SIZE_TYPE__ rsize_t;

#endif
`,"__stddef_size_t.h":`/*===---- __stddef_size_t.h - Definition of size_t -------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_SIZE_T) ||                                                       \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _SIZE_T

typedef __SIZE_TYPE__ size_t;

#endif
`,"__stddef_unreachable.h":`/*===---- __stddef_unreachable.h - Definition of unreachable ---------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __cplusplus

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(unreachable) ||                                                   \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define unreachable() __builtin_unreachable()
#endif

#endif
`,"__stddef_wchar_t.h":`/*===---- __stddef_wchar.h - Definition of wchar_t -------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#if !defined(__cplusplus) || (defined(_MSC_VER) && !_NATIVE_WCHAR_T_DEFINED)

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_WCHAR_T) ||                                                      \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _WCHAR_T

#ifdef _MSC_EXTENSIONS
#define _WCHAR_T_DEFINED
#endif

typedef __WCHAR_TYPE__ wchar_t;

#endif

#endif
`,"__stddef_wint_t.h":`/*===---- __stddef_wint.h - Definition of wint_t ---------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef _WINT_T
#define _WINT_T

typedef __WINT_TYPE__ wint_t;

#endif
`,"stdint.h":`/*===---- stdint.h - Standard header for sized integer types --------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_STDINT_H
// AIX system headers need stdint.h to be re-enterable while _STD_TYPES_T
// is defined until an inclusion of it without _STD_TYPES_T occurs, in which
// case the header guard macro is defined.
#if !defined(_AIX) || !defined(_STD_TYPES_T) || !defined(__STDC_HOSTED__)
#define __CLANG_STDINT_H
#endif

#if defined(__MVS__) && __has_include_next(<stdint.h>)
#include_next <stdint.h>
#else

/* If we're hosted, fall back to the system's stdint.h, which might have
 * additional definitions.
 */
#if __STDC_HOSTED__ && __has_include_next(<stdint.h>)

// C99 7.18.3 Limits of other integer types
//
//  Footnote 219, 220: C++ implementations should define these macros only when
//  __STDC_LIMIT_MACROS is defined before <stdint.h> is included.
//
//  Footnote 222: C++ implementations should define these macros only when
//  __STDC_CONSTANT_MACROS is defined before <stdint.h> is included.
//
// C++11 [cstdint.syn]p2:
//
//  The macros defined by <cstdint> are provided unconditionally. In particular,
//  the symbols __STDC_LIMIT_MACROS and __STDC_CONSTANT_MACROS (mentioned in
//  footnotes 219, 220, and 222 in the C standard) play no role in C++.
//
// C11 removed the problematic footnotes.
//
// Work around this inconsistency by always defining those macros in C++ mode,
// so that a C library implementation which follows the C99 standard can be
// used in C++.
# ifdef __cplusplus
#  if !defined(__STDC_LIMIT_MACROS)
#   define __STDC_LIMIT_MACROS
#   define __STDC_LIMIT_MACROS_DEFINED_BY_CLANG
#  endif
#  if !defined(__STDC_CONSTANT_MACROS)
#   define __STDC_CONSTANT_MACROS
#   define __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG
#  endif
# endif

# include_next <stdint.h>

# ifdef __STDC_LIMIT_MACROS_DEFINED_BY_CLANG
#  undef __STDC_LIMIT_MACROS
#  undef __STDC_LIMIT_MACROS_DEFINED_BY_CLANG
# endif
# ifdef __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG
#  undef __STDC_CONSTANT_MACROS
#  undef __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG
# endif

#else

/* C99 7.18.1.1 Exact-width integer types.
 * C99 7.18.1.2 Minimum-width integer types.
 * C99 7.18.1.3 Fastest minimum-width integer types.
 *
 * The standard requires that exact-width type be defined for 8-, 16-, 32-, and
 * 64-bit types if they are implemented. Other exact width types are optional.
 * This implementation defines an exact-width types for every integer width
 * that is represented in the standard integer types.
 *
 * The standard also requires minimum-width types be defined for 8-, 16-, 32-,
 * and 64-bit widths regardless of whether there are corresponding exact-width
 * types.
 *
 * To accommodate targets that are missing types that are exactly 8, 16, 32, or
 * 64 bits wide, this implementation takes an approach of cascading
 * redefinitions, redefining __int_leastN_t to successively smaller exact-width
 * types. It is therefore important that the types are defined in order of
 * descending widths.
 *
 * We currently assume that the minimum-width types and the fastest
 * minimum-width types are the same. This is allowed by the standard, but is
 * suboptimal.
 *
 * In violation of the standard, some targets do not implement a type that is
 * wide enough to represent all of the required widths (8-, 16-, 32-, 64-bit).
 * To accommodate these targets, a required minimum-width type is only
 * defined if there exists an exact-width type of equal or greater width.
 */

#ifdef __INT64_TYPE__
# ifndef __int8_t_defined /* glibc sys/types.h also defines int64_t*/
typedef __INT64_TYPE__ int64_t;
# endif /* __int8_t_defined */
typedef __UINT64_TYPE__ uint64_t;
# undef __int_least64_t
# define __int_least64_t int64_t
# undef __uint_least64_t
# define __uint_least64_t uint64_t
# undef __int_least32_t
# define __int_least32_t int64_t
# undef __uint_least32_t
# define __uint_least32_t uint64_t
# undef __int_least16_t
# define __int_least16_t int64_t
# undef __uint_least16_t
# define __uint_least16_t uint64_t
# undef __int_least8_t
# define __int_least8_t int64_t
# undef __uint_least8_t
# define __uint_least8_t uint64_t
#endif /* __INT64_TYPE__ */

#ifdef __int_least64_t
typedef __int_least64_t int_least64_t;
typedef __uint_least64_t uint_least64_t;
typedef __int_least64_t int_fast64_t;
typedef __uint_least64_t uint_fast64_t;
#endif /* __int_least64_t */

#ifdef __INT56_TYPE__
typedef __INT56_TYPE__ int56_t;
typedef __UINT56_TYPE__ uint56_t;
typedef int56_t int_least56_t;
typedef uint56_t uint_least56_t;
typedef int56_t int_fast56_t;
typedef uint56_t uint_fast56_t;
# undef __int_least32_t
# define __int_least32_t int56_t
# undef __uint_least32_t
# define __uint_least32_t uint56_t
# undef __int_least16_t
# define __int_least16_t int56_t
# undef __uint_least16_t
# define __uint_least16_t uint56_t
# undef __int_least8_t
# define __int_least8_t int56_t
# undef __uint_least8_t
# define __uint_least8_t uint56_t
#endif /* __INT56_TYPE__ */


#ifdef __INT48_TYPE__
typedef __INT48_TYPE__ int48_t;
typedef __UINT48_TYPE__ uint48_t;
typedef int48_t int_least48_t;
typedef uint48_t uint_least48_t;
typedef int48_t int_fast48_t;
typedef uint48_t uint_fast48_t;
# undef __int_least32_t
# define __int_least32_t int48_t
# undef __uint_least32_t
# define __uint_least32_t uint48_t
# undef __int_least16_t
# define __int_least16_t int48_t
# undef __uint_least16_t
# define __uint_least16_t uint48_t
# undef __int_least8_t
# define __int_least8_t int48_t
# undef __uint_least8_t
# define __uint_least8_t uint48_t
#endif /* __INT48_TYPE__ */


#ifdef __INT40_TYPE__
typedef __INT40_TYPE__ int40_t;
typedef __UINT40_TYPE__ uint40_t;
typedef int40_t int_least40_t;
typedef uint40_t uint_least40_t;
typedef int40_t int_fast40_t;
typedef uint40_t uint_fast40_t;
# undef __int_least32_t
# define __int_least32_t int40_t
# undef __uint_least32_t
# define __uint_least32_t uint40_t
# undef __int_least16_t
# define __int_least16_t int40_t
# undef __uint_least16_t
# define __uint_least16_t uint40_t
# undef __int_least8_t
# define __int_least8_t int40_t
# undef __uint_least8_t
# define __uint_least8_t uint40_t
#endif /* __INT40_TYPE__ */


#ifdef __INT32_TYPE__

# ifndef __int8_t_defined /* glibc sys/types.h also defines int32_t*/
typedef __INT32_TYPE__ int32_t;
# endif /* __int8_t_defined */

# ifndef __uint32_t_defined  /* more glibc compatibility */
# define __uint32_t_defined
typedef __UINT32_TYPE__ uint32_t;
# endif /* __uint32_t_defined */

# undef __int_least32_t
# define __int_least32_t int32_t
# undef __uint_least32_t
# define __uint_least32_t uint32_t
# undef __int_least16_t
# define __int_least16_t int32_t
# undef __uint_least16_t
# define __uint_least16_t uint32_t
# undef __int_least8_t
# define __int_least8_t int32_t
# undef __uint_least8_t
# define __uint_least8_t uint32_t
#endif /* __INT32_TYPE__ */

#ifdef __int_least32_t
typedef __int_least32_t int_least32_t;
typedef __uint_least32_t uint_least32_t;
typedef __int_least32_t int_fast32_t;
typedef __uint_least32_t uint_fast32_t;
#endif /* __int_least32_t */

#ifdef __INT24_TYPE__
typedef __INT24_TYPE__ int24_t;
typedef __UINT24_TYPE__ uint24_t;
typedef int24_t int_least24_t;
typedef uint24_t uint_least24_t;
typedef int24_t int_fast24_t;
typedef uint24_t uint_fast24_t;
# undef __int_least16_t
# define __int_least16_t int24_t
# undef __uint_least16_t
# define __uint_least16_t uint24_t
# undef __int_least8_t
# define __int_least8_t int24_t
# undef __uint_least8_t
# define __uint_least8_t uint24_t
#endif /* __INT24_TYPE__ */

#ifdef __INT16_TYPE__
#ifndef __int8_t_defined /* glibc sys/types.h also defines int16_t*/
typedef __INT16_TYPE__ int16_t;
#endif /* __int8_t_defined */
typedef __UINT16_TYPE__ uint16_t;
# undef __int_least16_t
# define __int_least16_t int16_t
# undef __uint_least16_t
# define __uint_least16_t uint16_t
# undef __int_least8_t
# define __int_least8_t int16_t
# undef __uint_least8_t
# define __uint_least8_t uint16_t
#endif /* __INT16_TYPE__ */

#ifdef __int_least16_t
typedef __int_least16_t int_least16_t;
typedef __uint_least16_t uint_least16_t;
typedef __int_least16_t int_fast16_t;
typedef __uint_least16_t uint_fast16_t;
#endif /* __int_least16_t */


#ifdef __INT8_TYPE__
#ifndef __int8_t_defined  /* glibc sys/types.h also defines int8_t*/
typedef __INT8_TYPE__ int8_t;
#endif /* __int8_t_defined */
typedef __UINT8_TYPE__ uint8_t;
# undef __int_least8_t
# define __int_least8_t int8_t
# undef __uint_least8_t
# define __uint_least8_t uint8_t
#endif /* __INT8_TYPE__ */

#ifdef __int_least8_t
typedef __int_least8_t int_least8_t;
typedef __uint_least8_t uint_least8_t;
typedef __int_least8_t int_fast8_t;
typedef __uint_least8_t uint_fast8_t;
#endif /* __int_least8_t */

/* prevent glibc sys/types.h from defining conflicting types */
#ifndef __int8_t_defined
# define __int8_t_defined
#endif /* __int8_t_defined */

/* C99 7.18.1.4 Integer types capable of holding object pointers.
 */
#define __stdint_join3(a,b,c) a ## b ## c

#ifndef _INTPTR_T
#ifndef __intptr_t_defined
typedef __INTPTR_TYPE__ intptr_t;
#define __intptr_t_defined
#define _INTPTR_T
#endif
#endif

#ifndef _UINTPTR_T
typedef __UINTPTR_TYPE__ uintptr_t;
#define _UINTPTR_T
#endif

/* C99 7.18.1.5 Greatest-width integer types.
 */
typedef __INTMAX_TYPE__  intmax_t;
typedef __UINTMAX_TYPE__ uintmax_t;

/* C99 7.18.4 Macros for minimum-width integer constants.
 *
 * The standard requires that integer constant macros be defined for all the
 * minimum-width types defined above. As 8-, 16-, 32-, and 64-bit minimum-width
 * types are required, the corresponding integer constant macros are defined
 * here. This implementation also defines minimum-width types for every other
 * integer width that the target implements, so corresponding macros are
 * defined below, too.
 *
 * Note that C++ should not check __STDC_CONSTANT_MACROS here, contrary to the
 * claims of the C standard (see C++ 18.3.1p2, [cstdint.syn]).
 */

#ifdef __int_least64_t
#define INT64_C(v) __INT64_C(v)
#define UINT64_C(v) __UINT64_C(v)
#endif /* __int_least64_t */


#ifdef __INT56_TYPE__
#define INT56_C(v) __INT56_C(v)
#define UINT56_C(v) __UINT56_C(v)
#endif /* __INT56_TYPE__ */


#ifdef __INT48_TYPE__
#define INT48_C(v) __INT48_C(v)
#define UINT48_C(v) __UINT48_C(v)
#endif /* __INT48_TYPE__ */


#ifdef __INT40_TYPE__
#define INT40_C(v) __INT40_C(v)
#define UINT40_C(v) __UINT40_C(v)
#endif /* __INT40_TYPE__ */


#ifdef __int_least32_t
#define INT32_C(v) __INT32_C(v)
#define UINT32_C(v) __UINT32_C(v)
#endif /* __int_least32_t */


#ifdef __INT24_TYPE__
#define INT24_C(v) __INT24_C(v)
#define UINT24_C(v) __UINT24_C(v)
#endif /* __INT24_TYPE__ */


#ifdef __int_least16_t
#define INT16_C(v) __INT16_C(v)
#define UINT16_C(v) __UINT16_C(v)
#endif /* __int_least16_t */


#ifdef __int_least8_t
#define INT8_C(v) __INT8_C(v)
#define UINT8_C(v) __UINT8_C(v)
#endif /* __int_least8_t */


/* C99 7.18.2.1 Limits of exact-width integer types.
 * C99 7.18.2.2 Limits of minimum-width integer types.
 * C99 7.18.2.3 Limits of fastest minimum-width integer types.
 *
 * The presence of limit macros are completely optional in C99.  This
 * implementation defines limits for all of the types (exact- and
 * minimum-width) that it defines above, using the limits of the minimum-width
 * type for any types that do not have exact-width representations.
 *
 * As in the type definitions, this section takes an approach of
 * successive-shrinking to determine which limits to use for the standard (8,
 * 16, 32, 64) bit widths when they don't have exact representations. It is
 * therefore important that the definitions be kept in order of decending
 * widths.
 *
 * Note that C++ should not check __STDC_LIMIT_MACROS here, contrary to the
 * claims of the C standard (see C++ 18.3.1p2, [cstdint.syn]).
 */

#ifdef __INT64_TYPE__
# define INT64_MAX           INT64_C( 9223372036854775807)
# define INT64_MIN         (-INT64_C( 9223372036854775807)-1)
# define UINT64_MAX         UINT64_C(18446744073709551615)

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT64_WIDTH         64
# define INT64_WIDTH          UINT64_WIDTH

# define __UINT_LEAST64_WIDTH UINT64_WIDTH
# undef __UINT_LEAST32_WIDTH
# define __UINT_LEAST32_WIDTH UINT64_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT64_WIDTH
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX UINT64_MAX
#endif /* __STDC_VERSION__ */

# define __INT_LEAST64_MIN   INT64_MIN
# define __INT_LEAST64_MAX   INT64_MAX
# define __UINT_LEAST64_MAX UINT64_MAX
# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT64_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT64_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT64_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT64_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT64_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT64_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT64_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT64_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT64_MAX
#endif /* __INT64_TYPE__ */

#ifdef __INT_LEAST64_MIN
# define INT_LEAST64_MIN   __INT_LEAST64_MIN
# define INT_LEAST64_MAX   __INT_LEAST64_MAX
# define UINT_LEAST64_MAX __UINT_LEAST64_MAX
# define INT_FAST64_MIN    __INT_LEAST64_MIN
# define INT_FAST64_MAX    __INT_LEAST64_MAX
# define UINT_FAST64_MAX  __UINT_LEAST64_MAX

#if defined(__STDC_VERSION__) &&  __STDC_VERSION__ >= 202311L
# define UINT_LEAST64_WIDTH __UINT_LEAST64_WIDTH
# define INT_LEAST64_WIDTH  UINT_LEAST64_WIDTH
# define UINT_FAST64_WIDTH  __UINT_LEAST64_WIDTH
# define INT_FAST64_WIDTH   UINT_FAST64_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT_LEAST64_MIN */


#ifdef __INT56_TYPE__
# define INT56_MAX           INT56_C(36028797018963967)
# define INT56_MIN         (-INT56_C(36028797018963967)-1)
# define UINT56_MAX         UINT56_C(72057594037927935)
# define INT_LEAST56_MIN     INT56_MIN
# define INT_LEAST56_MAX     INT56_MAX
# define UINT_LEAST56_MAX   UINT56_MAX
# define INT_FAST56_MIN      INT56_MIN
# define INT_FAST56_MAX      INT56_MAX
# define UINT_FAST56_MAX    UINT56_MAX

# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT56_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT56_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT56_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT56_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT56_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT56_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT56_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT56_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT56_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT56_WIDTH         56
# define INT56_WIDTH          UINT56_WIDTH
# define UINT_LEAST56_WIDTH   UINT56_WIDTH
# define INT_LEAST56_WIDTH    UINT_LEAST56_WIDTH
# define UINT_FAST56_WIDTH    UINT56_WIDTH
# define INT_FAST56_WIDTH     UINT_FAST56_WIDTH
# undef __UINT_LEAST32_WIDTH
# define __UINT_LEAST32_WIDTH UINT56_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT56_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT56_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT56_TYPE__ */


#ifdef __INT48_TYPE__
# define INT48_MAX           INT48_C(140737488355327)
# define INT48_MIN         (-INT48_C(140737488355327)-1)
# define UINT48_MAX         UINT48_C(281474976710655)
# define INT_LEAST48_MIN     INT48_MIN
# define INT_LEAST48_MAX     INT48_MAX
# define UINT_LEAST48_MAX   UINT48_MAX
# define INT_FAST48_MIN      INT48_MIN
# define INT_FAST48_MAX      INT48_MAX
# define UINT_FAST48_MAX    UINT48_MAX

# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT48_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT48_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT48_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT48_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT48_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT48_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT48_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT48_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT48_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define UINT48_WIDTH         48
#define INT48_WIDTH          UINT48_WIDTH
#define UINT_LEAST48_WIDTH   UINT48_WIDTH
#define INT_LEAST48_WIDTH    UINT_LEAST48_WIDTH
#define UINT_FAST48_WIDTH    UINT48_WIDTH
#define INT_FAST48_WIDTH     UINT_FAST48_WIDTH
#undef __UINT_LEAST32_WIDTH
#define __UINT_LEAST32_WIDTH UINT48_WIDTH
# undef __UINT_LEAST16_WIDTH
#define __UINT_LEAST16_WIDTH UINT48_WIDTH
# undef __UINT_LEAST8_WIDTH
#define __UINT_LEAST8_WIDTH  UINT48_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT48_TYPE__ */


#ifdef __INT40_TYPE__
# define INT40_MAX           INT40_C(549755813887)
# define INT40_MIN         (-INT40_C(549755813887)-1)
# define UINT40_MAX         UINT40_C(1099511627775)
# define INT_LEAST40_MIN     INT40_MIN
# define INT_LEAST40_MAX     INT40_MAX
# define UINT_LEAST40_MAX   UINT40_MAX
# define INT_FAST40_MIN      INT40_MIN
# define INT_FAST40_MAX      INT40_MAX
# define UINT_FAST40_MAX    UINT40_MAX

# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT40_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT40_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT40_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT40_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT40_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT40_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT40_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT40_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT40_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT40_WIDTH         40
# define INT40_WIDTH          UINT40_WIDTH
# define UINT_LEAST40_WIDTH   UINT40_WIDTH
# define INT_LEAST40_WIDTH    UINT_LEAST40_WIDTH
# define UINT_FAST40_WIDTH    UINT40_WIDTH
# define INT_FAST40_WIDTH     UINT_FAST40_WIDTH
# undef __UINT_LEAST32_WIDTH
# define __UINT_LEAST32_WIDTH UINT40_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT40_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT40_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT40_TYPE__ */


#ifdef __INT32_TYPE__
# define INT32_MAX           INT32_C(2147483647)
# define INT32_MIN         (-INT32_C(2147483647)-1)
# define UINT32_MAX         UINT32_C(4294967295)

# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT32_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT32_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT32_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT32_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT32_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT32_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT32_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT32_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT32_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT32_WIDTH         32
# define INT32_WIDTH          UINT32_WIDTH
# undef __UINT_LEAST32_WIDTH
# define __UINT_LEAST32_WIDTH UINT32_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT32_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT32_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT32_TYPE__ */

#ifdef __INT_LEAST32_MIN
# define INT_LEAST32_MIN   __INT_LEAST32_MIN
# define INT_LEAST32_MAX   __INT_LEAST32_MAX
# define UINT_LEAST32_MAX __UINT_LEAST32_MAX
# define INT_FAST32_MIN    __INT_LEAST32_MIN
# define INT_FAST32_MAX    __INT_LEAST32_MAX
# define UINT_FAST32_MAX  __UINT_LEAST32_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT_LEAST32_WIDTH __UINT_LEAST32_WIDTH
# define INT_LEAST32_WIDTH  UINT_LEAST32_WIDTH
# define UINT_FAST32_WIDTH  __UINT_LEAST32_WIDTH
# define INT_FAST32_WIDTH   UINT_FAST32_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT_LEAST32_MIN */


#ifdef __INT24_TYPE__
# define INT24_MAX           INT24_C(8388607)
# define INT24_MIN         (-INT24_C(8388607)-1)
# define UINT24_MAX         UINT24_C(16777215)
# define INT_LEAST24_MIN     INT24_MIN
# define INT_LEAST24_MAX     INT24_MAX
# define UINT_LEAST24_MAX   UINT24_MAX
# define INT_FAST24_MIN      INT24_MIN
# define INT_FAST24_MAX      INT24_MAX
# define UINT_FAST24_MAX    UINT24_MAX

# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT24_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT24_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT24_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT24_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT24_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT24_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT24_WIDTH         24
# define INT24_WIDTH          UINT24_WIDTH
# define UINT_LEAST24_WIDTH   UINT24_WIDTH
# define INT_LEAST24_WIDTH    UINT_LEAST24_WIDTH
# define UINT_FAST24_WIDTH    UINT24_WIDTH
# define INT_FAST24_WIDTH     UINT_FAST24_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT24_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT24_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT24_TYPE__ */


#ifdef __INT16_TYPE__
#define INT16_MAX            INT16_C(32767)
#define INT16_MIN          (-INT16_C(32767)-1)
#define UINT16_MAX          UINT16_C(65535)

# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT16_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT16_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT16_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT16_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT16_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT16_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT16_WIDTH         16
# define INT16_WIDTH          UINT16_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT16_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT16_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT16_TYPE__ */

#ifdef __INT_LEAST16_MIN
# define INT_LEAST16_MIN   __INT_LEAST16_MIN
# define INT_LEAST16_MAX   __INT_LEAST16_MAX
# define UINT_LEAST16_MAX __UINT_LEAST16_MAX
# define INT_FAST16_MIN    __INT_LEAST16_MIN
# define INT_FAST16_MAX    __INT_LEAST16_MAX
# define UINT_FAST16_MAX  __UINT_LEAST16_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT_LEAST16_WIDTH __UINT_LEAST16_WIDTH
# define INT_LEAST16_WIDTH  UINT_LEAST16_WIDTH
# define UINT_FAST16_WIDTH  __UINT_LEAST16_WIDTH
# define INT_FAST16_WIDTH   UINT_FAST16_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT_LEAST16_MIN */


#ifdef __INT8_TYPE__
# define INT8_MAX            INT8_C(127)
# define INT8_MIN          (-INT8_C(127)-1)
# define UINT8_MAX          UINT8_C(255)

# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT8_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT8_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT8_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT8_WIDTH         8
# define INT8_WIDTH          UINT8_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH UINT8_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT8_TYPE__ */

#ifdef __INT_LEAST8_MIN
# define INT_LEAST8_MIN   __INT_LEAST8_MIN
# define INT_LEAST8_MAX   __INT_LEAST8_MAX
# define UINT_LEAST8_MAX __UINT_LEAST8_MAX
# define INT_FAST8_MIN    __INT_LEAST8_MIN
# define INT_FAST8_MAX    __INT_LEAST8_MAX
# define UINT_FAST8_MAX  __UINT_LEAST8_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT_LEAST8_WIDTH __UINT_LEAST8_WIDTH
# define INT_LEAST8_WIDTH  UINT_LEAST8_WIDTH
# define UINT_FAST8_WIDTH  __UINT_LEAST8_WIDTH
# define INT_FAST8_WIDTH   UINT_FAST8_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT_LEAST8_MIN */

/* Some utility macros */
#define  __INTN_MIN(n)  __stdint_join3( INT, n, _MIN)
#define  __INTN_MAX(n)  __stdint_join3( INT, n, _MAX)
#define __UINTN_MAX(n)  __stdint_join3(UINT, n, _MAX)
#define  __INTN_C(n, v) __stdint_join3( INT, n, _C(v))
#define __UINTN_C(n, v) __stdint_join3(UINT, n, _C(v))

/* C99 7.18.2.4 Limits of integer types capable of holding object pointers. */
/* C99 7.18.3 Limits of other integer types. */

#define  INTPTR_MIN  (-__INTPTR_MAX__-1)
#define  INTPTR_MAX    __INTPTR_MAX__
#define UINTPTR_MAX   __UINTPTR_MAX__
#define PTRDIFF_MIN (-__PTRDIFF_MAX__-1)
#define PTRDIFF_MAX   __PTRDIFF_MAX__
#define    SIZE_MAX      __SIZE_MAX__

/* C23 7.22.2.4 Width of integer types capable of holding object pointers. */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
/* NB: The C standard requires that these be the same value, but the compiler
   exposes separate internal width macros. */
#define INTPTR_WIDTH  __INTPTR_WIDTH__
#define UINTPTR_WIDTH __UINTPTR_WIDTH__
#endif

/* ISO9899:2011 7.20 (C11 Annex K): Define RSIZE_MAX if __STDC_WANT_LIB_EXT1__
 * is enabled. */
#if defined(__STDC_WANT_LIB_EXT1__) && __STDC_WANT_LIB_EXT1__ >= 1
#define   RSIZE_MAX            (SIZE_MAX >> 1)
#endif

/* C99 7.18.2.5 Limits of greatest-width integer types. */
#define  INTMAX_MIN (-__INTMAX_MAX__-1)
#define  INTMAX_MAX   __INTMAX_MAX__
#define UINTMAX_MAX  __UINTMAX_MAX__

/* C23 7.22.2.5 Width of greatest-width integer types. */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
/* NB: The C standard requires that these be the same value, but the compiler
   exposes separate internal width macros. */
#define INTMAX_WIDTH __INTMAX_WIDTH__
#define UINTMAX_WIDTH __UINTMAX_WIDTH__
#endif

/* C99 7.18.3 Limits of other integer types. */
#define SIG_ATOMIC_MIN __INTN_MIN(__SIG_ATOMIC_WIDTH__)
#define SIG_ATOMIC_MAX __INTN_MAX(__SIG_ATOMIC_WIDTH__)
#ifdef __WINT_UNSIGNED__
# define WINT_MIN       __UINTN_C(__WINT_WIDTH__, 0)
# define WINT_MAX       __UINTN_MAX(__WINT_WIDTH__)
#else
# define WINT_MIN       __INTN_MIN(__WINT_WIDTH__)
# define WINT_MAX       __INTN_MAX(__WINT_WIDTH__)
#endif

#ifndef WCHAR_MAX
# define WCHAR_MAX __WCHAR_MAX__
#endif
#ifndef WCHAR_MIN
# if __WCHAR_MAX__ == __INTN_MAX(__WCHAR_WIDTH__)
#  define WCHAR_MIN __INTN_MIN(__WCHAR_WIDTH__)
# else
#  define WCHAR_MIN __UINTN_C(__WCHAR_WIDTH__, 0)
# endif
#endif

/* 7.18.4.2 Macros for greatest-width integer constants. */
#define  INTMAX_C(v) __INTMAX_C(v)
#define UINTMAX_C(v) __UINTMAX_C(v)

/* C23 7.22.3.x Width of other integer types. */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define PTRDIFF_WIDTH    __PTRDIFF_WIDTH__
#define SIG_ATOMIC_WIDTH __SIG_ATOMIC_WIDTH__
#define SIZE_WIDTH       __SIZE_WIDTH__
#define WCHAR_WIDTH      __WCHAR_WIDTH__
#define WINT_WIDTH       __WINT_WIDTH__
#endif

#endif /* __STDC_HOSTED__ */
#endif /* __MVS__ */
#endif /* __CLANG_STDINT_H */
`,"stdnoreturn.h":`/*===---- stdnoreturn.h - Standard header for noreturn macro ---------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDNORETURN_H
#define __STDNORETURN_H

#if defined(__MVS__) && __has_include_next(<stdnoreturn.h>)
#include_next <stdnoreturn.h>
#else

#define noreturn _Noreturn
#define __noreturn_is_defined 1

#endif /* __MVS__ */

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ > 201710L) &&               \\
    !defined(_CLANG_DISABLE_CRT_DEPRECATION_WARNINGS)
/* The noreturn macro is deprecated in C23. We do not mark it as such because
   including the header file in C23 is also deprecated and we do not want to
   issue a confusing diagnostic for code which includes <stdnoreturn.h>
   followed by code that writes [[noreturn]]. The issue with such code is not
   with the attribute, or the use of 'noreturn', but the inclusion of the
   header. */
/* FIXME: We should be issuing a deprecation warning here, but cannot yet due
 * to system headers which include this header file unconditionally.
 */
#endif

#endif /* __STDNORETURN_H */
`,"tgmath.h":`/*===---- tgmath.h - Standard header for type generic math ----------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_TGMATH_H
#define __CLANG_TGMATH_H

/* C99 7.22 Type-generic math <tgmath.h>. */
#include <math.h>

/*
 * Allow additional definitions and implementation-defined values on Apple
 * platforms. This is done after #include <math.h> to avoid depcycle conflicts
 * between libcxx and darwin in C++ modules builds.
 */
#if defined(__APPLE__) && __STDC_HOSTED__ && __has_include_next(<tgmath.h>)
#  include_next <tgmath.h>
#else

/* C++ handles type genericity with overloading in math.h. */
#ifndef __cplusplus
#include <complex.h>

#define _TG_ATTRSp __attribute__((__overloadable__))
#define _TG_ATTRS __attribute__((__overloadable__, __always_inline__))

// promotion

typedef void _Argument_type_is_not_arithmetic;
static _Argument_type_is_not_arithmetic __tg_promote(...)
  __attribute__((__unavailable__,__overloadable__));
static double               _TG_ATTRSp __tg_promote(int);
static double               _TG_ATTRSp __tg_promote(unsigned int);
static double               _TG_ATTRSp __tg_promote(long);
static double               _TG_ATTRSp __tg_promote(unsigned long);
static double               _TG_ATTRSp __tg_promote(long long);
static double               _TG_ATTRSp __tg_promote(unsigned long long);
static float                _TG_ATTRSp __tg_promote(float);
static double               _TG_ATTRSp __tg_promote(double);
static long double          _TG_ATTRSp __tg_promote(long double);
static float _Complex       _TG_ATTRSp __tg_promote(float _Complex);
static double _Complex      _TG_ATTRSp __tg_promote(double _Complex);
static long double _Complex _TG_ATTRSp __tg_promote(long double _Complex);

#define __tg_promote1(__x)           (__typeof__(__tg_promote(__x)))
#define __tg_promote2(__x, __y)      (__typeof__(__tg_promote(__x) + \\
                                                 __tg_promote(__y)))
#define __tg_promote3(__x, __y, __z) (__typeof__(__tg_promote(__x) + \\
                                                 __tg_promote(__y) + \\
                                                 __tg_promote(__z)))

// acos

static float
    _TG_ATTRS
    __tg_acos(float __x) {return acosf(__x);}

static double
    _TG_ATTRS
    __tg_acos(double __x) {return acos(__x);}

static long double
    _TG_ATTRS
    __tg_acos(long double __x) {return acosl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_acos(float _Complex __x) {return cacosf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_acos(double _Complex __x) {return cacos(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_acos(long double _Complex __x) {return cacosl(__x);}

#undef acos
#define acos(__x) __tg_acos(__tg_promote1((__x))(__x))

// asin

static float
    _TG_ATTRS
    __tg_asin(float __x) {return asinf(__x);}

static double
    _TG_ATTRS
    __tg_asin(double __x) {return asin(__x);}

static long double
    _TG_ATTRS
    __tg_asin(long double __x) {return asinl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_asin(float _Complex __x) {return casinf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_asin(double _Complex __x) {return casin(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_asin(long double _Complex __x) {return casinl(__x);}

#undef asin
#define asin(__x) __tg_asin(__tg_promote1((__x))(__x))

// atan

static float
    _TG_ATTRS
    __tg_atan(float __x) {return atanf(__x);}

static double
    _TG_ATTRS
    __tg_atan(double __x) {return atan(__x);}

static long double
    _TG_ATTRS
    __tg_atan(long double __x) {return atanl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_atan(float _Complex __x) {return catanf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_atan(double _Complex __x) {return catan(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_atan(long double _Complex __x) {return catanl(__x);}

#undef atan
#define atan(__x) __tg_atan(__tg_promote1((__x))(__x))

// acosh

static float
    _TG_ATTRS
    __tg_acosh(float __x) {return acoshf(__x);}

static double
    _TG_ATTRS
    __tg_acosh(double __x) {return acosh(__x);}

static long double
    _TG_ATTRS
    __tg_acosh(long double __x) {return acoshl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_acosh(float _Complex __x) {return cacoshf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_acosh(double _Complex __x) {return cacosh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_acosh(long double _Complex __x) {return cacoshl(__x);}

#undef acosh
#define acosh(__x) __tg_acosh(__tg_promote1((__x))(__x))

// asinh

static float
    _TG_ATTRS
    __tg_asinh(float __x) {return asinhf(__x);}

static double
    _TG_ATTRS
    __tg_asinh(double __x) {return asinh(__x);}

static long double
    _TG_ATTRS
    __tg_asinh(long double __x) {return asinhl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_asinh(float _Complex __x) {return casinhf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_asinh(double _Complex __x) {return casinh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_asinh(long double _Complex __x) {return casinhl(__x);}

#undef asinh
#define asinh(__x) __tg_asinh(__tg_promote1((__x))(__x))

// atanh

static float
    _TG_ATTRS
    __tg_atanh(float __x) {return atanhf(__x);}

static double
    _TG_ATTRS
    __tg_atanh(double __x) {return atanh(__x);}

static long double
    _TG_ATTRS
    __tg_atanh(long double __x) {return atanhl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_atanh(float _Complex __x) {return catanhf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_atanh(double _Complex __x) {return catanh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_atanh(long double _Complex __x) {return catanhl(__x);}

#undef atanh
#define atanh(__x) __tg_atanh(__tg_promote1((__x))(__x))

// cos

static float
    _TG_ATTRS
    __tg_cos(float __x) {return cosf(__x);}

static double
    _TG_ATTRS
    __tg_cos(double __x) {return cos(__x);}

static long double
    _TG_ATTRS
    __tg_cos(long double __x) {return cosl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_cos(float _Complex __x) {return ccosf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_cos(double _Complex __x) {return ccos(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_cos(long double _Complex __x) {return ccosl(__x);}

#undef cos
#define cos(__x) __tg_cos(__tg_promote1((__x))(__x))

// sin

static float
    _TG_ATTRS
    __tg_sin(float __x) {return sinf(__x);}

static double
    _TG_ATTRS
    __tg_sin(double __x) {return sin(__x);}

static long double
    _TG_ATTRS
    __tg_sin(long double __x) {return sinl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_sin(float _Complex __x) {return csinf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_sin(double _Complex __x) {return csin(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_sin(long double _Complex __x) {return csinl(__x);}

#undef sin
#define sin(__x) __tg_sin(__tg_promote1((__x))(__x))

// tan

static float
    _TG_ATTRS
    __tg_tan(float __x) {return tanf(__x);}

static double
    _TG_ATTRS
    __tg_tan(double __x) {return tan(__x);}

static long double
    _TG_ATTRS
    __tg_tan(long double __x) {return tanl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_tan(float _Complex __x) {return ctanf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_tan(double _Complex __x) {return ctan(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_tan(long double _Complex __x) {return ctanl(__x);}

#undef tan
#define tan(__x) __tg_tan(__tg_promote1((__x))(__x))

// cosh

static float
    _TG_ATTRS
    __tg_cosh(float __x) {return coshf(__x);}

static double
    _TG_ATTRS
    __tg_cosh(double __x) {return cosh(__x);}

static long double
    _TG_ATTRS
    __tg_cosh(long double __x) {return coshl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_cosh(float _Complex __x) {return ccoshf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_cosh(double _Complex __x) {return ccosh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_cosh(long double _Complex __x) {return ccoshl(__x);}

#undef cosh
#define cosh(__x) __tg_cosh(__tg_promote1((__x))(__x))

// sinh

static float
    _TG_ATTRS
    __tg_sinh(float __x) {return sinhf(__x);}

static double
    _TG_ATTRS
    __tg_sinh(double __x) {return sinh(__x);}

static long double
    _TG_ATTRS
    __tg_sinh(long double __x) {return sinhl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_sinh(float _Complex __x) {return csinhf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_sinh(double _Complex __x) {return csinh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_sinh(long double _Complex __x) {return csinhl(__x);}

#undef sinh
#define sinh(__x) __tg_sinh(__tg_promote1((__x))(__x))

// tanh

static float
    _TG_ATTRS
    __tg_tanh(float __x) {return tanhf(__x);}

static double
    _TG_ATTRS
    __tg_tanh(double __x) {return tanh(__x);}

static long double
    _TG_ATTRS
    __tg_tanh(long double __x) {return tanhl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_tanh(float _Complex __x) {return ctanhf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_tanh(double _Complex __x) {return ctanh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_tanh(long double _Complex __x) {return ctanhl(__x);}

#undef tanh
#define tanh(__x) __tg_tanh(__tg_promote1((__x))(__x))

// exp

static float
    _TG_ATTRS
    __tg_exp(float __x) {return expf(__x);}

static double
    _TG_ATTRS
    __tg_exp(double __x) {return exp(__x);}

static long double
    _TG_ATTRS
    __tg_exp(long double __x) {return expl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_exp(float _Complex __x) {return cexpf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_exp(double _Complex __x) {return cexp(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_exp(long double _Complex __x) {return cexpl(__x);}

#undef exp
#define exp(__x) __tg_exp(__tg_promote1((__x))(__x))

// log

static float
    _TG_ATTRS
    __tg_log(float __x) {return logf(__x);}

static double
    _TG_ATTRS
    __tg_log(double __x) {return log(__x);}

static long double
    _TG_ATTRS
    __tg_log(long double __x) {return logl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_log(float _Complex __x) {return clogf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_log(double _Complex __x) {return clog(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_log(long double _Complex __x) {return clogl(__x);}

#undef log
#define log(__x) __tg_log(__tg_promote1((__x))(__x))

// pow

static float
    _TG_ATTRS
    __tg_pow(float __x, float __y) {return powf(__x, __y);}

static double
    _TG_ATTRS
    __tg_pow(double __x, double __y) {return pow(__x, __y);}

static long double
    _TG_ATTRS
    __tg_pow(long double __x, long double __y) {return powl(__x, __y);}

static float _Complex
    _TG_ATTRS
    __tg_pow(float _Complex __x, float _Complex __y) {return cpowf(__x, __y);}

static double _Complex
    _TG_ATTRS
    __tg_pow(double _Complex __x, double _Complex __y) {return cpow(__x, __y);}

static long double _Complex
    _TG_ATTRS
    __tg_pow(long double _Complex __x, long double _Complex __y)
    {return cpowl(__x, __y);}

#undef pow
#define pow(__x, __y) __tg_pow(__tg_promote2((__x), (__y))(__x), \\
                               __tg_promote2((__x), (__y))(__y))

// sqrt

static float
    _TG_ATTRS
    __tg_sqrt(float __x) {return sqrtf(__x);}

static double
    _TG_ATTRS
    __tg_sqrt(double __x) {return sqrt(__x);}

static long double
    _TG_ATTRS
    __tg_sqrt(long double __x) {return sqrtl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_sqrt(float _Complex __x) {return csqrtf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_sqrt(double _Complex __x) {return csqrt(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_sqrt(long double _Complex __x) {return csqrtl(__x);}

#undef sqrt
#define sqrt(__x) __tg_sqrt(__tg_promote1((__x))(__x))

// fabs

static float
    _TG_ATTRS
    __tg_fabs(float __x) {return fabsf(__x);}

static double
    _TG_ATTRS
    __tg_fabs(double __x) {return fabs(__x);}

static long double
    _TG_ATTRS
    __tg_fabs(long double __x) {return fabsl(__x);}

static float
    _TG_ATTRS
    __tg_fabs(float _Complex __x) {return cabsf(__x);}

static double
    _TG_ATTRS
    __tg_fabs(double _Complex __x) {return cabs(__x);}

static long double
    _TG_ATTRS
    __tg_fabs(long double _Complex __x) {return cabsl(__x);}

#undef fabs
#define fabs(__x) __tg_fabs(__tg_promote1((__x))(__x))

// atan2

static float
    _TG_ATTRS
    __tg_atan2(float __x, float __y) {return atan2f(__x, __y);}

static double
    _TG_ATTRS
    __tg_atan2(double __x, double __y) {return atan2(__x, __y);}

static long double
    _TG_ATTRS
    __tg_atan2(long double __x, long double __y) {return atan2l(__x, __y);}

#undef atan2
#define atan2(__x, __y) __tg_atan2(__tg_promote2((__x), (__y))(__x), \\
                                   __tg_promote2((__x), (__y))(__y))

// cbrt

static float
    _TG_ATTRS
    __tg_cbrt(float __x) {return cbrtf(__x);}

static double
    _TG_ATTRS
    __tg_cbrt(double __x) {return cbrt(__x);}

static long double
    _TG_ATTRS
    __tg_cbrt(long double __x) {return cbrtl(__x);}

#undef cbrt
#define cbrt(__x) __tg_cbrt(__tg_promote1((__x))(__x))

// ceil

static float
    _TG_ATTRS
    __tg_ceil(float __x) {return ceilf(__x);}

static double
    _TG_ATTRS
    __tg_ceil(double __x) {return ceil(__x);}

static long double
    _TG_ATTRS
    __tg_ceil(long double __x) {return ceill(__x);}

#undef ceil
#define ceil(__x) __tg_ceil(__tg_promote1((__x))(__x))

// copysign

static float
    _TG_ATTRS
    __tg_copysign(float __x, float __y) {return copysignf(__x, __y);}

static double
    _TG_ATTRS
    __tg_copysign(double __x, double __y) {return copysign(__x, __y);}

static long double
    _TG_ATTRS
    __tg_copysign(long double __x, long double __y) {return copysignl(__x, __y);}

#undef copysign
#define copysign(__x, __y) __tg_copysign(__tg_promote2((__x), (__y))(__x), \\
                                         __tg_promote2((__x), (__y))(__y))

// erf

static float
    _TG_ATTRS
    __tg_erf(float __x) {return erff(__x);}

static double
    _TG_ATTRS
    __tg_erf(double __x) {return erf(__x);}

static long double
    _TG_ATTRS
    __tg_erf(long double __x) {return erfl(__x);}

#undef erf
#define erf(__x) __tg_erf(__tg_promote1((__x))(__x))

// erfc

static float
    _TG_ATTRS
    __tg_erfc(float __x) {return erfcf(__x);}

static double
    _TG_ATTRS
    __tg_erfc(double __x) {return erfc(__x);}

static long double
    _TG_ATTRS
    __tg_erfc(long double __x) {return erfcl(__x);}

#undef erfc
#define erfc(__x) __tg_erfc(__tg_promote1((__x))(__x))

// exp2

static float
    _TG_ATTRS
    __tg_exp2(float __x) {return exp2f(__x);}

static double
    _TG_ATTRS
    __tg_exp2(double __x) {return exp2(__x);}

static long double
    _TG_ATTRS
    __tg_exp2(long double __x) {return exp2l(__x);}

#undef exp2
#define exp2(__x) __tg_exp2(__tg_promote1((__x))(__x))

// expm1

static float
    _TG_ATTRS
    __tg_expm1(float __x) {return expm1f(__x);}

static double
    _TG_ATTRS
    __tg_expm1(double __x) {return expm1(__x);}

static long double
    _TG_ATTRS
    __tg_expm1(long double __x) {return expm1l(__x);}

#undef expm1
#define expm1(__x) __tg_expm1(__tg_promote1((__x))(__x))

// fdim

static float
    _TG_ATTRS
    __tg_fdim(float __x, float __y) {return fdimf(__x, __y);}

static double
    _TG_ATTRS
    __tg_fdim(double __x, double __y) {return fdim(__x, __y);}

static long double
    _TG_ATTRS
    __tg_fdim(long double __x, long double __y) {return fdiml(__x, __y);}

#undef fdim
#define fdim(__x, __y) __tg_fdim(__tg_promote2((__x), (__y))(__x), \\
                                 __tg_promote2((__x), (__y))(__y))

// floor

static float
    _TG_ATTRS
    __tg_floor(float __x) {return floorf(__x);}

static double
    _TG_ATTRS
    __tg_floor(double __x) {return floor(__x);}

static long double
    _TG_ATTRS
    __tg_floor(long double __x) {return floorl(__x);}

#undef floor
#define floor(__x) __tg_floor(__tg_promote1((__x))(__x))

// fma

static float
    _TG_ATTRS
    __tg_fma(float __x, float __y, float __z)
    {return fmaf(__x, __y, __z);}

static double
    _TG_ATTRS
    __tg_fma(double __x, double __y, double __z)
    {return fma(__x, __y, __z);}

static long double
    _TG_ATTRS
    __tg_fma(long double __x,long double __y, long double __z)
    {return fmal(__x, __y, __z);}

#undef fma
#define fma(__x, __y, __z)                                \\
        __tg_fma(__tg_promote3((__x), (__y), (__z))(__x), \\
                 __tg_promote3((__x), (__y), (__z))(__y), \\
                 __tg_promote3((__x), (__y), (__z))(__z))

// fmax

static float
    _TG_ATTRS
    __tg_fmax(float __x, float __y) {return fmaxf(__x, __y);}

static double
    _TG_ATTRS
    __tg_fmax(double __x, double __y) {return fmax(__x, __y);}

static long double
    _TG_ATTRS
    __tg_fmax(long double __x, long double __y) {return fmaxl(__x, __y);}

#undef fmax
#define fmax(__x, __y) __tg_fmax(__tg_promote2((__x), (__y))(__x), \\
                                 __tg_promote2((__x), (__y))(__y))

// fmin

static float
    _TG_ATTRS
    __tg_fmin(float __x, float __y) {return fminf(__x, __y);}

static double
    _TG_ATTRS
    __tg_fmin(double __x, double __y) {return fmin(__x, __y);}

static long double
    _TG_ATTRS
    __tg_fmin(long double __x, long double __y) {return fminl(__x, __y);}

#undef fmin
#define fmin(__x, __y) __tg_fmin(__tg_promote2((__x), (__y))(__x), \\
                                 __tg_promote2((__x), (__y))(__y))

// fmod

static float
    _TG_ATTRS
    __tg_fmod(float __x, float __y) {return fmodf(__x, __y);}

static double
    _TG_ATTRS
    __tg_fmod(double __x, double __y) {return fmod(__x, __y);}

static long double
    _TG_ATTRS
    __tg_fmod(long double __x, long double __y) {return fmodl(__x, __y);}

#undef fmod
#define fmod(__x, __y) __tg_fmod(__tg_promote2((__x), (__y))(__x), \\
                                 __tg_promote2((__x), (__y))(__y))

// frexp

static float
    _TG_ATTRS
    __tg_frexp(float __x, int* __y) {return frexpf(__x, __y);}

static double
    _TG_ATTRS
    __tg_frexp(double __x, int* __y) {return frexp(__x, __y);}

static long double
    _TG_ATTRS
    __tg_frexp(long double __x, int* __y) {return frexpl(__x, __y);}

#undef frexp
#define frexp(__x, __y) __tg_frexp(__tg_promote1((__x))(__x), __y)

// hypot

static float
    _TG_ATTRS
    __tg_hypot(float __x, float __y) {return hypotf(__x, __y);}

static double
    _TG_ATTRS
    __tg_hypot(double __x, double __y) {return hypot(__x, __y);}

static long double
    _TG_ATTRS
    __tg_hypot(long double __x, long double __y) {return hypotl(__x, __y);}

#undef hypot
#define hypot(__x, __y) __tg_hypot(__tg_promote2((__x), (__y))(__x), \\
                                   __tg_promote2((__x), (__y))(__y))

// ilogb

static int
    _TG_ATTRS
    __tg_ilogb(float __x) {return ilogbf(__x);}

static int
    _TG_ATTRS
    __tg_ilogb(double __x) {return ilogb(__x);}

static int
    _TG_ATTRS
    __tg_ilogb(long double __x) {return ilogbl(__x);}

#undef ilogb
#define ilogb(__x) __tg_ilogb(__tg_promote1((__x))(__x))

// ldexp

static float
    _TG_ATTRS
    __tg_ldexp(float __x, int __y) {return ldexpf(__x, __y);}

static double
    _TG_ATTRS
    __tg_ldexp(double __x, int __y) {return ldexp(__x, __y);}

static long double
    _TG_ATTRS
    __tg_ldexp(long double __x, int __y) {return ldexpl(__x, __y);}

#undef ldexp
#define ldexp(__x, __y) __tg_ldexp(__tg_promote1((__x))(__x), __y)

// lgamma

static float
    _TG_ATTRS
    __tg_lgamma(float __x) {return lgammaf(__x);}

static double
    _TG_ATTRS
    __tg_lgamma(double __x) {return lgamma(__x);}

static long double
    _TG_ATTRS
    __tg_lgamma(long double __x) {return lgammal(__x);}

#undef lgamma
#define lgamma(__x) __tg_lgamma(__tg_promote1((__x))(__x))

// llrint

static long long
    _TG_ATTRS
    __tg_llrint(float __x) {return llrintf(__x);}

static long long
    _TG_ATTRS
    __tg_llrint(double __x) {return llrint(__x);}

static long long
    _TG_ATTRS
    __tg_llrint(long double __x) {return llrintl(__x);}

#undef llrint
#define llrint(__x) __tg_llrint(__tg_promote1((__x))(__x))

// llround

static long long
    _TG_ATTRS
    __tg_llround(float __x) {return llroundf(__x);}

static long long
    _TG_ATTRS
    __tg_llround(double __x) {return llround(__x);}

static long long
    _TG_ATTRS
    __tg_llround(long double __x) {return llroundl(__x);}

#undef llround
#define llround(__x) __tg_llround(__tg_promote1((__x))(__x))

// log10

static float
    _TG_ATTRS
    __tg_log10(float __x) {return log10f(__x);}

static double
    _TG_ATTRS
    __tg_log10(double __x) {return log10(__x);}

static long double
    _TG_ATTRS
    __tg_log10(long double __x) {return log10l(__x);}

#undef log10
#define log10(__x) __tg_log10(__tg_promote1((__x))(__x))

// log1p

static float
    _TG_ATTRS
    __tg_log1p(float __x) {return log1pf(__x);}

static double
    _TG_ATTRS
    __tg_log1p(double __x) {return log1p(__x);}

static long double
    _TG_ATTRS
    __tg_log1p(long double __x) {return log1pl(__x);}

#undef log1p
#define log1p(__x) __tg_log1p(__tg_promote1((__x))(__x))

// log2

static float
    _TG_ATTRS
    __tg_log2(float __x) {return log2f(__x);}

static double
    _TG_ATTRS
    __tg_log2(double __x) {return log2(__x);}

static long double
    _TG_ATTRS
    __tg_log2(long double __x) {return log2l(__x);}

#undef log2
#define log2(__x) __tg_log2(__tg_promote1((__x))(__x))

// logb

static float
    _TG_ATTRS
    __tg_logb(float __x) {return logbf(__x);}

static double
    _TG_ATTRS
    __tg_logb(double __x) {return logb(__x);}

static long double
    _TG_ATTRS
    __tg_logb(long double __x) {return logbl(__x);}

#undef logb
#define logb(__x) __tg_logb(__tg_promote1((__x))(__x))

// lrint

static long
    _TG_ATTRS
    __tg_lrint(float __x) {return lrintf(__x);}

static long
    _TG_ATTRS
    __tg_lrint(double __x) {return lrint(__x);}

static long
    _TG_ATTRS
    __tg_lrint(long double __x) {return lrintl(__x);}

#undef lrint
#define lrint(__x) __tg_lrint(__tg_promote1((__x))(__x))

// lround

static long
    _TG_ATTRS
    __tg_lround(float __x) {return lroundf(__x);}

static long
    _TG_ATTRS
    __tg_lround(double __x) {return lround(__x);}

static long
    _TG_ATTRS
    __tg_lround(long double __x) {return lroundl(__x);}

#undef lround
#define lround(__x) __tg_lround(__tg_promote1((__x))(__x))

// nearbyint

static float
    _TG_ATTRS
    __tg_nearbyint(float __x) {return nearbyintf(__x);}

static double
    _TG_ATTRS
    __tg_nearbyint(double __x) {return nearbyint(__x);}

static long double
    _TG_ATTRS
    __tg_nearbyint(long double __x) {return nearbyintl(__x);}

#undef nearbyint
#define nearbyint(__x) __tg_nearbyint(__tg_promote1((__x))(__x))

// nextafter

static float
    _TG_ATTRS
    __tg_nextafter(float __x, float __y) {return nextafterf(__x, __y);}

static double
    _TG_ATTRS
    __tg_nextafter(double __x, double __y) {return nextafter(__x, __y);}

static long double
    _TG_ATTRS
    __tg_nextafter(long double __x, long double __y) {return nextafterl(__x, __y);}

#undef nextafter
#define nextafter(__x, __y) __tg_nextafter(__tg_promote2((__x), (__y))(__x), \\
                                           __tg_promote2((__x), (__y))(__y))

// nexttoward

static float
    _TG_ATTRS
    __tg_nexttoward(float __x, long double __y) {return nexttowardf(__x, __y);}

static double
    _TG_ATTRS
    __tg_nexttoward(double __x, long double __y) {return nexttoward(__x, __y);}

static long double
    _TG_ATTRS
    __tg_nexttoward(long double __x, long double __y) {return nexttowardl(__x, __y);}

#undef nexttoward
#define nexttoward(__x, __y) __tg_nexttoward(__tg_promote1((__x))(__x), (__y))

// remainder

static float
    _TG_ATTRS
    __tg_remainder(float __x, float __y) {return remainderf(__x, __y);}

static double
    _TG_ATTRS
    __tg_remainder(double __x, double __y) {return remainder(__x, __y);}

static long double
    _TG_ATTRS
    __tg_remainder(long double __x, long double __y) {return remainderl(__x, __y);}

#undef remainder
#define remainder(__x, __y) __tg_remainder(__tg_promote2((__x), (__y))(__x), \\
                                           __tg_promote2((__x), (__y))(__y))

// remquo

static float
    _TG_ATTRS
    __tg_remquo(float __x, float __y, int* __z)
    {return remquof(__x, __y, __z);}

static double
    _TG_ATTRS
    __tg_remquo(double __x, double __y, int* __z)
    {return remquo(__x, __y, __z);}

static long double
    _TG_ATTRS
    __tg_remquo(long double __x,long double __y, int* __z)
    {return remquol(__x, __y, __z);}

#undef remquo
#define remquo(__x, __y, __z)                         \\
        __tg_remquo(__tg_promote2((__x), (__y))(__x), \\
                    __tg_promote2((__x), (__y))(__y), \\
                    (__z))

// rint

static float
    _TG_ATTRS
    __tg_rint(float __x) {return rintf(__x);}

static double
    _TG_ATTRS
    __tg_rint(double __x) {return rint(__x);}

static long double
    _TG_ATTRS
    __tg_rint(long double __x) {return rintl(__x);}

#undef rint
#define rint(__x) __tg_rint(__tg_promote1((__x))(__x))

// round

static float
    _TG_ATTRS
    __tg_round(float __x) {return roundf(__x);}

static double
    _TG_ATTRS
    __tg_round(double __x) {return round(__x);}

static long double
    _TG_ATTRS
    __tg_round(long double __x) {return roundl(__x);}

#undef round
#define round(__x) __tg_round(__tg_promote1((__x))(__x))

// scalbn

static float
    _TG_ATTRS
    __tg_scalbn(float __x, int __y) {return scalbnf(__x, __y);}

static double
    _TG_ATTRS
    __tg_scalbn(double __x, int __y) {return scalbn(__x, __y);}

static long double
    _TG_ATTRS
    __tg_scalbn(long double __x, int __y) {return scalbnl(__x, __y);}

#undef scalbn
#define scalbn(__x, __y) __tg_scalbn(__tg_promote1((__x))(__x), __y)

// scalbln

static float
    _TG_ATTRS
    __tg_scalbln(float __x, long __y) {return scalblnf(__x, __y);}

static double
    _TG_ATTRS
    __tg_scalbln(double __x, long __y) {return scalbln(__x, __y);}

static long double
    _TG_ATTRS
    __tg_scalbln(long double __x, long __y) {return scalblnl(__x, __y);}

#undef scalbln
#define scalbln(__x, __y) __tg_scalbln(__tg_promote1((__x))(__x), __y)

// tgamma

static float
    _TG_ATTRS
    __tg_tgamma(float __x) {return tgammaf(__x);}

static double
    _TG_ATTRS
    __tg_tgamma(double __x) {return tgamma(__x);}

static long double
    _TG_ATTRS
    __tg_tgamma(long double __x) {return tgammal(__x);}

#undef tgamma
#define tgamma(__x) __tg_tgamma(__tg_promote1((__x))(__x))

// trunc

static float
    _TG_ATTRS
    __tg_trunc(float __x) {return truncf(__x);}

static double
    _TG_ATTRS
    __tg_trunc(double __x) {return trunc(__x);}

static long double
    _TG_ATTRS
    __tg_trunc(long double __x) {return truncl(__x);}

#undef trunc
#define trunc(__x) __tg_trunc(__tg_promote1((__x))(__x))

// carg

static float
    _TG_ATTRS
    __tg_carg(float __x) {return atan2f(0.F, __x);}

static double
    _TG_ATTRS
    __tg_carg(double __x) {return atan2(0., __x);}

static long double
    _TG_ATTRS
    __tg_carg(long double __x) {return atan2l(0.L, __x);}

static float
    _TG_ATTRS
    __tg_carg(float _Complex __x) {return cargf(__x);}

static double
    _TG_ATTRS
    __tg_carg(double _Complex __x) {return carg(__x);}

static long double
    _TG_ATTRS
    __tg_carg(long double _Complex __x) {return cargl(__x);}

#undef carg
#define carg(__x) __tg_carg(__tg_promote1((__x))(__x))

// cimag

static float
    _TG_ATTRS
    __tg_cimag(float __x) {return 0;}

static double
    _TG_ATTRS
    __tg_cimag(double __x) {return 0;}

static long double
    _TG_ATTRS
    __tg_cimag(long double __x) {return 0;}

static float
    _TG_ATTRS
    __tg_cimag(float _Complex __x) {return cimagf(__x);}

static double
    _TG_ATTRS
    __tg_cimag(double _Complex __x) {return cimag(__x);}

static long double
    _TG_ATTRS
    __tg_cimag(long double _Complex __x) {return cimagl(__x);}

#undef cimag
#define cimag(__x) __tg_cimag(__tg_promote1((__x))(__x))

// conj

static float _Complex
    _TG_ATTRS
    __tg_conj(float __x) {return __x;}

static double _Complex
    _TG_ATTRS
    __tg_conj(double __x) {return __x;}

static long double _Complex
    _TG_ATTRS
    __tg_conj(long double __x) {return __x;}

static float _Complex
    _TG_ATTRS
    __tg_conj(float _Complex __x) {return conjf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_conj(double _Complex __x) {return conj(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_conj(long double _Complex __x) {return conjl(__x);}

#undef conj
#define conj(__x) __tg_conj(__tg_promote1((__x))(__x))

// cproj

static float _Complex
    _TG_ATTRS
    __tg_cproj(float __x) {return cprojf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_cproj(double __x) {return cproj(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_cproj(long double __x) {return cprojl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_cproj(float _Complex __x) {return cprojf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_cproj(double _Complex __x) {return cproj(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_cproj(long double _Complex __x) {return cprojl(__x);}

#undef cproj
#define cproj(__x) __tg_cproj(__tg_promote1((__x))(__x))

// creal

static float
    _TG_ATTRS
    __tg_creal(float __x) {return __x;}

static double
    _TG_ATTRS
    __tg_creal(double __x) {return __x;}

static long double
    _TG_ATTRS
    __tg_creal(long double __x) {return __x;}

static float
    _TG_ATTRS
    __tg_creal(float _Complex __x) {return crealf(__x);}

static double
    _TG_ATTRS
    __tg_creal(double _Complex __x) {return creal(__x);}

static long double
    _TG_ATTRS
    __tg_creal(long double _Complex __x) {return creall(__x);}

#undef creal
#define creal(__x) __tg_creal(__tg_promote1((__x))(__x))

#undef _TG_ATTRSp
#undef _TG_ATTRS

#endif /* __cplusplus */
#endif /* __has_include_next */
#endif /* __CLANG_TGMATH_H */
`,"unwind.h":`/*===---- unwind.h - Stack unwinding ----------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/* See "Data Definitions for libgcc_s" in the Linux Standard Base.*/

#ifndef __CLANG_UNWIND_H
#define __CLANG_UNWIND_H

#if defined(__APPLE__) && __has_include_next(<unwind.h>)
/* Darwin (from 11.x on) provide an unwind.h. If that's available,
 * use it. libunwind wraps some of its definitions in #ifdef _GNU_SOURCE,
 * so define that around the include.*/
# ifndef _GNU_SOURCE
#  define _SHOULD_UNDEFINE_GNU_SOURCE
#  define _GNU_SOURCE
# endif
// libunwind's unwind.h reflects the current visibility.  However, Mozilla
// builds with -fvisibility=hidden and relies on gcc's unwind.h to reset the
// visibility to default and export its contents.  gcc also allows users to
// override its override by #defining HIDE_EXPORTS (but note, this only obeys
// the user's -fvisibility setting; it doesn't hide any exports on its own).  We
// imitate gcc's header here:
# ifdef HIDE_EXPORTS
#  include_next <unwind.h>
# else
#  pragma GCC visibility push(default)
#  include_next <unwind.h>
#  pragma GCC visibility pop
# endif
# ifdef _SHOULD_UNDEFINE_GNU_SOURCE
#  undef _GNU_SOURCE
#  undef _SHOULD_UNDEFINE_GNU_SOURCE
# endif
#else

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/* It is a bit strange for a header to play with the visibility of the
   symbols it declares, but this matches gcc's behavior and some programs
   depend on it */
#ifndef HIDE_EXPORTS
#pragma GCC visibility push(default)
#endif

typedef uintptr_t _Unwind_Word __attribute__((__mode__(__unwind_word__)));
typedef intptr_t _Unwind_Sword __attribute__((__mode__(__unwind_word__)));
typedef uintptr_t _Unwind_Ptr;
typedef uintptr_t _Unwind_Internal_Ptr;
typedef uint64_t _Unwind_Exception_Class;

typedef intptr_t _sleb128_t;
typedef uintptr_t _uleb128_t;

struct _Unwind_Context;
#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) || \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
struct _Unwind_Control_Block;
typedef struct _Unwind_Control_Block _Unwind_Control_Block;
#define _Unwind_Exception _Unwind_Control_Block /* Alias */
#else
struct _Unwind_Exception;
typedef struct _Unwind_Exception _Unwind_Exception;
#endif
typedef enum {
  _URC_NO_REASON = 0,
#if defined(__arm__) && !defined(__USING_SJLJ_EXCEPTIONS__) && \\
    !defined(__ARM_DWARF_EH__) && !defined(__SEH__)
  _URC_OK = 0, /* used by ARM EHABI */
#endif
  _URC_FOREIGN_EXCEPTION_CAUGHT = 1,

  _URC_FATAL_PHASE2_ERROR = 2,
  _URC_FATAL_PHASE1_ERROR = 3,
  _URC_NORMAL_STOP = 4,

  _URC_END_OF_STACK = 5,
  _URC_HANDLER_FOUND = 6,
  _URC_INSTALL_CONTEXT = 7,
  _URC_CONTINUE_UNWIND = 8,
#if defined(__arm__) && !defined(__USING_SJLJ_EXCEPTIONS__) && \\
    !defined(__ARM_DWARF_EH__) && !defined(__SEH__)
  _URC_FAILURE = 9 /* used by ARM EHABI */
#endif
} _Unwind_Reason_Code;

typedef enum {
  _UA_SEARCH_PHASE = 1,
  _UA_CLEANUP_PHASE = 2,

  _UA_HANDLER_FRAME = 4,
  _UA_FORCE_UNWIND = 8,
  _UA_END_OF_STACK = 16 /* gcc extension to C++ ABI */
} _Unwind_Action;

typedef void (*_Unwind_Exception_Cleanup_Fn)(_Unwind_Reason_Code,
                                             _Unwind_Exception *);

#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) || \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
typedef struct _Unwind_Control_Block _Unwind_Control_Block;
typedef uint32_t _Unwind_EHT_Header;

struct _Unwind_Control_Block {
  uint64_t exception_class;
  void (*exception_cleanup)(_Unwind_Reason_Code, _Unwind_Control_Block *);
  /* unwinder cache (private fields for the unwinder's use) */
  struct {
    uint32_t reserved1; /* forced unwind stop function, 0 if not forced */
    uint32_t reserved2; /* personality routine */
    uint32_t reserved3; /* callsite */
    uint32_t reserved4; /* forced unwind stop argument */
    uint32_t reserved5;
  } unwinder_cache;
  /* propagation barrier cache (valid after phase 1) */
  struct {
    uint32_t sp;
    uint32_t bitpattern[5];
  } barrier_cache;
  /* cleanup cache (preserved over cleanup) */
  struct {
    uint32_t bitpattern[4];
  } cleanup_cache;
  /* personality cache (for personality's benefit) */
  struct {
    uint32_t fnstart;         /* function start address */
    _Unwind_EHT_Header *ehtp; /* pointer to EHT entry header word */
    uint32_t additional;      /* additional data */
    uint32_t reserved1;
  } pr_cache;
  long long int : 0; /* force alignment of next item to 8-byte boundary */
} __attribute__((__aligned__(8)));
#else
struct _Unwind_Exception {
  _Unwind_Exception_Class exception_class;
  _Unwind_Exception_Cleanup_Fn exception_cleanup;
#if !defined (__USING_SJLJ_EXCEPTIONS__) && defined (__SEH__)
  _Unwind_Word private_[6];
#else
  _Unwind_Word private_1;
  _Unwind_Word private_2;
#endif
  /* The Itanium ABI requires that _Unwind_Exception objects are "double-word
   * aligned".  GCC has interpreted this to mean "use the maximum useful
   * alignment for the target"; so do we. */
} __attribute__((__aligned__));
#endif

typedef _Unwind_Reason_Code (*_Unwind_Stop_Fn)(int, _Unwind_Action,
                                               _Unwind_Exception_Class,
                                               _Unwind_Exception *,
                                               struct _Unwind_Context *,
                                               void *);

typedef _Unwind_Reason_Code (*_Unwind_Personality_Fn)(int, _Unwind_Action,
                                                      _Unwind_Exception_Class,
                                                      _Unwind_Exception *,
                                                      struct _Unwind_Context *);
typedef _Unwind_Personality_Fn __personality_routine;

typedef _Unwind_Reason_Code (*_Unwind_Trace_Fn)(struct _Unwind_Context *,
                                                void *);

#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) ||                \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
typedef enum {
  _UVRSC_CORE = 0,        /* integer register */
  _UVRSC_VFP = 1,         /* vfp */
  _UVRSC_WMMXD = 3,       /* Intel WMMX data register */
  _UVRSC_WMMXC = 4,       /* Intel WMMX control register */
  _UVRSC_PSEUDO = 5       /* Special purpose pseudo register */
} _Unwind_VRS_RegClass;

typedef enum {
  _UVRSD_UINT32 = 0,
  _UVRSD_VFPX = 1,
  _UVRSD_UINT64 = 3,
  _UVRSD_FLOAT = 4,
  _UVRSD_DOUBLE = 5
} _Unwind_VRS_DataRepresentation;

typedef enum {
  _UVRSR_OK = 0,
  _UVRSR_NOT_IMPLEMENTED = 1,
  _UVRSR_FAILED = 2
} _Unwind_VRS_Result;

typedef uint32_t _Unwind_State;
#define _US_VIRTUAL_UNWIND_FRAME  ((_Unwind_State)0)
#define _US_UNWIND_FRAME_STARTING ((_Unwind_State)1)
#define _US_UNWIND_FRAME_RESUME   ((_Unwind_State)2)
#define _US_ACTION_MASK           ((_Unwind_State)3)
#define _US_FORCE_UNWIND          ((_Unwind_State)8)

_Unwind_VRS_Result _Unwind_VRS_Get(struct _Unwind_Context *__context,
  _Unwind_VRS_RegClass __regclass,
  uint32_t __regno,
  _Unwind_VRS_DataRepresentation __representation,
  void *__valuep);

_Unwind_VRS_Result _Unwind_VRS_Set(struct _Unwind_Context *__context,
  _Unwind_VRS_RegClass __regclass,
  uint32_t __regno,
  _Unwind_VRS_DataRepresentation __representation,
  void *__valuep);

static __inline__
_Unwind_Word _Unwind_GetGR(struct _Unwind_Context *__context, int __index) {
  _Unwind_Word __value;
  _Unwind_VRS_Get(__context, _UVRSC_CORE, __index, _UVRSD_UINT32, &__value);
  return __value;
}

static __inline__
void _Unwind_SetGR(struct _Unwind_Context *__context, int __index,
                   _Unwind_Word __value) {
  _Unwind_VRS_Set(__context, _UVRSC_CORE, __index, _UVRSD_UINT32, &__value);
}

static __inline__
_Unwind_Word _Unwind_GetIP(struct _Unwind_Context *__context) {
  _Unwind_Word __ip = _Unwind_GetGR(__context, 15);
  return __ip & ~(_Unwind_Word)(0x1); /* Remove thumb mode bit. */
}

static __inline__
void _Unwind_SetIP(struct _Unwind_Context *__context, _Unwind_Word __value) {
  _Unwind_Word __thumb_mode_bit = _Unwind_GetGR(__context, 15) & 0x1;
  _Unwind_SetGR(__context, 15, __value | __thumb_mode_bit);
}
#else
_Unwind_Word _Unwind_GetGR(struct _Unwind_Context *, int);
void _Unwind_SetGR(struct _Unwind_Context *, int, _Unwind_Word);

_Unwind_Word _Unwind_GetIP(struct _Unwind_Context *);
void _Unwind_SetIP(struct _Unwind_Context *, _Unwind_Word);
#endif


_Unwind_Word _Unwind_GetIPInfo(struct _Unwind_Context *, int *);

_Unwind_Word _Unwind_GetCFA(struct _Unwind_Context *);

_Unwind_Word _Unwind_GetBSP(struct _Unwind_Context *);

void *_Unwind_GetLanguageSpecificData(struct _Unwind_Context *);

_Unwind_Ptr _Unwind_GetRegionStart(struct _Unwind_Context *);

/* DWARF EH functions; currently not available on Darwin/ARM */
#if !defined(__APPLE__) || !defined(__arm__)
_Unwind_Reason_Code _Unwind_RaiseException(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_ForcedUnwind(_Unwind_Exception *, _Unwind_Stop_Fn,
                                         void *);
void _Unwind_DeleteException(_Unwind_Exception *);
void _Unwind_Resume(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_Resume_or_Rethrow(_Unwind_Exception *);

#endif

_Unwind_Reason_Code _Unwind_Backtrace(_Unwind_Trace_Fn, void *);

/* setjmp(3)/longjmp(3) stuff */
typedef struct SjLj_Function_Context *_Unwind_FunctionContext_t;

void _Unwind_SjLj_Register(_Unwind_FunctionContext_t);
void _Unwind_SjLj_Unregister(_Unwind_FunctionContext_t);
_Unwind_Reason_Code _Unwind_SjLj_RaiseException(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_SjLj_ForcedUnwind(_Unwind_Exception *,
                                              _Unwind_Stop_Fn, void *);
void _Unwind_SjLj_Resume(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_SjLj_Resume_or_Rethrow(_Unwind_Exception *);

void *_Unwind_FindEnclosingFunction(void *);

#ifdef __APPLE__

_Unwind_Ptr _Unwind_GetDataRelBase(struct _Unwind_Context *)
    __attribute__((__unavailable__));
_Unwind_Ptr _Unwind_GetTextRelBase(struct _Unwind_Context *)
    __attribute__((__unavailable__));

/* Darwin-specific functions */
void __register_frame(const void *);
void __deregister_frame(const void *);

struct dwarf_eh_bases {
  uintptr_t tbase;
  uintptr_t dbase;
  uintptr_t func;
};
void *_Unwind_Find_FDE(const void *, struct dwarf_eh_bases *);

void __register_frame_info_bases(const void *, void *, void *, void *)
  __attribute__((__unavailable__));
void __register_frame_info(const void *, void *) __attribute__((__unavailable__));
void __register_frame_info_table_bases(const void *, void*, void *, void *)
  __attribute__((__unavailable__));
void __register_frame_info_table(const void *, void *)
  __attribute__((__unavailable__));
void __register_frame_table(const void *) __attribute__((__unavailable__));
void __deregister_frame_info(const void *) __attribute__((__unavailable__));
void __deregister_frame_info_bases(const void *)__attribute__((__unavailable__));

#else

_Unwind_Ptr _Unwind_GetDataRelBase(struct _Unwind_Context *);
_Unwind_Ptr _Unwind_GetTextRelBase(struct _Unwind_Context *);

#endif


#ifndef HIDE_EXPORTS
#pragma GCC visibility pop
#endif

#ifdef __cplusplus
}
#endif

#endif

#endif /* __CLANG_UNWIND_H */
`,"varargs.h":`/*===---- varargs.h - Variable argument handling -------------------------------------===
*
* Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
* See https://llvm.org/LICENSE.txt for license information.
* SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
*
*===-----------------------------------------------------------------------===
*/
#ifndef __VARARGS_H
#define __VARARGS_H
#if defined(__MVS__) && __has_include_next(<varargs.h>)
#include_next <varargs.h>
#else
#error "Please use <stdarg.h> instead of <varargs.h>"
#endif /* __MVS__ */
#endif
`});var ha=Object.freeze({name:"clang",version:"22.1.8",revision:"ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"}),Mm="/lib/clang/22";function Ls(n,_,e){if(_?.name!==ha.name||_.version!==ha.version||_.revision!==ha.revision||e!==Mm)return!1;let t=new TextDecoder("utf-8",{fatal:!0}),a=[];for(let[s,o]of Object.entries(Rs)){let l=`${e}/include/${s}`;try{let m=n.readFile(l);if(m!==null){if(t.decode(m)!==o)throw new Error(`Clang ${_.version} resource header differs from its pinned source: ${s}`)}else a.push([l,o])}catch(m){throw new Error(`Unable to inspect Clang ${_.version} resource header ${s}: ${m instanceof Error?m.message:String(m)}`,{cause:m})}}if(a.length)try{n.mkdirTree(`${e}/include`)}catch(s){throw new Error(`Unable to prepare Clang ${_.version} resource header directory: ${s instanceof Error?s.message:String(s)}`,{cause:s})}let r=new TextEncoder;for(let[s,o]of a)try{n.writeFile(s,r.encode(o))}catch(l){throw new Error(`Unable to install Clang ${_.version} resource header ${s.slice(s.lastIndexOf("/")+1)}: ${l instanceof Error?l.message:String(l)}`,{cause:l})}return!0}var r2=Object.freeze({name:"emscripten",version:"6.0.0",revision:"afa15e0c56d1292e073c2c91bafc1d5e0cdf0dd3"}),s2=Object.freeze({name:"clang",version:"22.1.8",revision:"ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"}),Cs=Object.freeze(["-D__SSE__=1","-D__SSE2__=1","-D__SSE3__=1","-D__SSSE3__=1","-D__SSE4_1__=1","-D__SSE4_2__=1","-D__AVX__=1","-D__AVX2__=1"]),Ms=Object.freeze({"immintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_immintrin_h__
#define __emscripten_immintrin_h__

#ifdef __SSE__
#include <xmmintrin.h>
#endif

#ifdef __SSE2__
#include <emmintrin.h>
#endif

#ifdef __SSE3__
#include <pmmintrin.h>
#endif

#ifdef __SSSE3__
#include <tmmintrin.h>
#endif

#ifdef __SSE4_1__
#include <smmintrin.h>
#endif

#ifdef __SSE4_2__
#include <nmmintrin.h>
#endif

#ifdef __AVX__
#include <avxintrin.h>
#endif

#ifdef __AVX2__
#include <avx2intrin.h>
#endif

#endif /* __emscripten_immintrin_h__ */
`,"xmmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_xmmintrin_h__
#define __emscripten_xmmintrin_h__

#include <wasm_simd128.h>

#include <limits.h>
#include <math.h>
#include <string.h>

#ifndef __SSE__
#error "SSE instruction set not enabled"
#endif

#ifdef WASM_SIMD_COMPAT_SLOW
#define DIAGNOSE_SLOW diagnose_if(1, "Instruction emulated via slow path.", "warning")
#else
#define DIAGNOSE_SLOW
#endif

// Emscripten SIMD support doesn't support MMX/float32x2/__m64.
// However, we support loading and storing 2-vectors, so
// recognize the type at least.
typedef float __m64 __attribute__((__vector_size__(8), __aligned__(8)));
typedef __f32x4 __m128;
typedef v128_t __m128i;

#define __f32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  ((v128_t)(__builtin_shufflevector((__f32x4)(__a), (__f32x4)(__b), __c0,   \\
                                    __c1, __c2, __c3)))

// This is defined as a macro because __builtin_shufflevector requires its
// mask argument to be a compile-time constant.
#define _mm_shuffle_ps(__a, __b, __mask) __extension__ ({ \\
  ((__m128)__f32x4_shuffle(__a, __b, \\
                           (((__mask) >> 0) & 0x3) + 0, \\
                           (((__mask) >> 2) & 0x3) + 0, \\
                           (((__mask) >> 4) & 0x3) + 4, \\
                           (((__mask) >> 6) & 0x3) + 4)); })

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ps(float __z, float __y, float __x, float __w)
{
  return (__m128)wasm_f32x4_make(__w, __x, __y, __z);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_setr_ps(float __z, float __y, float __x, float __w)
{
  return (__m128)wasm_f32x4_make(__z, __y, __x, __w);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ss(float __w)
{
  return (__m128)wasm_f32x4_make(__w, 0, 0, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ps1(float __w)
{
  return (__m128)wasm_f32x4_splat(__w);
}

#define _mm_set1_ps _mm_set_ps1

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_setzero_ps(void)
{
  return (__m128)wasm_f32x4_const(0.f, 0.f, 0.f, 0.f);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_load_ps(const float *__p)
{
  return *(__m128*)__p;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_loadl_pi(__m128 __a, const void /*__m64*/ *__p)
{
  return (__m128)wasm_v128_load64_lane(__p, (v128_t)__a, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_loadh_pi(__m128 __a, const void /*__m64*/ *__p)
{
  return (__m128)wasm_v128_load64_lane(__p, (v128_t)__a, 1);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_loadr_ps(const float *__p)
{
  __m128 __v = _mm_load_ps(__p);
  return (__m128)__f32x4_shuffle(__v, __v, 3, 2, 1, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_loadu_ps(const float *__p)
{
  return (__m128)wasm_v128_load(__p);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_load_ps1(const float *__p)
{
  return (__m128)wasm_v32x4_load_splat(__p);
}
#define _mm_load1_ps _mm_load_ps1

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_load_ss(const float *__p)
{
  return (__m128)wasm_v128_load32_zero(__p);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_storel_pi(__m64 *__p, __m128 __a)
{
  wasm_v128_store64_lane((void*)__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_storeh_pi(__m64 *__p, __m128 __a)
{
  wasm_v128_store64_lane((void*)__p, (v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ps(float *__p, __m128 __a)
{
  *(__m128 *)__p = __a;
}
// No NTA cache hint available.
#define _mm_stream_ps _mm_store_ps

#define _MM_HINT_T0 3
#define _MM_HINT_T1 2
#define _MM_HINT_T2 1
#define _MM_HINT_NTA 0
// No prefetch available, dummy it out.
static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_prefetch(const void *__p, int __i)
{
  ((void)__p);
  ((void)__i);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_sfence(void)
{
  // Wasm/SharedArrayBuffer memory model is sequentially consistent.
  // Perhaps a future version of the spec can provide a related fence.
  __sync_synchronize();
}

#define _MM_SHUFFLE(w, z, y, x) (((w) << 6) | ((z) << 4) | ((y) << 2) | (x))

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storer_ps(float *__p, __m128 __a)
{
  _mm_store_ps(__p, _mm_shuffle_ps(__a, __a, _MM_SHUFFLE(0, 1, 2, 3)));
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ps1(float *__p, __m128 __a)
{
  _mm_store_ps(__p, _mm_shuffle_ps(__a, __a, _MM_SHUFFLE(0, 0, 0, 0)));
}
#define _mm_store1_ps _mm_store_ps1

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ss(float *__p, __m128 __a)
{
  wasm_v128_store32_lane((void*)__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_ps(float *__p, __m128 __a)
{
  struct __unaligned {
    __m128 __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __unaligned *)__p)->__v = __a;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_movemask_ps(__m128 __a)
{
  return (int)wasm_i32x4_bitmask((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_move_ss(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 4, 1, 2, 3);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_add_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_add_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_add_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sub_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sub_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_sub_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_mul_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_mul((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_mul_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_mul_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_div_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_div((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_div_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_div_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_min_ps(__m128 __a, __m128 __b)
{
//  return (__m128)wasm_f32x4_pmin((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f32x4_lt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_min_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_min_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_max_ps(__m128 __a, __m128 __b)
{
//  return (__m128)wasm_f32x4_pmax((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f32x4_gt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_max_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_max_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_rcp_ps(__m128 __a)
{
    return (__m128)wasm_f32x4_div((v128_t)_mm_set1_ps(1.0f), (v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_rcp_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_rcp_ps(__a));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_sqrt((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_sqrt_ps(__a));
}

#define _mm_rsqrt_ps(__a) _mm_rcp_ps(_mm_sqrt_ps((__a)))

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_rsqrt_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_rsqrt_ps(__a));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 2, 6, 3, 7);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 0, 4, 1, 5);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_movehl_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 6, 7, 2, 3);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_movelh_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 0, 1, 4, 5);
}

#define _MM_TRANSPOSE4_PS(row0, row1, row2, row3) \\
  do { \\
    __m128 __row0 = (row0); \\
    __m128 __row1 = (row1); \\
    __m128 __row2 = (row2); \\
    __m128 __row3 = (row3); \\
    __m128 __tmp0 = _mm_unpacklo_ps(__row0, __row1); \\
    __m128 __tmp1 = _mm_unpackhi_ps(__row0, __row1); \\
    __m128 __tmp2 = _mm_unpacklo_ps(__row2, __row3); \\
    __m128 __tmp3 = _mm_unpackhi_ps(__row2, __row3); \\
    (row0) = _mm_movelh_ps(__tmp0, __tmp2); \\
    (row1) = _mm_movehl_ps(__tmp2, __tmp0); \\
    (row2) = _mm_movelh_ps(__tmp1, __tmp3); \\
    (row3) = _mm_movehl_ps(__tmp3, __tmp1); \\
  } while (0)

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmplt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmple_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_le((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmple_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmple_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpeq_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_ge((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpgt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpord_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_and(wasm_f32x4_eq((v128_t)__a, (v128_t)__a),
                               wasm_f32x4_eq((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpord_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpord_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpunord_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_or(wasm_f32x4_ne((v128_t)__a, (v128_t)__a),
                              wasm_f32x4_ne((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpunord_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpunord_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_and_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_and((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_andnot_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_andnot((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_or_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_or((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_xor_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_xor((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_ne((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpneq_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmpge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmpgt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpngt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmple_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnle_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmplt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnlt_ps(__a, __b));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comieq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) == wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comige_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) >= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comigt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) > wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comile_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) <= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comilt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) < wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comineq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) != wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomieq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) == wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomige_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) >= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomigt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) > wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomile_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) <= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomilt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) < wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomineq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) != wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtsi32_ss(__m128 __a, int __b)
{
  __f32x4 __v = (__f32x4)__a;
  __v[0] = (float)__b;
  return (__m128)__v;
}
#define _mm_cvt_si2ss _mm_cvtsi32_ss

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cvtss_si32(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabsf(e) < 2.f))
    return lrint(e);
  else
    return (int)0x80000000;
}
#define _mm_cvt_ss2si _mm_cvtss_si32

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cvttss_si32(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabsf(e) < 2.f))
    return (int)e;
  else
    return (int)0x80000000;
}
#define _mm_cvtt_ss2si _mm_cvttss_si32

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtsi64_ss(__m128 __a, long long __b)
{
  __f32x4 __v = (__f32x4)__a;
  __v[0] = (float)__b;
  return (__m128)__v;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtss_si64(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  long long x = llrintf(e);
  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabsf(e) < 2.f))
    return x;
  else
    return 0x8000000000000000LL;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvttss_si64(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  long long x = llrintf(e);
  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabsf(e) < 2.f))
    return (long long)e;
  else
    return 0x8000000000000000LL;
}

static __inline__ float __attribute__((__always_inline__, __nodebug__))
_mm_cvtss_f32(__m128 __a)
{
  return (float)((__f32x4)__a)[0];
}

#define _mm_malloc(__size, __align) memalign((__align), (__size))
#define _mm_free free

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_undefined()
{
  __m128 val;
  return val;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_undefined_ps()
{
  __m128 val;
  return val;
}

#define _MM_EXCEPT_MASK       0x003f
#define _MM_EXCEPT_INVALID    0x0001
#define _MM_EXCEPT_DENORM     0x0002
#define _MM_EXCEPT_DIV_ZERO   0x0004
#define _MM_EXCEPT_OVERFLOW   0x0008
#define _MM_EXCEPT_UNDERFLOW  0x0010
#define _MM_EXCEPT_INEXACT    0x0020

#define _MM_MASK_MASK         0x1f80
#define _MM_MASK_INVALID      0x0080
#define _MM_MASK_DENORM       0x0100
#define _MM_MASK_DIV_ZERO     0x0200
#define _MM_MASK_OVERFLOW     0x0400
#define _MM_MASK_UNDERFLOW    0x0800
#define _MM_MASK_INEXACT      0x1000

#define _MM_ROUND_MASK        0x6000
#define _MM_ROUND_NEAREST     0x0000
#define _MM_ROUND_DOWN        0x2000
#define _MM_ROUND_UP          0x4000
#define _MM_ROUND_TOWARD_ZERO 0x6000

#define _MM_FLUSH_ZERO_MASK   0x8000
#define _MM_FLUSH_ZERO_ON     0x8000
#define _MM_FLUSH_ZERO_OFF    0x0000

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_getcsr()
{
  return _MM_MASK_INEXACT | _MM_MASK_DENORM | _MM_MASK_DIV_ZERO | _MM_MASK_OVERFLOW | _MM_MASK_UNDERFLOW | _MM_MASK_INVALID
    | _MM_ROUND_NEAREST | _MM_FLUSH_ZERO_OFF;
}

#define _MM_GET_EXCEPTION_STATE() (_mm_getcsr() & _MM_EXCEPT_MASK)
#define _MM_GET_EXCEPTION_MASK() (_mm_getcsr() & _MM_MASK_MASK)
#define _MM_GET_ROUNDING_MODE() (_mm_getcsr() & _MM_ROUND_MASK)
#define _MM_GET_FLUSH_ZERO_MODE() (_mm_getcsr() & _MM_FLUSH_ZERO_MASK)

// Unavailable functions:
// void _MM_SET_EXCEPTION_STATE(unsigned int __a);
// void _MM_SET_EXCEPTION_MASK(unsigned int __a);
// void _MM_GET_ROUNDING_MODE(unsigned int __a);
// void _MM_GET_FLUSH_ZERO_MODE(unsigned int __a);

#endif /* __emscripten_xmmintrin_h__ */
`,"emmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_emmintrin_h__
#define __emscripten_emmintrin_h__

#ifndef __SSE2__
#error "SSE2 instruction set not enabled"
#endif

#include <xmmintrin.h>

// Alias different (functionally) equivalent intrinsics.
#define _mm_set_epi64x _mm_set_epi64
#define _mm_cvtsd_si64x _mm_cvtsd_si64
#define _mm_cvtsi128_si64x _mm_cvtsi128_si64
#define _mm_cvtsi64x_sd _mm_cvtsi64_sd
#define _mm_cvtsi64x_si128 _mm_cvtsi64_si128
#define _mm_cvttsd_si64x _mm_cvttsd_si64
#define _mm_store_pd1 _mm_store1_pd

typedef __f64x2 __m128d;

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_move_sd(__m128d __a, __m128d __b)
{
  return (__m128d){ __b[0], __a[1] };
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_add_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_add_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_add_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_sub_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_sub_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_sub_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_mul_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_mul((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_mul_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_mul_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_div_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_div((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_div_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_div_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_pd(__m128d __a)
{
  return (__m128d)wasm_f64x2_sqrt((v128_t)__a);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_sqrt_pd(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_min_pd(__m128d __a, __m128d __b)
{
//  return (__m128d)wasm_f32x4_pmin((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128d)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f64x2_lt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_min_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_min_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_max_pd(__m128d __a, __m128d __b)
{
//  return (__m128)wasm_f32x4_pmax((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128d)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f64x2_gt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_max_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_max_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_and_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_and((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_andnot_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_andnot((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_or_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_or((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_xor_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_xor((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmple_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_le((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_ge((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpord_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_and(wasm_f64x2_eq((v128_t)__a, (v128_t)__a),
                                wasm_f64x2_eq((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpunord_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_or(wasm_f64x2_ne((v128_t)__a, (v128_t)__a),
                               wasm_f64x2_ne((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_ne((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_not((v128_t)_mm_cmplt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_not((v128_t)_mm_cmple_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_not((v128_t)_mm_cmpgt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_not((v128_t)_mm_cmpge_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpeq_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmplt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmple_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmple_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpgt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpge_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpord_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpord_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpunord_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpunord_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpneq_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpnlt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpnle_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpngt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpnge_pd(__a, __b));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comieq_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) == wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comilt_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) < wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comile_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) <= wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comigt_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) > wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comige_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) >= wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comineq_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) != wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomieq_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) == wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomilt_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) < wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomile_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) <= wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomigt_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) > wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomige_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) >= wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomineq_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) != wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cvtpd_ps(__m128d __a)
{
  return (__m128)wasm_f32x4_demote_f64x2_zero((v128_t)__a);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtps_pd(__m128 __a)
{
  return (__m128d)wasm_f64x2_promote_low_f32x4((v128_t)__a);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi32_pd(__m128i __a)
{
  return (__m128d)wasm_f64x2_convert_low_i32x4((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtpd_epi32(__m128d __a)
{
  // TODO: OPTIMIZE!
  int m[2];
  for(int i = 0; i < 2; ++i)
  {
    double e = __a[i];
    int x = lrint(e);
    if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))
      m[i] = x;
    else
      m[i] = (int)0x80000000;
  }
  return wasm_i32x4_make(m[0], m[1], 0, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_cvtsd_si32(__m128d __a)
{
  // TODO: OPTIMIZE!
  double e = __a[0];
  int x = lrint(e);
  if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))
    return x;
  else
    return (int)0x80000000;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cvtsd_ss(__m128 __a, __m128d __b)
{
  __a[0] = __b[0];
  return __a;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi32_sd(__m128d __a, int __b)
{
  __a[0] = __b;
  return __a;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtss_sd(__m128d __a, __m128 __b)
{
  __a[0] = __b[0];
  return __a;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvttpd_epi32(__m128d __a)
{
  // TODO: OPTIMIZE!
  int m[2];
  for(int i = 0; i < 2; ++i)
  {
    double elem = __a[i];
    if (elem < 2147483648.0 && elem >= -2147483648.0 && (lrint(elem) != 0 || fabs(elem) < 2.0))
      // Use the trapping instruction here since we have explicit bounds checks
      // above.
      m[i] = __builtin_wasm_trunc_s_i32_f64(elem);
    else
      m[i] = (int)0x80000000;
  }
  return wasm_i32x4_make(m[0], m[1], 0, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_cvttsd_si32(__m128d __a)
{
  // TODO: OPTIMIZE!
  double elem = __a[0];
  if (elem < 2147483648.0 && elem >= -2147483648.0 && (lrint(elem) != 0 || fabs(elem) < 2.0))
    // Use the trapping instruction here since we have explicit bounds checks
    // above.
    return __builtin_wasm_trunc_s_i32_f64(elem);
  else
    return (int)0x80000000;
}

static __inline__ double __attribute__((__always_inline__, __nodebug__))
_mm_cvtsd_f64(__m128d __a)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_load_pd(double const *__dp)
{
  return *(__m128d*)__dp;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_load1_pd(double const *__dp)
{
  return (__m128d)wasm_v64x2_load_splat(__dp);
}

#define        _mm_load_pd1(dp)        _mm_load1_pd(dp)

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_loadr_pd(double const *__p)
{
  __m128d __u = *(__m128d*)__p; // aligned load
  return (__m128d)wasm_i64x2_shuffle((v128_t)__u, (v128_t)__u, 1, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_loadu_pd(double const *__dp)
{
  struct __loadu_pd {
    __m128d __v;
  } __attribute__((__packed__, __may_alias__));
  return ((struct __loadu_pd*)__dp)->__v;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_load_sd(double const *__p)
{
  return (__m128d)wasm_v128_load64_zero((const void*)__p);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_loadh_pd(__m128d __a, double const *__dp)
{
  return (__m128d)wasm_v128_load64_lane((const void*)__dp, (v128_t)__a, 1);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_loadl_pd(__m128d __a, double const *__dp)
{
  return (__m128d)wasm_v128_load64_lane((const void*)__dp, (v128_t)__a, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_set_sd(double __w)
{
  return (__m128d)wasm_f64x2_make(__w, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_set1_pd(double __w)
{
  return (__m128d)wasm_f64x2_splat(__w);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_set_pd(double __c1, double __c0)
{
  return (__m128d)wasm_f64x2_make(__c0, __c1);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_setr_pd(double __c0, double __c1)
{
  return (__m128d)wasm_f64x2_make(__c0, __c1);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_setzero_pd(void)
{
  return (__m128d)wasm_f64x2_const(0.0, 0.0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_sd(double *__dp, __m128d __a)
{
  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store1_pd(double *__dp, __m128d __a)
{
  struct __mm_store1_pd_struct {
    double __u[2];
  } __attribute__((__packed__, __may_alias__));
  ((struct __mm_store1_pd_struct*)__dp)->__u[0] = __a[0];
  ((struct __mm_store1_pd_struct*)__dp)->__u[1] = __a[0];
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_pd(double *__dp, __m128d __a)
{
  *(__m128d *)__dp = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_pd(double *__dp, __m128d __a)
{
  struct __unaligned {
    __m128d __v;
  } __attribute__((__packed__, __may_alias__));

  ((struct __unaligned *)__dp)->__v = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storer_pd(double *__p, __m128d __a)
{
  *(__m128d *)__p = (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__a, 1, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeh_pd(double *__dp, __m128d __a)
{
  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storel_pd(double *__dp, __m128d __a)
{
  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_add_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_add_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_add_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_add_epi64(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_adds_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_add_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_adds_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_add_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_adds_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_add_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_adds_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_add_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_avg_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_avgr((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_avg_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_avgr((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_madd_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_dot_i16x8((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_max((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_max((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_min((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_min((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mulhi_epi16(__m128i __a, __m128i __b)
{
  const v128_t lo = wasm_i32x4_extmul_low_i16x8((v128_t)__a, (v128_t)__b);
  const v128_t hi = wasm_i32x4_extmul_high_i16x8((v128_t)__a, (v128_t)__b);
  return (__m128i)wasm_i16x8_shuffle(lo, hi, 1, 3, 5, 7, 9, 11, 13, 15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mulhi_epu16(__m128i __a, __m128i __b)
{
  const v128_t lo = wasm_u32x4_extmul_low_u16x8((v128_t)__a, (v128_t)__b);
  const v128_t hi = wasm_u32x4_extmul_high_u16x8((v128_t)__a, (v128_t)__b);
  return (__m128i)wasm_i16x8_shuffle(lo, hi, 1, 3, 5, 7, 9, 11, 13, 15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mullo_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_mul((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mul_epu32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u64x2_extmul_low_u32x4(
      wasm_v32x4_shuffle((v128_t)__a, (v128_t)__a, 0, 2, 0, 2),
      wasm_v32x4_shuffle((v128_t)__b, (v128_t)__b, 0, 2, 0, 2));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sub_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sub_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sub_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sub_epi64(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_subs_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_sub_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_subs_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_sub_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_subs_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_sub_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_subs_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_sub_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_and_si128(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v128_and((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_andnot_si128(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v128_andnot((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_or_si128(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v128_or((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_xor_si128(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v128_xor((v128_t)__b, (v128_t)__a);
}

#define _mm_slli_si128(__a, __imm) __extension__ ({               \\
  (__m128i)wasm_i8x16_shuffle(_mm_setzero_si128(),                \\
                             (__a),                               \\
                             ((__imm)&0xF0) ? 0 : 16 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 17 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 18 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 19 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 20 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 21 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 22 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 23 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 24 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 25 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 26 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 27 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 28 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 29 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 30 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 31 - ((__imm)&0xF)); })
#define _mm_bslli_si128(__a, __imm) \\
  _mm_slli_si128((__a), (__imm))

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_slli_epi16(__m128i __a, int __count)
{
  return (__m128i)((__count < 16) ? wasm_i16x8_shl((v128_t)__a, __count) : wasm_i16x8_const(0,0,0,0,0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sll_epi16(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 16) ? wasm_i16x8_shl((v128_t)__a, __c) : wasm_i16x8_const(0,0,0,0,0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_slli_epi32(__m128i __a, int __count)
{
  return (__m128i)((__count < 32) ? wasm_i32x4_shl((v128_t)__a, __count) : wasm_i32x4_const(0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sll_epi32(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 32) ? wasm_i32x4_shl((v128_t)__a, __c) : wasm_i32x4_const(0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_slli_epi64(__m128i __a, int __count)
{
  return (__m128i)((__count < 64) ? wasm_i64x2_shl((v128_t)__a, __count) : wasm_i64x2_const(0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sll_epi64(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 64) ? wasm_i64x2_shl((v128_t)__a, __c) : wasm_i64x2_const(0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srai_epi16(__m128i __a, int __count)
{
  __count = __count < 15 ? __count : 15;
  return (__m128i)wasm_i16x8_shr((v128_t)__a, __count);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sra_epi16(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  __c = __c < 15 ? __c : 15;
  return (__m128i)wasm_i16x8_shr((v128_t)__a, __c);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srai_epi32(__m128i __a, int __count)
{
  __count = __count < 31 ? __count : 31;
  return (__m128i)wasm_i32x4_shr((v128_t)__a, __count);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sra_epi32(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  __c = __c < 31 ? __c : 31;
  return (__m128i)wasm_i32x4_shr((v128_t)__a, __c);
}

#define _mm_srli_si128(__a, __imm) __extension__ ({                     \\
  (__m128i)wasm_i8x16_shuffle((__a),                                    \\
                              _mm_setzero_si128(),                      \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 0,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 1,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 2,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 3,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 4,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 5,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 6,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 7,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 8,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 9,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 10, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 11, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 12, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 13, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 14, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 15); })

#define _mm_bsrli_si128(__a, __imm) \\
  _mm_srli_si128((__a), (__imm))

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srli_epi16(__m128i __a, int __count)
{
  return (__m128i)(((unsigned int)__count < 16) ? wasm_u16x8_shr((v128_t)__a, __count) : wasm_i16x8_const(0,0,0,0,0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srl_epi16(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 16) ? wasm_u16x8_shr((v128_t)__a, __c) : wasm_i16x8_const(0,0,0,0,0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srli_epi32(__m128i __a, int __count)
{
  return (__m128i)(((unsigned int)__count < 32) ? wasm_u32x4_shr((v128_t)__a, __count) : wasm_i32x4_const(0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srl_epi32(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 32) ? wasm_u32x4_shr((v128_t)__a, __c) : wasm_i32x4_const(0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srli_epi64(__m128i __a, int __count)
{
  return (__m128i)(((unsigned int)__count < 64) ? wasm_u64x2_shr((v128_t)__a, __count) : wasm_i64x2_const(0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srl_epi64(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 64) ? wasm_u64x2_shr((v128_t)__a, __c) : wasm_i64x2_const(0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi64_sd(__m128d __a, long long __b)
{
  // TODO: optimize
  union {
    double x[2];
    __m128d m;
  } m;
  m.m = __a;
  m.x[0] = (double)__b;
  return m.m;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__))
_mm_cvtsd_si64(__m128d __a)
{
  // TODO: optimize
  double e = __a[0];
  if (isnan(e) || isinf(e)) return 0x8000000000000000LL;
  long long x = llrint(e);
  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabs(e) < 2.f))
    return x;
  else
    return 0x8000000000000000LL;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__))
_mm_cvttsd_si64(__m128d __a)
{
  // TODO: optimize
  double e = __a[0];
  if (isnan(e) || isinf(e) || e > LLONG_MAX || e < LLONG_MIN) return 0x8000000000000000LL;
  long long x = llrint(e);
  if (x != 0 || fabs(e) < 2.f)
    // Use the trapping instruction here since we have explicit bounds checks
    // above
    return __builtin_wasm_trunc_s_i64_f64(e);
  else
    return 0x8000000000000000LL;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi32_ps(__m128i __a)
{
  return (__m128)wasm_f32x4_convert_i32x4(__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtps_epi32(__m128 __a)
{
  // TODO: optimize
  union {
    int x[4];
    __m128i m;
  } u;
  for(int i = 0; i < 4; ++i)
  {
    double e = __a[i];
    int x = lrint(e);
    if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))
      u.x[i] = x;
    else
      u.x[i] = (int)0x80000000;
  }
  return u.m;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvttps_epi32(__m128 __a)
{
  // TODO: optimize
  union {
    int x[4];
    __m128i m;
  } u;
  for(int i = 0; i < 4; ++i)
  {
    float e = __a[i];
    if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabs(e) < 2.0))
      // Use the trapping instruction here since we have explicit bounds checks
      // above.
      u.x[i] = __builtin_wasm_trunc_s_i32_f32(e);
    else
      u.x[i] = (int)0x80000000;
  }
  return u.m;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi32_si128(int __a)
{
  return (__m128i)wasm_i32x4_make(__a, 0, 0, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi64_si128(long long __a)
{
  return (__m128i)wasm_i64x2_make(__a, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi128_si32(__m128i __a)
{
  return wasm_i32x4_extract_lane(__a, 0);
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi128_si64(__m128i __a)
{
  return wasm_i64x2_extract_lane(__a, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_load_si128(__m128i const *__p)
{
  return *__p;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadu_si128(__m128i const *__p)
{
  // UB-free unaligned access copied from wasm_simd128.h
  struct __mm_loadu_si128_struct {
    __m128i __v;
  } __attribute__((__packed__, __may_alias__));
  return ((struct __mm_loadu_si128_struct*)__p)->__v;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadu_si16(void const *__p)
{
  return (__m128i)wasm_v128_load16_lane(__p, wasm_i64x2_const(0, 0), 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadu_si32(void const *__p)
{
  return (__m128i)wasm_v128_load32_zero(__p);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadu_si64(void const *__p)
{
  return (__m128i)wasm_v128_load64_zero(__p);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadl_epi64(__m128i const *__p)
{
  return _mm_loadu_si64(__p);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set_epi64(long long q1, long long q0)
{
  return (__m128i)wasm_i64x2_make(q0, q1);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set_epi32(int i3, int i2, int i1, int i0)
{
  return (__m128i)wasm_i32x4_make(i0, i1, i2, i3);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set_epi16(short w7, short w6, short w5, short w4, short w3, short w2, short w1, short w0)
{
  return (__m128i)wasm_i16x8_make(w0, w1, w2, w3, w4, w5, w6, w7);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set_epi8(char b15, char b14, char b13, char b12, char b11, char b10, char b9, char b8, char b7, char b6, char b5, char b4, char b3, char b2, char b1, char b0)
{
  return (__m128i)wasm_i8x16_make(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set1_epi64x(long long __q)
{
  return (__m128i)wasm_i64x2_splat(__q);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set1_epi32(int __i)
{
  return (__m128i)wasm_i32x4_splat(__i);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set1_epi16(short __w)
{
  return (__m128i)wasm_i16x8_splat(__w);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set1_epi8(char __b)
{
  return (__m128i)wasm_i8x16_splat(__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_setr_epi32(int i0, int i1, int i2, int i3)
{
  return (__m128i)wasm_i32x4_make(i0, i1, i2, i3);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_setr_epi16(short w0, short w1, short w2, short w3, short w4, short w5, short w6, short w7)
{
  return (__m128i)wasm_i16x8_make(w0, w1, w2, w3, w4, w5, w6, w7);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_setr_epi8(char b0, char b1, char b2, char b3, char b4, char b5, char b6, char b7, char b8, char b9, char b10, char b11, char b12, char b13, char b14, char b15)
{
  return (__m128i)wasm_i8x16_make(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_setzero_si128(void)
{
  return wasm_i64x2_const(0, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_si128(__m128i *__p, __m128i __b)
{
  *__p = __b;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_si16(void *__p, __m128i __a)
{
  wasm_v128_store16_lane(__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_si32(void *__p, __m128i __a)
{
  wasm_v128_store32_lane(__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_si64(void *__p, __m128i __a)
{
  wasm_v128_store64_lane(__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_si128(__m128i *__p, __m128i __a)
{
  // UB-free unaligned access copied from wasm_simd128.h
  struct __mm_storeu_si128_struct {
    __m128i __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __mm_storeu_si128_struct *)__p)->__v = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_maskmoveu_si128(__m128i __d, __m128i __n, char *__p)
{
  // TODO: optimize
  union {
    unsigned char x[16];
    __m128i m;
  } mask, data;
  mask.m = __n;
  data.m = __d;
  for(int i = 0; i < 16; ++i)
    if (mask.x[i] & 0x80)
      __p[i] = data.x[i];
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storel_epi64(__m128i *__p, __m128i __a)
{
  _mm_storeu_si64(__p, __a);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_stream_pd(double *__p, __m128d __a)
{
  // Emscripten/SIMD.js does not have cache hinting.
  _mm_store_pd(__p, __a);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_stream_si128(__m128i *__p, __m128i __a)
{
  // Emscripten/SIMD.js does not have cache hinting.
  _mm_store_si128(__p, __a);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_stream_si32(int *__p, int __a)
{
  // No cache hinting available.
  *__p = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_stream_si64(long long *__p, long long __a)
{
  // No cache hinting available.
  *__p = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_clflush(void const *__p)
{
  // Wasm SIMD does not have cache hinting
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_lfence(void)
{
  __sync_synchronize(); // Wasm/SharedArrayBuffer has only a full barrier instruction, which gives a stronger guarantee.
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_mfence(void)
{
  __sync_synchronize(); // Wasm/SharedArrayBuffer has only a full barrier instruction, which gives a stronger guarantee.
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packs_epi16(__m128i __a, __m128i __b)
{
  return wasm_i8x16_narrow_i16x8(__a, __b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packs_epi32(__m128i __a, __m128i __b)
{
  return wasm_i16x8_narrow_i32x4(__a, __b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packus_epi16(__m128i __a, __m128i __b)
{
  return wasm_u8x16_narrow_i16x8(__a, __b);
}

#define _mm_extract_epi16(__a, __imm) wasm_u16x8_extract_lane((v128_t)(__a), (__imm) & 7)
#define _mm_insert_epi16(__a, __b, __imm) wasm_i16x8_replace_lane((__a), (__imm) & 7, (__b))

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_movemask_epi8(__m128i __a)
{
  return (int)wasm_i8x16_bitmask((v128_t)__a);
}

#define _mm_shuffle_epi32(__a, __imm) __extension__ ({ \\
  (__m128i)wasm_i32x4_shuffle((__a), \\
                              _mm_set1_epi32(0), \\
                              ((__imm) & 0x3), (((__imm) & 0xc) >> 2), \\
                              (((__imm) & 0x30) >> 4), (((__imm) & 0xc0) >> 6)); })

#define _mm_shufflelo_epi16(__a, __imm) __extension__ ({ \\
  (__m128i)wasm_i16x8_shuffle((__a), \\
                              _mm_set1_epi16(0), \\
                              ((__imm) & 0x3), (((__imm) & 0xc) >> 2), \\
                              (((__imm) & 0x30) >> 4), (((__imm) & 0xc0) >> 6), \\
                              4, 5, 6, 7); })

#define _mm_shufflehi_epi16(__a, __imm) __extension__ ({ \\
  (__m128i)wasm_i16x8_shuffle((__a), \\
                              _mm_set1_epi16(0), \\
                              0, 1, 2, 3, \\
                              (4 + (((__imm) & 0x03) >> 0)), \\
                              (4 + (((__imm) & 0x0c) >> 2)), \\
                              (4 + (((__imm) & 0x30) >> 4)), \\
                              (4 + (((__imm) & 0xc0) >> 6))); })

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_shuffle(__a, __b, 8, 24, 9, 25, 10, 26, 11, 27, 12, 28, 13, 29, 14, 30, 15, 31);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_shuffle(__a, __b, 4, 12, 5, 13, 6, 14, 7, 15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_shuffle(__a, __b, 2, 6, 3, 7);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_epi64(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_shuffle(__a, __b, 1, 3);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_shuffle(__a, __b, 0, 16, 1, 17, 2, 18, 3, 19, 4, 20, 5, 21, 6, 22, 7, 23);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_shuffle(__a, __b, 0, 8, 1, 9, 2, 10, 3, 11);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_shuffle(__a, __b, 0, 4, 1, 5);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_epi64(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_shuffle(__a, __b, 0, 2);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_move_epi64(__m128i __a)
{
  return wasm_i64x2_shuffle(__a, wasm_i64x2_const(0, 0), 0, 2);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__b, 1, 3);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__b, 0, 2);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_movemask_pd(__m128d __a)
{
  return (int)wasm_i64x2_bitmask((v128_t)__a);
}

#define _mm_shuffle_pd(__a, __b, __i) __extension__ ({ \\
  (__m128d) __builtin_shufflevector((__u64x2)(__a), (__u64x2)(__b), \\
                                    (__i) & 1, \\
                                    (((__i) & 2) >> 1) + 2); })

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_castpd_ps(__m128d __a)
{
  return (__m128)__a;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_castpd_si128(__m128d __a)
{
  return (__m128i)__a;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_castps_pd(__m128 __a)
{
  return (__m128d)__a;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_castps_si128(__m128 __a)
{
  return (__m128i)__a;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_castsi128_ps(__m128i __a)
{
  return (__m128)__a;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_castsi128_pd(__m128i __a)
{
  return (__m128d)__a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_pause(void)
{
  // No pause/wait instruction in Wasm/SIMD.
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_undefined_pd()
{
  __m128d val;
  return val;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_undefined_si128()
{
  __m128i val;
  return val;
}

// Must be in the very end as it uses other SSE2 intrinsics
static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sad_epu8(__m128i __a, __m128i __b)
{
  __m128i __diff = _mm_or_si128(_mm_subs_epu8(__a, __b),
                                _mm_subs_epu8(__b, __a));
  __diff = _mm_add_epi16(_mm_srli_epi16(__diff, 8),
                         _mm_and_si128(__diff, _mm_set1_epi16(0x00FF)));
  __diff = _mm_add_epi16(__diff, _mm_slli_epi32(__diff, 16));
  __diff = _mm_add_epi16(__diff, _mm_slli_epi64(__diff, 32));
  return _mm_srli_epi64(__diff, 48);
}

#define _MM_SHUFFLE2(x, y) (((x) << 1) | (y))

#endif /* __emscripten_emmintrin_h__ */
`,"pmmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_pmmintrin_h__
#define __emscripten_pmmintrin_h__

#ifndef __SSE3__
#error "SSE3 instruction set not enabled"
#endif

#include <emmintrin.h>

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_lddqu_si128(__m128i const *__p)
{
  return _mm_loadu_si128(__p);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_addsub_ps(__m128 __a, __m128 __b)
{
  return _mm_add_ps(__a, _mm_mul_ps(__b, _mm_set_ps(1.f, -1.f, 1.f, -1.f)));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_hadd_ps(__m128 __a, __m128 __b)
{
  return _mm_add_ps(_mm_shuffle_ps(__a, __b, _MM_SHUFFLE(2, 0, 2, 0)), _mm_shuffle_ps(__a, __b, _MM_SHUFFLE(3, 1, 3, 1)));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_hsub_ps(__m128 __a, __m128 __b)
{
  return _mm_sub_ps(_mm_shuffle_ps(__a, __b, _MM_SHUFFLE(2, 0, 2, 0)), _mm_shuffle_ps(__a, __b, _MM_SHUFFLE(3, 1, 3, 1)));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_movehdup_ps(__m128 __a)
{
  return (__m128)wasm_i32x4_shuffle(__a, __a, 1, 1, 3, 3);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_moveldup_ps(__m128 __a)
{
  return (__m128)wasm_i32x4_shuffle(__a, __a, 0, 0, 2, 2);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_addsub_pd(__m128d __a, __m128d __b)
{
  return _mm_add_pd(__a, _mm_mul_pd(__b, _mm_set_pd(1.0, -1.0)));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_hadd_pd(__m128d __a, __m128d __b)
{
  return _mm_add_pd(_mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(0, 0)), _mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(1, 1)));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_hsub_pd(__m128d __a, __m128d __b)
{
  return _mm_sub_pd(_mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(0, 0)), _mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(1, 1)));
}

#define        _mm_loaddup_pd(dp)        _mm_load1_pd(dp)

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_movedup_pd(__m128d __a)
{
  return (__m128d)wasm_i64x2_shuffle(__a, __a, 0, 0);
}

#define _MM_DENORMALS_ZERO_ON   (0x0040)
#define _MM_DENORMALS_ZERO_OFF  (0x0000)
#define _MM_DENORMALS_ZERO_MASK (0x0040)
#define _MM_GET_DENORMALS_ZERO_MODE() (_mm_getcsr() & _MM_DENORMALS_ZERO_MASK)

// Unavailable functions:
// #define _MM_SET_DENORMALS_ZERO_MODE(x) (_mm_setcsr((_mm_getcsr() & ~_MM_DENORMALS_ZERO_MASK) | (x)))
// void _mm_monitor(void const *__p, unsigned __extensions, unsigned __hints);
// void _mm_mwait(unsigned __extensions, unsigned __hints);

#endif /* __emscripten_pmmintrin_h__ */
`,"tmmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_tmmintrin_h__
#define __emscripten_tmmintrin_h__

#ifndef __SSSE3__
#error "SSSE3 instruction set not enabled"
#endif

#include <pmmintrin.h>

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_abs_epi8(__m128i __a)
{
  return (__m128i)wasm_i8x16_abs((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_abs_epi16(__m128i __a)
{
  return (__m128i)wasm_i16x8_abs((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_abs_epi32(__m128i __a)
{
  return (__m128i)wasm_i32x4_abs((v128_t)__a);
}

#define _mm_alignr_epi8(__a, __b, __count) \\
    ((__count <= 16) \\
    ? (_mm_or_si128(_mm_bslli_si128((__a), 16 - (((unsigned int)(__count)) & 0xFF)), _mm_bsrli_si128((__b), (((unsigned int)(__count)) & 0xFF)))) \\
    : (_mm_bsrli_si128((__a), (((unsigned int)(__count)) & 0xFF) - 16)))

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hadd_epi16(__m128i __a, __m128i __b)
{
  return _mm_add_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),
                       (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hadd_epi32(__m128i __a, __m128i __b)
{
  return _mm_add_epi32((__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(2, 0, 2, 0)),
                       (__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(3, 1, 3, 1)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hadds_epi16(__m128i __a, __m128i __b)
{
  return _mm_adds_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),
                        (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hsub_epi16(__m128i __a, __m128i __b)
{
  return _mm_sub_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),
                       (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hsub_epi32(__m128i __a, __m128i __b)
{
  return _mm_sub_epi32((__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(2, 0, 2, 0)),
                       (__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(3, 1, 3, 1)));
}


static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hsubs_epi16(__m128i __a, __m128i __b)
{
  return _mm_subs_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),
                        (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_maddubs_epi16(__m128i __a, __m128i __b)
{
  return _mm_adds_epi16(
    _mm_mullo_epi16(
      _mm_and_si128(__a, _mm_set1_epi16(0x00FF)),
      _mm_srai_epi16(_mm_slli_epi16(__b, 8), 8)),
    _mm_mullo_epi16(_mm_srli_epi16(__a, 8), _mm_srai_epi16(__b, 8)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mulhrs_epi16(__m128i __a, __m128i __b)
{
  v128_t __lo = wasm_i32x4_mul(wasm_i32x4_widen_low_i16x8((v128_t)__a), wasm_i32x4_widen_low_i16x8((v128_t)__b));
  v128_t __hi = wasm_i32x4_mul(wasm_i32x4_widen_high_i16x8((v128_t)__a), wasm_i32x4_widen_high_i16x8((v128_t)__b));
  const v128_t __inc = wasm_i32x4_splat(0x4000);
  __lo = wasm_i32x4_add(__lo, __inc);
  __hi = wasm_i32x4_add(__hi, __inc);
  __lo = wasm_i32x4_add(__lo, __lo);
  __hi = wasm_i32x4_add(__hi, __hi);
  return (__m128i)wasm_i16x8_shuffle(__lo, __hi, 1, 3, 5, 7, 9, 11, 13, 15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_shuffle_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v8x16_swizzle((v128_t)__a, (v128_t)_mm_and_si128(__b, _mm_set1_epi8(0x8F)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sign_epi8(__m128i __a, __m128i __b)
{
  const __m128i __zero = _mm_setzero_si128();
  __a = _mm_andnot_si128(_mm_cmpeq_epi8(__b, __zero), __a);
  const __m128i __mask = _mm_cmpgt_epi8(__zero, __b);
  return _mm_xor_si128(_mm_add_epi8(__a, __mask), __mask);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sign_epi16(__m128i __a, __m128i __b)
{
  const __m128i __zero = _mm_setzero_si128();
  __a = _mm_andnot_si128(_mm_cmpeq_epi16(__b, __zero), __a);
  const __m128i __mask = _mm_cmpgt_epi16(__zero, __b);
  return _mm_xor_si128(_mm_add_epi16(__a, __mask), __mask);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sign_epi32(__m128i __a, __m128i __b)
{
  const __m128i __zero = _mm_setzero_si128();
  __a = _mm_andnot_si128(_mm_cmpeq_epi32(__b, __zero), __a);
  const __m128i __mask = _mm_cmpgt_epi32(__zero, __b);
  return _mm_xor_si128(_mm_add_epi32(__a, __mask), __mask);
}

// Unavailable functions:
// _mm_abs_pi8
// _mm_abs_pi16
// _mm_abs_pi32
// _mm_alignr_pi8
// _mm_hadd_pi16
// _mm_hadd_pi32
// _mm_hadds_pi16
// _mm_hsub_pi16
// _mm_hsub_pi32
// _mm_hsubs_pi16
// _mm_maddubs_pi16
// _mm_mulhrs_pi16
// _mm_shuffle_pi8
// _mm_sign_pi8
// _mm_sign_pi16
// _mm_sign_pi32

#endif /* __emscripten_tmmintrin_h__ */
`,"smmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_smmintrin_h__
#define __emscripten_smmintrin_h__

#ifndef __SSE4_1__
#error "SSE4.1 instruction set not enabled"
#endif

#include <tmmintrin.h>
#include <math.h> // For rint and rintf

#define _mm_blend_epi16(__a, __b, __imm8) __extension__ ({     \\
  (__m128i)__builtin_shufflevector((__i16x8)(__m128i)(__a),    \\
                                   (__i16x8)(__m128i)(__b),    \\
                                   (((__imm8) & 1) ?  8 : 0),  \\
                                   (((__imm8) & 2) ?  9 : 1),  \\
                                   (((__imm8) & 4) ? 10 : 2),  \\
                                   (((__imm8) & 8) ? 11 : 3),  \\
                                   (((__imm8) & 16) ? 12 : 4), \\
                                   (((__imm8) & 32) ? 13 : 5), \\
                                   (((__imm8) & 64) ? 14 : 6), \\
                                   (((__imm8) & 128) ? 15 : 7)); })

#define _mm_blend_pd(__a, __b, __imm8) __extension__ ({         \\
  (__m128d)__builtin_shufflevector((__f64x2)(__m128d)(__a),     \\
                                   (__f64x2)(__m128d)(__b),     \\
                                   (((__imm8) & 0x01) ? 2 : 0), \\
                                   (((__imm8) & 0x02) ? 3 : 1)); })

#define _mm_blend_ps(__a, __b, __imm8) __extension__ ({ \\
  (__m128)__builtin_shufflevector((__f32x4)(__m128)(__a), (__f32x4)(__m128)(__b), \\
                                  (((__imm8) & 0x01) ? 4 : 0), \\
                                  (((__imm8) & 0x02) ? 5 : 1), \\
                                  (((__imm8) & 0x04) ? 6 : 2), \\
                                  (((__imm8) & 0x08) ? 7 : 3)); })

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_blendv_epi8(__m128i __a, __m128i __b, __m128i __mask)
{
  v128_t __M = wasm_i8x16_shr((v128_t)__mask, 7);
  return (__m128i)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_blendv_pd(__m128d __a, __m128d __b, __m128d __mask)
{
  v128_t __M = wasm_i64x2_shr((v128_t)__mask, 63);
  return (__m128d)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_blendv_ps(__m128 __a, __m128 __b, __m128 __mask)
{
  v128_t __M = wasm_i32x4_shr((v128_t)__mask, 31);
  return (__m128)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

#define _MM_FROUND_TO_NEAREST_INT    0x00
#define _MM_FROUND_TO_NEG_INF        0x01
#define _MM_FROUND_TO_POS_INF        0x02
#define _MM_FROUND_TO_ZERO           0x03
#define _MM_FROUND_CUR_DIRECTION     0x04

#define _MM_FROUND_RAISE_EXC         0x00
#define _MM_FROUND_NO_EXC            0x08

#define _MM_FROUND_NINT      (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_NEAREST_INT)
#define _MM_FROUND_FLOOR     (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_NEG_INF)
#define _MM_FROUND_CEIL      (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_POS_INF)
#define _MM_FROUND_TRUNC     (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_ZERO)
#define _MM_FROUND_RINT      (_MM_FROUND_RAISE_EXC | _MM_FROUND_CUR_DIRECTION)
#define _MM_FROUND_NEARBYINT (_MM_FROUND_NO_EXC | _MM_FROUND_CUR_DIRECTION)

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_ceil_pd(__m128d __a)
{
  return (__m128d)wasm_f64x2_ceil((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_ceil_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_ceil((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_ceil_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_ceil_ps(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_ceil_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_ceil_pd(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_floor_pd(__m128d __a)
{
  return (__m128d)wasm_f64x2_floor((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_floor_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_floor((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_floor_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_floor_ps(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_floor_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_floor_pd(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_round_pd(__m128d __a, int __rounding)
{
  switch(__rounding & 7)
  {
    case _MM_FROUND_TO_NEG_INF: return _mm_floor_pd(__a);
    case _MM_FROUND_TO_POS_INF: return _mm_ceil_pd(__a);
    case _MM_FROUND_TO_ZERO:
      return (__m128d)wasm_f64x2_trunc((v128_t)__a);
    default:
      // _MM_FROUND_TO_NEAREST_INT and _MM_FROUND_CUR_DIRECTION (which is always nearest in Wasm SIMD)
      // SSE implements "Banker's rounding", where even half-ways, e.g. 2.5 are rounded down,
      // and odd numbers e.g. 3.5 are rounded up.
      return (__m128d)wasm_f64x2_nearest((v128_t)__a);
  }
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_round_ps(__m128 __a, int __rounding)
{
  switch(__rounding & 7)
  {
    case _MM_FROUND_TO_NEG_INF: return _mm_floor_ps(__a);
    case _MM_FROUND_TO_POS_INF: return _mm_ceil_ps(__a);
    case _MM_FROUND_TO_ZERO:
      return (__m128)wasm_f32x4_trunc((v128_t)__a);
    default:
      // _MM_FROUND_TO_NEAREST_INT and _MM_FROUND_CUR_DIRECTION (which is always nearest in Wasm SIMD)
      // SSE implements "Banker's rounding", where even half-ways, e.g. 2.5 are rounded down,
      // and odd numbers e.g. 3.5 are rounded up.
      return (__m128)wasm_f32x4_nearest((v128_t)__a);
  }
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_round_ss(__m128 __a, __m128 __b, int __rounding)
{
  return _mm_move_ss(__a, _mm_round_ps(__b, __rounding));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_round_sd(__m128d __a, __m128d __b, int __rounding)
{
  return _mm_move_sd(__a, _mm_round_pd(__b, __rounding));
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mullo_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_mul(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mul_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_extmul_low_i32x4(
      (v128_t)_mm_shuffle_epi32(__a, _MM_SHUFFLE(2, 0, 2, 0)),
      (v128_t)_mm_shuffle_epi32(__b, _MM_SHUFFLE(2, 0, 2, 0)));
}

#define _mm_dp_ps(__a, __b, __imm8) __extension__ ({ \\
        __m128 __tmp = _mm_mul_ps(__a, __b); \\
        __m128 __zero = _mm_setzero_ps(); \\
        __tmp = _mm_blend_ps(__zero, __tmp, __imm8 >> 4); \\
        __m128 __sum = _mm_add_ps(__tmp, _mm_shuffle_ps(__tmp, __tmp, _MM_SHUFFLE(2, 3, 0, 1))); \\
        __sum = _mm_add_ps(__sum, _mm_shuffle_ps(__sum, __sum, _MM_SHUFFLE(1, 0, 3, 2))); \\
        _mm_blend_ps(__zero, __sum, __imm8); })

#define _mm_dp_pd(__a, __b, __imm8) __extension__ ({ \\
        __m128d __tmp = _mm_mul_pd(__a, __b); \\
        __m128d __zero = _mm_setzero_pd(); \\
        __tmp = _mm_blend_pd(__zero, __tmp, __imm8 >> 4); \\
        __m128d __sum = _mm_add_pd(__tmp, _mm_shuffle_pd(__tmp, __tmp, _MM_SHUFFLE2(0, 1))); \\
        _mm_blend_pd(__zero, __sum, __imm8); })

#define _mm_stream_load_si128 _mm_load_si128

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epu32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u32x4_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epu32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u32x4_max(__a, __b);
}

#define _mm_insert_ps(__a, __b, __imm8) __extension__ ({       \\
        _Static_assert(__builtin_constant_p(__imm8), "Expected constant"); \\
        __m128 __tmp = __builtin_shufflevector((__f32x4)__a, (__f32x4)__b, \\
                            ((((__imm8) >> 4) & 3) == 0) ? ((((__imm8) >> 6) & 3) + 4) : 0, \\
                            ((((__imm8) >> 4) & 3) == 1) ? ((((__imm8) >> 6) & 3) + 4) : 1, \\
                            ((((__imm8) >> 4) & 3) == 2) ? ((((__imm8) >> 6) & 3) + 4) : 2, \\
                            ((((__imm8) >> 4) & 3) == 3) ? ((((__imm8) >> 6) & 3) + 4) : 3); \\
        (__m128)__builtin_shufflevector(__tmp, _mm_setzero_ps(), \\
                                        (((__imm8) & 1) ? 4 : 0), \\
                                        (((__imm8) & 2) ? 5 : 1), \\
                                        (((__imm8) & 4) ? 6 : 2), \\
                                        (((__imm8) & 8) ? 7 : 3)); })

#define _mm_extract_ps(__a, __imm8)                                                                \\
  __extension__({ wasm_i32x4_extract_lane((v128_t)(__a), (__imm8)&3); })

#define _MM_EXTRACT_FLOAT(D, X, N) (__extension__ ({ __f32x4 __a = (__f32x4)(X); \\
                                                    (D) = __a[N]; }))

#define _MM_MK_INSERTPS_NDX(X, Y, Z) (((X) << 6) | ((Y) << 4) | (Z))

#define _MM_PICK_OUT_PS(X, N) _mm_insert_ps(_mm_setzero_ps(), (X),   \\
                                             _MM_MK_INSERTPS_NDX((N), 0, 0x0e))

#define _mm_insert_epi8(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i8x16_replace_lane((__a), (__imm8) & 15, (__i)); })

#define _mm_insert_epi32(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i32x4_replace_lane((__a), (__imm8) & 3, (__i)); })

#define _mm_insert_epi64(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i64x2_replace_lane((__a), (__imm8) & 1, (__i)); })

#define _mm_extract_epi8(__a, __imm8) __extension__ ({       \\
                                       wasm_u8x16_extract_lane((__a), (__imm8) & 15); })

#define _mm_extract_epi32(__a, __imm8) __extension__ ({       \\
                                       wasm_i32x4_extract_lane((__a), (__imm8) & 3); })

#define _mm_extract_epi64(__a, __imm8) __extension__ ({       \\
                                       wasm_i64x2_extract_lane((__a), (__imm8) & 1); })

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_testz_si128(__m128i __a, __m128i __b)
{
  v128_t __m = wasm_v128_and(__a, __b);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_testc_si128(__m128i __a, __m128i __b)
{
  v128_t __m = wasm_v128_andnot(__b, __a);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testnzc_si128(__m128i __a, __m128i __b)
{
  v128_t __m1 = wasm_v128_and(__a, __b);
  v128_t __m2 = wasm_v128_andnot(__b, __a);
  return (wasm_i64x2_extract_lane(__m1, 0) | wasm_i64x2_extract_lane(__m1, 1))
      && (wasm_i64x2_extract_lane(__m2, 0) | wasm_i64x2_extract_lane(__m2, 1));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_all_ones(__m128i __a)
{
  return (wasm_i64x2_extract_lane(__a, 0) & wasm_i64x2_extract_lane(__a, 1)) == 0xFFFFFFFFFFFFFFFFull;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_all_zeros(__m128i __a, __m128i __mask)
{
  v128_t __m = wasm_v128_and(__a, __mask);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_mix_ones_zeros(__m128i __a, __m128i __mask)
{
  v128_t __m = wasm_v128_and(__a, __mask);
  long long __c0 = wasm_i64x2_extract_lane(__m, 0);
  long long __c1 = wasm_i64x2_extract_lane(__m, 1);
  long long __ones = __c0 | __c1;
  long long __zeros = ~(__c0 & __c1);
  return __ones && __zeros;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi64(__m128i __a, __m128i __b)
{
  const __m128i __mask = _mm_cmpeq_epi32(__a, __b);
  return _mm_and_si128(__mask, _mm_shuffle_epi32(__mask, _MM_SHUFFLE(2, 3, 0, 1)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi16(__m128i __a)
{
  return (__m128i)wasm_i16x8_widen_low_i8x16((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi32(__m128i __a)
{
  return (__m128i)wasm_i32x4_widen_low_i16x8(wasm_i16x8_widen_low_i8x16((v128_t)__a));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi64(__m128i __a)
{
  const __m128i __exta = _mm_cvtepi8_epi32(__a);
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __exta);
  return _mm_unpacklo_epi32(__exta, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi16_epi32(__m128i __a)
{
  return (__m128i)wasm_i32x4_widen_low_i16x8((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi16_epi64(__m128i __a)
{
  const __m128i __exta = _mm_cvtepi16_epi32(__a);
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __exta);
  return _mm_unpacklo_epi32(__exta, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi32_epi64(__m128i __a)
{
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __a);
  return _mm_unpacklo_epi32(__a, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi16(__m128i __a)
{
  return (__m128i)wasm_u16x8_extend_low_u8x16((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi32(__m128i __a)
{
  return (__m128i)wasm_u32x4_extend_low_u16x8(wasm_i16x8_widen_low_u8x16((v128_t)__a));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(_mm_unpacklo_epi16(_mm_unpacklo_epi8(__a, __zero), __zero), __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu16_epi32(__m128i __a)
{
  return (__m128i)wasm_u32x4_extend_low_u16x8((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu16_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(_mm_unpacklo_epi16(__a, __zero), __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu32_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(__a, __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packus_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_narrow_i32x4(__a, __b);
}

static __inline__ unsigned short __attribute__((__always_inline__, __nodebug__))
__uabs(int __i)
{
  return (unsigned short)((__i >= 0) ? __i : -__i);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mpsadbw_epu8(__m128i __a, __m128i __b, int __imm8)
{
  int __aOffset = __imm8 & 4;
  int __bOffset = (__imm8 & 3) << 2;
  unsigned short __ret[8];
  for(int __i = 0; __i < 8; ++__i)
  {
    __ret[__i] = __uabs(((__u8x16)__a)[__i + __aOffset    ] - ((__u8x16)__b)[__bOffset    ])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 1] - ((__u8x16)__b)[__bOffset + 1])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 2] - ((__u8x16)__b)[__bOffset + 2])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 3] - ((__u8x16)__b)[__bOffset + 3]);
  }
  return (__m128i)wasm_v128_load(__ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_minpos_epu16(__m128i __a)
{
  unsigned short __min[2] = { 0xFFFF, 0 };
  for(int __i = 0; __i < 8; ++__i)
  {
    unsigned short __v = ((__u16x8)__a)[__i];
    if (__v < __min[0])
    {
      __min[0] = __v;
      __min[1] = __i;
    }
  }
  return (__m128i)wasm_i32x4_make(*(int*)__min, 0, 0, 0);
}

// Clang and GCC compatibility: Both Clang and GCC include SSE4.2 headers from SSE4.1 headers
#ifdef __SSE4_2__
#include <nmmintrin.h>
#endif

#endif /* __emscripten_smmintrin_h__ */
`,"nmmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_nmmintrin_h__
#define __emscripten_nmmintrin_h__

#ifndef __SSE4_2__
#error "SSE4.2 instruction set not enabled"
#endif

#include <smmintrin.h>

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_epi64(__m128i __a, __m128i __b)
{
  return wasm_i64x2_gt(__a, __b);
}

// Unsupported functions:
// _mm_cmpestra
// _mm_cmpestrc
// _mm_cmpestri
// _mm_cmpestrm
// _mm_cmpestro
// _mm_cmpestrs
// _mm_cmpestrz
// _mm_cmpistra
// _mm_cmpistrc
// _mm_cmpistri
// _mm_cmpistrm
// _mm_cmpistro
// _mm_cmpistrs
// _mm_cmpistrz
// _mm_crc32_u16
// _mm_crc32_u32
// _mm_crc32_u64
// _mm_crc32_u8

#endif /* __emscripten_nmmintrin_h__ */
`,"avxintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */

#ifndef __emscripten_immintrin_h__
#error "Never use <avxintrin.h> directly; include <immintrin.h> instead."
#endif

#ifndef __emscripten_avxintrin_h__
#define __emscripten_avxintrin_h__

#ifndef __AVX__
#error "AVX instruction set not enabled"
#endif

typedef float __m256 __attribute__((__vector_size__(32), __aligned__(32)));
typedef double __m256d __attribute__((__vector_size__(32), __aligned__(32)));
typedef int32_t __m256i __attribute__((__vector_size__(32), __aligned__(32)));

typedef int32_t __m128i_u __attribute__((__vector_size__(16), __aligned__(1)));
typedef int32_t __m256i_u __attribute__((__vector_size__(32), __aligned__(1)));

typedef struct {
  __m128d v0;
  __m128d v1;
} __m256d_internal;

typedef struct {
  __m128 v0;
  __m128 v1;
} __m256_internal;

typedef struct {
    __m128i v0;
    __m128i v1;
} __m256i_internal;

static __inline__ __m256_internal __m256_to_internal(__m256 a) {
  union {
    __m256 in;
    __m256_internal out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256 __m256_from_internal(__m256_internal a) {
  union {
    __m256_internal in;
    __m256 out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256d_internal __m256d_to_internal(__m256d a) {
  union {
    __m256d in;
    __m256d_internal out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256d __m256d_from_internal(__m256d_internal a) {
  union {
    __m256d_internal in;
    __m256d out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256i_internal __m256i_to_internal(__m256i a) {
  union {
    __m256i in;
    __m256i_internal out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256i __m256i_from_internal(__m256i_internal a) {
  union {
    __m256i_internal in;
    __m256i out;
  } ret;
  ret.in = a;
  return ret.out;
}

union __m256_data {
  __m256i int_view;
  __m256d double_view;
  __m256 float_view;
  __m128i_u int_u_view;
};

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_add_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_add_pd(a.v0, b.v0);
  ret.v1 = _mm_add_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_add_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_add_ps(a.v0, b.v0);
  ret.v1 = _mm_add_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_sub_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_sub_pd(a.v0, b.v0);
  ret.v1 = _mm_sub_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_sub_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_sub_ps(a.v0, b.v0);
  ret.v1 = _mm_sub_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_addsub_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_addsub_pd(a.v0, b.v0);
  ret.v1 = _mm_addsub_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_addsub_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_addsub_ps(a.v0, b.v0);
  ret.v1 = _mm_addsub_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_div_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_div_pd(a.v0, b.v0);
  ret.v1 = _mm_div_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_div_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_div_ps(a.v0, b.v0);
  ret.v1 = _mm_div_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_max_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_max_pd(a.v0, b.v0);
  ret.v1 = _mm_max_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_max_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_max_ps(a.v0, b.v0);
  ret.v1 = _mm_max_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_min_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_min_pd(a.v0, b.v0);
  ret.v1 = _mm_min_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_min_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_min_ps(a.v0, b.v0);
  ret.v1 = _mm_min_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_mul_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_mul_pd(a.v0, b.v0);
  ret.v1 = _mm_mul_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_mul_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_mul_ps(a.v0, b.v0);
  ret.v1 = _mm_mul_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_sqrt_pd(__m256d __a) {
  __m256d_internal ret, a;
  a = __m256d_to_internal(__a);
  ret.v0 = _mm_sqrt_pd(a.v0);
  ret.v1 = _mm_sqrt_pd(a.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_sqrt_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_sqrt_ps(a.v0);
  ret.v1 = _mm_sqrt_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_rsqrt_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_rsqrt_ps(a.v0);
  ret.v1 = _mm_rsqrt_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_rcp_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_rcp_ps(a.v0);
  ret.v1 = _mm_rcp_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_round_pd(__m256d __a, int __rounding) {
  __m256d_internal ret, a;
  a = __m256d_to_internal(__a);
  ret.v0 = _mm_round_pd(a.v0, __rounding);
  ret.v1 = _mm_round_pd(a.v1, __rounding);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_round_ps(__m256 __a, int __rounding) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_round_ps(a.v0, __rounding);
  ret.v1 = _mm_round_ps(a.v1, __rounding);
  return __m256_from_internal(ret);
}

#define _mm256_ceil_pd(V) _mm256_round_pd((V), _MM_FROUND_CEIL)
#define _mm256_floor_pd(V) _mm256_round_pd((V), _MM_FROUND_FLOOR)
#define _mm256_ceil_ps(V) _mm256_round_ps((V), _MM_FROUND_CEIL)
#define _mm256_floor_ps(V) _mm256_round_ps((V), _MM_FROUND_FLOOR)

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__)) _mm256_and_pd(__m256d __a,
                                                                __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_and_pd(a.v0, b.v0);
  ret.v1 = _mm_and_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_and_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_and_ps(a.v0, b.v0);
  ret.v1 = _mm_and_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_andnot_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_andnot_pd(a.v0, b.v0);
  ret.v1 = _mm_andnot_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_andnot_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_andnot_ps(a.v0, b.v0);
  ret.v1 = _mm_andnot_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_or_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_or_pd(a.v0, b.v0);
  ret.v1 = _mm_or_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_or_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_or_ps(a.v0, b.v0);
  ret.v1 = _mm_or_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_xor_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_xor_pd(a.v0, b.v0);
  ret.v1 = _mm_xor_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_xor_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_xor_ps(a.v0, b.v0);
  ret.v1 = _mm_xor_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_hadd_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_hadd_pd(a.v0, b.v0);
  ret.v1 = _mm_hadd_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_hadd_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_hadd_ps(a.v0, b.v0);
  ret.v1 = _mm_hadd_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_hsub_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_hsub_pd(a.v0, b.v0);
  ret.v1 = _mm_hsub_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_hsub_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_hsub_ps(a.v0, b.v0);
  ret.v1 = _mm_hsub_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_permutevar_pd(__m128d __a, __m128i __c) {
  return (__m128d)wasm_f64x2_make(
    ((__f64x2)__a)[(wasm_i64x2_extract_lane(__c, 0) >> 1) & 1],
    ((__f64x2)__a)[(wasm_i64x2_extract_lane(__c, 1) >> 1) & 1]);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_permutevar_pd(__m256d __a, __m256i __c) {
  __m256d_internal ret, a;
  __m256i_internal c;
  a = __m256d_to_internal(__a);
  c = __m256i_to_internal(__c);
  ret.v0 = _mm_permutevar_pd(a.v0, c.v0);
  ret.v1 = _mm_permutevar_pd(a.v1, c.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_permutevar_ps(__m128 __a, __m128i __c) {
  return (__m128)wasm_f32x4_make(
    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 0) & 3],
    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 1) & 3],
    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 2) & 3],
    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 3) & 3]);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_permutevar_ps(__m256 __a, __m256i __c) {
  __m256_internal ret, a;
  __m256i_internal c;
  a = __m256_to_internal(__a);
  c = __m256i_to_internal(__c);
  ret.v0 = _mm_permutevar_ps(a.v0, c.v0);
  ret.v1 = _mm_permutevar_ps(a.v1, c.v1);
  return __m256_from_internal(ret);
}

#define _mm_permute_pd(__a, __imm)                                             \\
  ((__m128d)wasm_i64x2_shuffle(                                                \\
    (__m128d)(__a), (__m128d)(__a), ((__imm) & 1), (((__imm) >> 1) & 1)))

#define _mm256_permute_pd(__A, __imm)                                          \\
  __extension__({                                                              \\
    __m256d_internal __a = __m256d_to_internal(__A);                             \\
    _mm256_set_m128d(_mm_permute_pd(__a.v1, (__imm) >> 2),                     \\
                     _mm_permute_pd(__a.v0, (__imm)));                         \\
  })

#define _mm_permute_ps(__a, __imm)                                             \\
  ((__m128)wasm_i32x4_shuffle((__m128)(__a),                                   \\
                              (__m128)(__a),                                   \\
                              ((__imm) & 3),                                   \\
                              (((__imm) >> 2) & 3),                            \\
                              (((__imm) >> 4) & 3),                            \\
                              (((__imm) >> 6) & 3)))

#define _mm256_permute_ps(__A, __imm)                                          \\
  __extension__({                                                              \\
    __m256_internal __a = __m256_to_internal(__A);                               \\
    _mm256_set_m128(_mm_permute_ps(__a.v1, (__imm)),                           \\
                    _mm_permute_ps(__a.v0, (__imm)));                          \\
  })

static __inline__ __m128d
__avx_select4d(__m256d __a, __m256d __b, const int imm8) {
  __m256d_internal a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  switch (imm8 & 0xF) {
    case 0:
    case 4:
      return a.v0;
    case 1:
    case 5:
      return a.v1;
    case 2:
    case 6:
      return b.v0;
    case 3:
    case 7:
      return b.v1;
    default:
      return (__m128d)wasm_i64x2_const_splat(0);
  }
}

static __inline__ __m128 __avx_select4(__m256 __a, __m256 __b, const int imm8) {
  __m256_internal a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  switch (imm8 & 0xF) {
    case 0:
    case 4:
      return a.v0;
    case 1:
    case 5:
      return a.v1;
    case 2:
    case 6:
      return b.v0;
    case 3:
    case 7:
      return b.v1;
    default:
      return (__m128)wasm_i64x2_const_splat(0);
  }
}

static __inline__ __m128i
__avx_select4i(__m256i __a, __m256i __b, const int imm8) {
  __m256i_internal a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  switch (imm8 & 0xF) {
    case 0:
    case 4:
      return a.v0;
    case 1:
    case 5:
      return a.v1;
    case 2:
    case 6:
      return b.v0;
    case 3:
    case 7:
      return b.v1;
    default:
      return wasm_i64x2_const_splat(0);
  }
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_permute2f128_pd(__m256d __a, __m256d __b, const int imm8) {
  __m256d_internal ret;
  ret.v0 = __avx_select4d(__a, __b, imm8);
  ret.v1 = __avx_select4d(__a, __b, imm8 >> 4);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_permute2f128_ps(__m256 __a, __m256 __b, const int imm8) {
  __m256_internal ret;
  ret.v0 = __avx_select4(__a, __b, imm8);
  ret.v1 = __avx_select4(__a, __b, imm8 >> 4);
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_permute2f128_si256(__m256i __a, __m256i __b, const int imm8) {
  __m256i_internal ret;
  ret.v0 = __avx_select4i(__a, __b, imm8);
  ret.v1 = __avx_select4i(__a, __b, imm8 >> 4);
  return __m256i_from_internal(ret);
}

#define _mm256_blend_pd(__A, __B, imm8)                                        \\
  __extension__({                                                              \\
    __m256d_internal __a = __m256d_to_internal(__A);                             \\
    __m256d_internal __b = __m256d_to_internal(__B);                             \\
    _mm256_set_m128d(_mm_blend_pd(__a.v1, __b.v1, (imm8) >> 2),                \\
                     _mm_blend_pd(__a.v0, __b.v0, (imm8)));                    \\
  })

#define _mm256_blend_ps(__A, __B, imm)                                         \\
  __extension__({                                                              \\
    __m256_internal __a = __m256_to_internal(__A);                               \\
    __m256_internal __b = __m256_to_internal(__B);                               \\
    _mm256_set_m128(_mm_blend_ps(__a.v1, __b.v1, (imm) >> 4),                  \\
                    _mm_blend_ps(__a.v0, __b.v0, (imm)));                      \\
  })

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_blendv_pd(__m256d __a, __m256d __b, __m256d __c) {
  __m256d_internal ret, a, b, c;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  c = __m256d_to_internal(__c);
  ret.v0 = _mm_blendv_pd(a.v0, b.v0, c.v0);
  ret.v1 = _mm_blendv_pd(a.v1, b.v1, c.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_blendv_ps(__m256 __a, __m256 __b, __m256 __c) {
  __m256_internal ret, a, b, c;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  c = __m256_to_internal(__c);
  ret.v0 = _mm_blendv_ps(a.v0, b.v0, c.v0);
  ret.v1 = _mm_blendv_ps(a.v1, b.v1, c.v1);
  return __m256_from_internal(ret);
}

#define _mm256_dp_ps(__A, __B, imm)                                            \\
  __extension__({                                                              \\
    __m256_internal __a = __m256_to_internal(__A);                               \\
    __m256_internal __b = __m256_to_internal(__B);                               \\
    _mm256_set_m128(_mm_dp_ps(__a.v1, __b.v1, (imm)),                          \\
                    _mm_dp_ps(__a.v0, __b.v0, (imm)));                         \\
  })

#define _mm256_shuffle_ps(__A, __B, mask)                                      \\
  __extension__({                                                              \\
    __m256_internal __a = __m256_to_internal(__A);                               \\
    __m256_internal __b = __m256_to_internal(__B);                               \\
    _mm256_set_m128(_mm_shuffle_ps(__a.v1, __b.v1, (mask)),                    \\
                    _mm_shuffle_ps(__a.v0, __b.v0, (mask)));                   \\
  })

#define _mm256_shuffle_pd(__A, __B, mask)                                      \\
  __extension__({                                                              \\
    __m256d_internal __a = __m256d_to_internal(__A);                             \\
    __m256d_internal __b = __m256d_to_internal(__B);                             \\
    _mm256_set_m128d(_mm_shuffle_pd(__a.v1, __b.v1, (mask) >> 2),              \\
                     _mm_shuffle_pd(__a.v0, __b.v0, (mask)));                  \\
  })

#define _CMP_EQ_OQ 0
#define _CMP_LT_OS 1
#define _CMP_LE_OS 2
#define _CMP_UNORD_Q 3
#define _CMP_NEQ_UQ 4
#define _CMP_NLT_US 5
#define _CMP_NLE_US 6
#define _CMP_ORD_Q 7
#define _CMP_EQ_UQ 8
#define _CMP_NGE_US 9
#define _CMP_NGT_US 10
#define _CMP_FALSE_OQ 11
#define _CMP_NEQ_OQ 12
#define _CMP_GE_OS 13
#define _CMP_GT_OS 14
#define _CMP_TRUE_UQ 15
#define _CMP_EQ_OS 16
#define _CMP_LT_OQ 17
#define _CMP_LE_OQ 18
#define _CMP_UNORD_S 19
#define _CMP_NEQ_US 20
#define _CMP_NLT_UQ 21
#define _CMP_NLE_UQ 22
#define _CMP_ORD_S 23
#define _CMP_EQ_US 24
#define _CMP_NGE_UQ 25
#define _CMP_NGT_UQ 26
#define _CMP_FALSE_OS 27
#define _CMP_NEQ_OS 28
#define _CMP_GE_OQ 29
#define _CMP_GT_OQ 30
#define _CMP_TRUE_US 31

#define _mm_cmp_pd(__a, __b, __imm)                                            \\
  __extension__({                                                              \\
    __m128d __ret;                                                             \\
    switch ((__imm)) {                                                         \\
      case _CMP_EQ_OQ:                                                         \\
      case _CMP_EQ_OS:                                                         \\
        __ret = _mm_cmpeq_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_EQ_UQ:                                                         \\
      case _CMP_EQ_US:                                                         \\
        __ret = _mm_or_pd(_mm_cmpeq_pd((__a), (__b)),                          \\
                          _mm_cmpunord_pd((__a), (__b)));                      \\
        break;                                                                 \\
      case _CMP_LT_OS:                                                         \\
      case _CMP_LT_OQ:                                                         \\
        __ret = _mm_cmplt_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_LE_OS:                                                         \\
      case _CMP_LE_OQ:                                                         \\
        __ret = _mm_cmple_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_UNORD_Q:                                                       \\
      case _CMP_UNORD_S:                                                       \\
        __ret = _mm_cmpunord_pd((__a), (__b));                                 \\
        break;                                                                 \\
      case _CMP_NEQ_UQ:                                                        \\
      case _CMP_NEQ_US:                                                        \\
        __ret = _mm_cmpneq_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NEQ_OQ:                                                        \\
      case _CMP_NEQ_OS:                                                        \\
        __ret = _mm_andnot_pd(_mm_cmpunord_pd((__a), (__b)),                   \\
                              _mm_cmpneq_pd((__a), (__b)));                    \\
        break;                                                                 \\
      case _CMP_NLT_US:                                                        \\
      case _CMP_NLT_UQ:                                                        \\
        __ret = _mm_cmpnlt_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_ORD_Q:                                                         \\
      case _CMP_ORD_S:                                                         \\
        __ret = _mm_cmpord_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGE_US:                                                        \\
      case _CMP_NGE_UQ:                                                        \\
        __ret = _mm_cmpnge_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGT_US:                                                        \\
      case _CMP_NGT_UQ:                                                        \\
        __ret = _mm_cmpngt_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_FALSE_OQ:                                                      \\
      case _CMP_FALSE_OS:                                                      \\
        __ret = _mm_setzero_pd();                                              \\
        break;                                                                 \\
      case _CMP_GE_OS:                                                         \\
      case _CMP_GE_OQ:                                                         \\
        __ret = _mm_cmpge_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_GT_OS:                                                         \\
      case _CMP_GT_OQ:                                                         \\
        __ret = _mm_cmpgt_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_TRUE_UQ:                                                       \\
      case _CMP_TRUE_US:                                                       \\
        __ret = (__m128d)wasm_i8x16_splat(0xFF);                               \\
        break;                                                                 \\
      case _CMP_NLE_US:                                                        \\
      case _CMP_NLE_UQ:                                                        \\
        __ret = _mm_cmpnle_pd((__a), (__b));                                   \\
        break;                                                                 \\
    }                                                                          \\
    __ret;                                                                     \\
  })

#define _mm_cmp_ps(__a, __b, __imm)                                            \\
  __extension__({                                                              \\
    __m128 __ret;                                                              \\
    switch ((__imm)) {                                                         \\
      case _CMP_EQ_OQ:                                                         \\
      case _CMP_EQ_OS:                                                         \\
        __ret = _mm_cmpeq_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_EQ_UQ:                                                         \\
      case _CMP_EQ_US:                                                         \\
        __ret = _mm_or_ps(_mm_cmpeq_ps((__a), (__b)),                          \\
                          _mm_cmpunord_ps((__a), (__b)));                      \\
        break;                                                                 \\
      case _CMP_LT_OS:                                                         \\
      case _CMP_LT_OQ:                                                         \\
        __ret = _mm_cmplt_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_LE_OS:                                                         \\
      case _CMP_LE_OQ:                                                         \\
        __ret = _mm_cmple_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_UNORD_Q:                                                       \\
      case _CMP_UNORD_S:                                                       \\
        __ret = _mm_cmpunord_ps((__a), (__b));                                 \\
        break;                                                                 \\
      case _CMP_NEQ_UQ:                                                        \\
      case _CMP_NEQ_US:                                                        \\
        __ret = _mm_cmpneq_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NEQ_OQ:                                                        \\
      case _CMP_NEQ_OS:                                                        \\
        __ret = _mm_andnot_ps(_mm_cmpunord_ps((__a), (__b)),                   \\
                              _mm_cmpneq_ps((__a), (__b)));                    \\
        break;                                                                 \\
      case _CMP_NLT_US:                                                        \\
      case _CMP_NLT_UQ:                                                        \\
        __ret = _mm_cmpnlt_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_ORD_Q:                                                         \\
      case _CMP_ORD_S:                                                         \\
        __ret = _mm_cmpord_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGE_US:                                                        \\
      case _CMP_NGE_UQ:                                                        \\
        __ret = _mm_cmpnge_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGT_US:                                                        \\
      case _CMP_NGT_UQ:                                                        \\
        __ret = _mm_cmpngt_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_FALSE_OQ:                                                      \\
      case _CMP_FALSE_OS:                                                      \\
        __ret = _mm_setzero_ps();                                              \\
        break;                                                                 \\
      case _CMP_GE_OS:                                                         \\
      case _CMP_GE_OQ:                                                         \\
        __ret = _mm_cmpge_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_GT_OS:                                                         \\
      case _CMP_GT_OQ:                                                         \\
        __ret = _mm_cmpgt_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_TRUE_UQ:                                                       \\
      case _CMP_TRUE_US:                                                       \\
        __ret = (__m128)wasm_i8x16_splat(0xFF);                                \\
        break;                                                                 \\
      case _CMP_NLE_US:                                                        \\
      case _CMP_NLE_UQ:                                                        \\
        __ret = _mm_cmpnle_ps((__a), (__b));                                   \\
        break;                                                                 \\
    }                                                                          \\
    __ret;                                                                     \\
  })

#define _mm_cmp_sd(__a, __b, __imm)                                            \\
  __extension__({                                                              \\
    __m128d __ret;                                                             \\
    switch ((__imm)) {                                                         \\
      case _CMP_EQ_OQ:                                                         \\
      case _CMP_EQ_OS:                                                         \\
        __ret = _mm_cmpeq_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_EQ_UQ:                                                         \\
      case _CMP_EQ_US:                                                         \\
        __ret = _mm_move_sd((__a),                                             \\
                            _mm_or_pd(_mm_cmpeq_sd((__a), (__b)),              \\
                                      _mm_cmpunord_sd((__a), (__b))));         \\
        break;                                                                 \\
      case _CMP_LT_OS:                                                         \\
      case _CMP_LT_OQ:                                                         \\
        __ret = _mm_cmplt_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_LE_OS:                                                         \\
      case _CMP_LE_OQ:                                                         \\
        __ret = _mm_cmple_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_UNORD_Q:                                                       \\
      case _CMP_UNORD_S:                                                       \\
        __ret = _mm_cmpunord_sd((__a), (__b));                                 \\
        break;                                                                 \\
      case _CMP_NEQ_UQ:                                                        \\
      case _CMP_NEQ_US:                                                        \\
        __ret = _mm_cmpneq_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NEQ_OQ:                                                        \\
      case _CMP_NEQ_OS:                                                        \\
        __ret = _mm_move_sd((__a),                                             \\
                            _mm_andnot_pd(_mm_cmpunord_sd((__a), (__b)),       \\
                                          _mm_cmpneq_sd((__a), (__b))));       \\
        break;                                                                 \\
      case _CMP_NLT_US:                                                        \\
      case _CMP_NLT_UQ:                                                        \\
        __ret = _mm_cmpnlt_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_ORD_Q:                                                         \\
      case _CMP_ORD_S:                                                         \\
        __ret = _mm_cmpord_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGE_US:                                                        \\
      case _CMP_NGE_UQ:                                                        \\
        __ret = _mm_cmpnge_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGT_US:                                                        \\
      case _CMP_NGT_UQ:                                                        \\
        __ret = _mm_cmpngt_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_FALSE_OQ:                                                      \\
      case _CMP_FALSE_OS:                                                      \\
        __ret = _mm_move_sd((__a), _mm_setzero_pd());                          \\
        break;                                                                 \\
      case _CMP_GE_OS:                                                         \\
      case _CMP_GE_OQ:                                                         \\
        __ret = _mm_cmpge_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_GT_OS:                                                         \\
      case _CMP_GT_OQ:                                                         \\
        __ret = _mm_cmpgt_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_TRUE_UQ:                                                       \\
      case _CMP_TRUE_US:                                                       \\
        __ret = _mm_move_sd((__a), (__m128d)wasm_i8x16_splat(0xFF));           \\
        break;                                                                 \\
      case _CMP_NLE_US:                                                        \\
      case _CMP_NLE_UQ:                                                        \\
        __ret = _mm_cmpnle_sd((__a), (__b));                                   \\
        break;                                                                 \\
    }                                                                          \\
    __ret;                                                                     \\
  })

#define _mm_cmp_ss(__a, __b, __imm)                                            \\
  __extension__({                                                              \\
    __m128 __ret;                                                              \\
    switch ((__imm)) {                                                         \\
      case _CMP_EQ_OQ:                                                         \\
      case _CMP_EQ_OS:                                                         \\
        __ret = _mm_cmpeq_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_EQ_UQ:                                                         \\
      case _CMP_EQ_US:                                                         \\
        __ret = _mm_move_ss((__a),                                             \\
                            _mm_or_ps(_mm_cmpeq_ss((__a), (__b)),              \\
                                      _mm_cmpunord_ss((__a), (__b))));         \\
        break;                                                                 \\
      case _CMP_LT_OS:                                                         \\
      case _CMP_LT_OQ:                                                         \\
        __ret = _mm_cmplt_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_LE_OS:                                                         \\
      case _CMP_LE_OQ:                                                         \\
        __ret = _mm_cmple_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_UNORD_Q:                                                       \\
      case _CMP_UNORD_S:                                                       \\
        __ret = _mm_cmpunord_ss((__a), (__b));                                 \\
        break;                                                                 \\
      case _CMP_NEQ_UQ:                                                        \\
      case _CMP_NEQ_US:                                                        \\
        __ret = _mm_cmpneq_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NEQ_OQ:                                                        \\
      case _CMP_NEQ_OS:                                                        \\
        __ret = _mm_move_ss((__a),                                             \\
                            _mm_andnot_ps(_mm_cmpunord_ss((__a), (__b)),       \\
                                          _mm_cmpneq_ss((__a), (__b))));       \\
        break;                                                                 \\
      case _CMP_NLT_US:                                                        \\
      case _CMP_NLT_UQ:                                                        \\
        __ret = _mm_cmpnlt_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_ORD_Q:                                                         \\
      case _CMP_ORD_S:                                                         \\
        __ret = _mm_cmpord_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGE_US:                                                        \\
      case _CMP_NGE_UQ:                                                        \\
        __ret = _mm_cmpnge_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGT_US:                                                        \\
      case _CMP_NGT_UQ:                                                        \\
        __ret = _mm_cmpngt_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_FALSE_OQ:                                                      \\
      case _CMP_FALSE_OS:                                                      \\
        __ret = _mm_move_ss((__a), _mm_setzero_ps());                          \\
        break;                                                                 \\
      case _CMP_GE_OS:                                                         \\
      case _CMP_GE_OQ:                                                         \\
        __ret = _mm_cmpge_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_GT_OS:                                                         \\
      case _CMP_GT_OQ:                                                         \\
        __ret = _mm_cmpgt_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_TRUE_UQ:                                                       \\
      case _CMP_TRUE_US:                                                       \\
        __ret = _mm_move_ss((__a), (__m128)wasm_i8x16_splat(0xFF));            \\
        break;                                                                 \\
      case _CMP_NLE_US:                                                        \\
      case _CMP_NLE_UQ:                                                        \\
        __ret = _mm_cmpnle_ss((__a), (__b));                                   \\
        break;                                                                 \\
    }                                                                          \\
    __ret;                                                                     \\
  })

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_cmp_pd(__m256d __a, __m256d __b, const int imm8) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_cmp_pd(a.v0, b.v0, imm8);
  ret.v1 = _mm_cmp_pd(a.v1, b.v1, imm8);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_cmp_ps(__m256 __a, __m256 __b, const int imm8) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_cmp_ps(a.v0, b.v0, imm8);
  ret.v1 = _mm_cmp_ps(a.v1, b.v1, imm8);
  return __m256_from_internal(ret);
}

#define _mm256_extract_epi32(__A, N)                                           \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    ((N) & 0x7) < 4 ? _mm_extract_epi32(__a.v0, (N) & 0x3)                     \\
                    : _mm_extract_epi32(__a.v1, (N) & 0x3);                    \\
  })

#define _mm256_extract_epi16(__A, N)                                           \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    ((N) & 0xF) < 8 ? _mm_extract_epi16(__a.v0, (N) & 0x7)                     \\
                    : _mm_extract_epi16(__a.v1, (N) & 0x7);                    \\
  })

#define _mm256_extract_epi8(__A, N)                                            \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    ((N) & 0x1F) < 16 ? _mm_extract_epi8(__a.v0, (N) & 0xF)                    \\
                      : _mm_extract_epi8(__a.v1, (N) & 0xF);                   \\
  })

#define _mm256_extract_epi64(__A, N)                                           \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    ((N) & 0x3) < 2 ? _mm_extract_epi64(__a.v0, (N) & 0x1)                     \\
                    : _mm_extract_epi64(__a.v1, (N) & 0x1);                    \\
  })

#define _mm256_insert_epi32(__A, __I, N)                                       \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    int32_t __i = (__I);                                                       \\
    ((N) & 0x7) < 4                                                            \\
      ? _mm256_set_m128i(__a.v1, _mm_insert_epi32(__a.v0, __i, (N) & 0x3))     \\
      : _mm256_set_m128i(_mm_insert_epi32(__a.v1, __i, (N) & 0x3), __a.v0);    \\
  })

#define _mm256_insert_epi16(__A, __I, N)                                       \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    int16_t __i = (__I);                                                       \\
    ((N) & 0xF) < 8                                                            \\
      ? _mm256_set_m128i(__a.v1, _mm_insert_epi16(__a.v0, __i, (N) & 0x7))     \\
      : _mm256_set_m128i(_mm_insert_epi16(__a.v1, __i, (N) & 0x7), __a.v0);    \\
  })

#define _mm256_insert_epi8(__A, __I, N)                                        \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    int8_t __i = (__I);                                                        \\
    ((N) & 0x1F) < 16                                                          \\
      ? _mm256_set_m128i(__a.v1, _mm_insert_epi8(__a.v0, __i, (N) & 0xF))      \\
      : _mm256_set_m128i(_mm_insert_epi8(__a.v1, __i, (N) & 0xF), __a.v0);     \\
  })

#define _mm256_insert_epi64(__A, __I, N)                                       \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    int64_t __i = (__I);                                                       \\
    ((N) & 0x3) < 2                                                            \\
      ? _mm256_set_m128i(__a.v1, _mm_insert_epi64(__a.v0, __i, (N) & 0x1))     \\
      : _mm256_set_m128i(_mm_insert_epi64(__a.v1, __i, (N) & 0x1), __a.v0);    \\
  })

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi32_pd(__m128i __a) {
  __m256d_internal ret;
  ret.v0 = _mm_cvtepi32_pd(__a);
  __m128i __a1 = wasm_i32x4_shuffle(__a, __a, 2, 3, 0, 0);
  ret.v1 = _mm_cvtepi32_pd(__a1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi32_ps(__m256i __a) {
  __m256_internal ret;
  __m256i_internal a = __m256i_to_internal(__a);
  ret.v0 = _mm_cvtepi32_ps(a.v0);
  ret.v1 = _mm_cvtepi32_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm256_cvtpd_ps(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  __m128 low = _mm_cvtpd_ps(a.v0);
  __m128 high = _mm_cvtpd_ps(a.v1);
  __m128 ret = (__m128)wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);
  return ret;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtps_epi32(__m256 __a) {
  __m256i_internal ret;
  __m256_internal a = __m256_to_internal(__a);
  ret.v0 = _mm_cvtps_epi32(a.v0);
  ret.v1 = _mm_cvtps_epi32(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_cvtps_pd(__m128 __a) {
  __m256d_internal ret;
  ret.v0 = _mm_cvtps_pd(__a);
  __m128 __a1 = (__m128)wasm_i32x4_shuffle(__a, __a, 2, 3, 0, 0);
  ret.v1 = _mm_cvtps_pd(__a1);
  return __m256d_from_internal(ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_cvttpd_epi32(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  __m128i low = _mm_cvttpd_epi32(a.v0);
  __m128i high = _mm_cvttpd_epi32(a.v1);
  __m128i ret = wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);
  return ret;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtpd_epi32(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  __m128i low = _mm_cvtpd_epi32(a.v0);
  __m128i high = _mm_cvtpd_epi32(a.v1);
  __m128i ret = wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);
  return ret;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvttps_epi32(__m256 __a) {
  __m256i_internal ret;
  __m256_internal a = __m256_to_internal(__a);
  ret.v0 = _mm_cvttps_epi32(a.v0);
  ret.v1 = _mm_cvttps_epi32(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ double __attribute__((__always_inline__, __nodebug__))
_mm256_cvtsd_f64(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  return _mm_cvtsd_f64(a.v0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_cvtsi256_si32(__m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  return _mm_cvtsi128_si32(a.v0);
}

static __inline__ float __attribute__((__always_inline__, __nodebug__))
_mm256_cvtss_f32(__m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  return _mm_cvtss_f32(a.v0);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_movehdup_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_movehdup_ps(a.v0);
  ret.v1 = _mm_movehdup_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_moveldup_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_moveldup_ps(a.v0);
  ret.v1 = _mm_moveldup_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_movedup_pd(__m256d __a) {
  __m256d_internal ret, a;
  a = __m256d_to_internal(__a);
  ret.v0 = _mm_movedup_pd(a.v0);
  ret.v1 = _mm_movedup_pd(a.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_unpackhi_pd(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_unpacklo_pd(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_unpackhi_ps(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_unpacklo_ps(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testz_pd(__m128d __a, __m128d __b) {
  v128_t __m =
    wasm_u64x2_shr(wasm_v128_not(wasm_v128_and((v128_t)__a, (v128_t)__b)), 63);
  return wasm_i64x2_extract_lane(__m, 0) & wasm_i64x2_extract_lane(__m, 1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testc_pd(__m128d __a, __m128d __b) {
  v128_t __m =
    wasm_u64x2_shr(wasm_v128_or(wasm_v128_not((v128_t)__b), (v128_t)__a), 63);
  return wasm_i64x2_extract_lane(__m, 0) & wasm_i64x2_extract_lane(__m, 1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testnzc_pd(__m128d __a, __m128d __b) {
  v128_t __m = wasm_u64x2_shr(wasm_v128_and((v128_t)__a, (v128_t)__b), 63);
  v128_t __m2 = wasm_u64x2_shr(wasm_v128_andnot((v128_t)__b, (v128_t)__a), 63);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) &
         (wasm_i64x2_extract_lane(__m2, 0) | wasm_i64x2_extract_lane(__m2, 1));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testz_ps(__m128 __a, __m128 __b) {
  v128_t __m =
    wasm_u32x4_shr(wasm_v128_not(wasm_v128_and((v128_t)__a, (v128_t)__b)), 31);
  __m = wasm_v128_and(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));
  __m = wasm_v128_and(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));
  return wasm_i32x4_extract_lane(__m, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testc_ps(__m128 __a, __m128 __b) {
  v128_t __m =
    wasm_u32x4_shr(wasm_v128_or(wasm_v128_not((v128_t)__b), (v128_t)__a), 31);
  __m = wasm_v128_and(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));
  __m = wasm_v128_and(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));
  return wasm_i32x4_extract_lane(__m, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testnzc_ps(__m128 __a, __m128 __b) {
  v128_t __m = wasm_u32x4_shr(wasm_v128_and((v128_t)__a, (v128_t)__b), 31);
  v128_t __m2 = wasm_u32x4_shr(wasm_v128_andnot((v128_t)__b, (v128_t)__a), 31);

  __m = wasm_v128_or(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));
  __m2 = wasm_v128_or(__m2, (v128_t)_mm_movehl_ps((__m128)__m2, (__m128)__m2));
  __m = wasm_v128_or(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));
  __m2 = wasm_v128_or(__m2, _mm_shuffle_epi32(__m2, _MM_SHUFFLE(3, 2, 0, 1)));

  return wasm_i32x4_extract_lane(__m, 0) & wasm_i32x4_extract_lane(__m2, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testz_pd(__m256d __a, __m256d __b) {
  __m256d_internal a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  return _mm_testz_pd(a.v0, b.v0) & _mm_testz_pd(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testc_pd(__m256d __a, __m256d __b) {
  __m256d_internal a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  return _mm_testc_pd(a.v0, b.v0) & _mm_testc_pd(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testnzc_pd(__m256d __a, __m256d __b) {
  __m256d_internal a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  v128_t __m =
    wasm_u64x2_shr(wasm_v128_and((v128_t)a.v0, (v128_t)b.v0), 63);
  v128_t __m1 =
    wasm_u64x2_shr(wasm_v128_and((v128_t)a.v1, (v128_t)b.v1), 63);
  v128_t __m2 =
    wasm_u64x2_shr(wasm_v128_andnot((v128_t)b.v0, (v128_t)a.v0), 63);
  v128_t __m3 =
    wasm_u64x2_shr(wasm_v128_andnot((v128_t)b.v1, (v128_t)a.v1), 63);
  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &
         wasm_v128_any_true(wasm_v128_or(__m2, __m3));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testz_ps(__m256 __a, __m256 __b) {
  __m256_internal a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  return _mm_testz_ps(a.v0, b.v0) & _mm_testz_ps(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testc_ps(__m256 __a, __m256 __b) {
  __m256_internal a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  return _mm_testc_ps(a.v0, b.v0) & _mm_testc_ps(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testnzc_ps(__m256 __a, __m256 __b) {
  __m256_internal a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  v128_t __m =
    wasm_u32x4_shr(wasm_v128_and((v128_t)a.v0, (v128_t)b.v0), 31);
  v128_t __m1 =
    wasm_u32x4_shr(wasm_v128_and((v128_t)a.v1, (v128_t)b.v1), 31);
  v128_t __m2 =
    wasm_u32x4_shr(wasm_v128_andnot((v128_t)b.v0, (v128_t)a.v0), 31);
  v128_t __m3 =
    wasm_u32x4_shr(wasm_v128_andnot((v128_t)b.v1, (v128_t)a.v1), 31);

  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &
         wasm_v128_any_true(wasm_v128_or(__m2, __m3));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testz_si256(__m256i __a, __m256i __b) {
  __m256i_internal a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  return _mm_testz_si128(a.v0, b.v0) & _mm_testz_si128(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testc_si256(__m256i __a, __m256i __b) {
  __m256i_internal a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  return _mm_testc_si128(a.v0, b.v0) & _mm_testc_si128(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testnzc_si256(__m256i __a, __m256i __b) {
  __m256i_internal a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  v128_t __m = wasm_v128_and(a.v0, b.v0);
  v128_t __m1 = wasm_v128_and(a.v1, b.v1);
  v128_t __m2 = wasm_v128_andnot(b.v0, a.v0);
  v128_t __m3 = wasm_v128_andnot(b.v1, a.v1);
  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &
         wasm_v128_any_true(wasm_v128_or(__m2, __m3));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_movemask_pd(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  return _mm_movemask_pd(a.v0) | (_mm_movemask_pd(a.v1) << 2);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_movemask_ps(__m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  return _mm_movemask_ps(a.v0) | (_mm_movemask_ps(a.v1) << 4);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_zeroall(void) {
  // Do nothing
  // when porting any assembly code that would have calls to these functions
  // around, that assembly code in the first place will not compile.
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_zeroupper(void) {
  // Do nothing
  // when porting any assembly code that would have calls to these functions
  // around, that assembly code in the first place will not compile.
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_broadcast_ss(float const* __a) {
  return (__m128)wasm_v128_load32_splat(__a);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_broadcast_sd(double const* __a) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = (__m128d)wasm_v128_load64_splat(__a);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_broadcast_ss(float const* __a) {
  __m256_internal ret;
  ret.v1 = ret.v0 = _mm_broadcast_ss(__a);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_broadcast_pd(__m128d const* __a) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = (__m128d)wasm_v128_load(__a);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_broadcast_ps(__m128 const* __a) {
  __m256_internal ret;
  ret.v1 = ret.v0 = (__m128)wasm_v128_load(__a);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_load_pd(double const* __p) {
  __m256d_internal ret;
  ret.v0 = _mm_load_pd(__p);
  ret.v1 = _mm_load_pd(__p + 2);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_load_ps(float const* __p) {
  __m256_internal ret;
  ret.v0 = _mm_load_ps(__p);
  ret.v1 = _mm_load_ps(__p + 4);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_loadu_pd(double const* __p) {
  __m256d_internal ret;
  ret.v0 = _mm_loadu_pd(__p);
  ret.v1 = _mm_loadu_pd(__p + 2);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_loadu_ps(float const* __p) {
  __m256_internal ret;
  ret.v0 = _mm_loadu_ps(__p);
  ret.v1 = _mm_loadu_ps(__p + 4);
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_load_si256(__m256i const* __p) {
  __m256i_internal ret;
  ret.v0 = _mm_load_si128((__m128i const*)__p);
  ret.v1 = _mm_load_si128(((__m128i const*)__p) + 1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_loadu_si256(__m256i_u const* __p) {
  __m256i_internal ret;
  ret.v0 = _mm_loadu_si128((__m128i const*)__p);
  ret.v1 = _mm_loadu_si128(((__m128i const*)__p) + 1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_lddqu_si256(__m256i_u const* __p) {
  __m256i_internal ret;
  ret.v0 = _mm_lddqu_si128((__m128i const*)__p);
  ret.v1 = _mm_lddqu_si128(((__m128i const*)__p) + 1);
  return __m256i_from_internal(ret);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_store_pd(double* __p, __m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  _mm_store_pd(__p, a.v0);
  _mm_store_pd(__p + 2, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_store_ps(float* __p, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  _mm_store_ps(__p, a.v0);
  _mm_store_ps(__p + 4, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu_pd(double* __p, __m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  _mm_storeu_pd(__p, a.v0);
  _mm_storeu_pd(__p + 2, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu_ps(float* __p, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  _mm_storeu_ps(__p, a.v0);
  _mm_storeu_ps(__p + 4, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_store_si256(__m256i* __p, __m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  _mm_store_si128((__m128i*)__p, a.v0);
  _mm_store_si128(((__m128i*)__p) + 1, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu_si256(__m256i_u* __p, __m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  _mm_storeu_si128((__m128i*)__p, a.v0);
  _mm_storeu_si128(((__m128i*)__p) + 1, a.v1);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_maskload_pd(double const* __p, __m128i __m) {
  // This may cause an out-of-bounds memory load since we first load and
  // then mask, but since there are no segmentation faults in Wasm memory
  // accesses, that is ok (as long as we are within the heap bounds -
  // a negligible limitation in practice)
  return _mm_and_pd(_mm_load_pd(__p), (__m128d)wasm_i64x2_shr(__m, 63));
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_maskload_pd(double const* __p, __m256i __m) {
  __m256d_internal ret;
  __m256i_internal m = __m256i_to_internal(__m);
  ret.v0 = _mm_maskload_pd(__p, m.v0);
  ret.v1 = _mm_maskload_pd(__p + 2, m.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_maskload_ps(float const* __p, __m128i __m) {
  // This may cause an out-of-bounds memory load since we first load and
  // then mask, but since there are no segmentation faults in Wasm memory
  // accesses, that is ok (as long as we are within the heap bounds -
  // a negligible limitation in practice)
  return _mm_and_ps(_mm_load_ps(__p), (__m128)_mm_srai_epi32(__m, 31));
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_maskload_ps(float const* __p, __m256i __m) {
  __m256_internal ret;
  __m256i_internal m = __m256i_to_internal(__m);
  ret.v0 = _mm_maskload_ps(__p, m.v0);
  ret.v1 = _mm_maskload_ps(__p + 4, m.v1);
  return __m256_from_internal(ret);
}

static __inline__ void
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_maskstore_ps(float* __p, __m128i __m, __m128 __a) {
  if ((wasm_i32x4_extract_lane(__m, 0) & 0x80000000ull) != 0)
    __p[0] = wasm_f32x4_extract_lane((v128_t)__a, 0);
  if ((wasm_i32x4_extract_lane(__m, 1) & 0x80000000ull) != 0)
    __p[1] = wasm_f32x4_extract_lane((v128_t)__a, 1);
  if ((wasm_i32x4_extract_lane(__m, 2) & 0x80000000ull) != 0)
    __p[2] = wasm_f32x4_extract_lane((v128_t)__a, 2);
  if ((wasm_i32x4_extract_lane(__m, 3) & 0x80000000ull) != 0)
    __p[3] = wasm_f32x4_extract_lane((v128_t)__a, 3);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_maskstore_ps(float* __p, __m256i __m, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  __m256i_internal m = __m256i_to_internal(__m);
  _mm_maskstore_ps(__p, m.v0, a.v0);
  _mm_maskstore_ps(__p + 4, m.v1, a.v1);
}

static __inline__ void
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_maskstore_pd(double* __p, __m128i __m, __m128d __a) {
  if ((wasm_i64x2_extract_lane(__m, 0) & 0x8000000000000000ull) != 0)
    __p[0] = wasm_f64x2_extract_lane((v128_t)__a, 0);
  if ((wasm_i64x2_extract_lane(__m, 1) & 0x8000000000000000ull) != 0)
    __p[1] = wasm_f64x2_extract_lane((v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_maskstore_pd(double* __p, __m256i __m, __m256d __a) {
  __m256i_internal m = __m256i_to_internal(__m);
  __m256d_internal a = __m256d_to_internal(__a);
  _mm_maskstore_pd(__p, m.v0, a.v0);
  _mm_maskstore_pd(__p + 2, m.v1, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_stream_si256(void* __a, __m256i __b) {
  __m256i_internal b = __m256i_to_internal(__b);
  _mm_stream_si128((__m128i*)__a, b.v0);
  _mm_stream_si128(((__m128i*)__a) + 1, b.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_stream_pd(void* __a, __m256d __b) {
  __m256d_internal b = __m256d_to_internal(__b);
  _mm_stream_pd((double*)__a, b.v0);
  _mm_stream_pd(((double*)__a) + 2, b.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_stream_ps(void* __p, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  _mm_stream_ps((float*)__p, a.v0);
  _mm_stream_ps(((float*)__p) + 4, a.v1);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_undefined_pd(void) {
  __m256d val;
  return val;
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_undefined_ps(void) {
  __m256 val;
  return val;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_undefined_si256(void) {
  __m256i val;
  return val;
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_set_pd(double __a, double __b, double __c, double __d) {
  __m256d_internal ret;
  ret.v0 = _mm_set_pd(__c, __d);
  ret.v1 = _mm_set_pd(__a, __b);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_set_ps(float __a,
              float __b,
              float __c,
              float __d,
              float __e,
              float __f,
              float __g,
              float __h) {
  __m256_internal ret;
  ret.v0 = _mm_set_ps(__e, __f, __g, __h);
  ret.v1 = _mm_set_ps(__a, __b, __c, __d);
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_epi32(int __i0,
                 int __i1,
                 int __i2,
                 int __i3,
                 int __i4,
                 int __i5,
                 int __i6,
                 int __i7) {
  __m256i_internal ret;
  ret.v0 = _mm_set_epi32(__i4, __i5, __i6, __i7);
  ret.v1 = _mm_set_epi32(__i0, __i1, __i2, __i3);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_epi16(short __w15,
                 short __w14,
                 short __w13,
                 short __w12,
                 short __w11,
                 short __w10,
                 short __w09,
                 short __w08,
                 short __w07,
                 short __w06,
                 short __w05,
                 short __w04,
                 short __w03,
                 short __w02,
                 short __w01,
                 short __w00) {
  __m256i_internal ret;
  ret.v0 =
    _mm_set_epi16(__w07, __w06, __w05, __w04, __w03, __w02, __w01, __w00);
  ret.v1 =
    _mm_set_epi16(__w15, __w14, __w13, __w12, __w11, __w10, __w09, __w08);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_epi8(char __b31,
                char __b30,
                char __b29,
                char __b28,
                char __b27,
                char __b26,
                char __b25,
                char __b24,
                char __b23,
                char __b22,
                char __b21,
                char __b20,
                char __b19,
                char __b18,
                char __b17,
                char __b16,
                char __b15,
                char __b14,
                char __b13,
                char __b12,
                char __b11,
                char __b10,
                char __b09,
                char __b08,
                char __b07,
                char __b06,
                char __b05,
                char __b04,
                char __b03,
                char __b02,
                char __b01,
                char __b00) {
  __m256i_internal ret;
  ret.v0 = _mm_set_epi8(__b15,
                        __b14,
                        __b13,
                        __b12,
                        __b11,
                        __b10,
                        __b09,
                        __b08,
                        __b07,
                        __b06,
                        __b05,
                        __b04,
                        __b03,
                        __b02,
                        __b01,
                        __b00);
  ret.v1 = _mm_set_epi8(__b31,
                        __b30,
                        __b29,
                        __b28,
                        __b27,
                        __b26,
                        __b25,
                        __b24,
                        __b23,
                        __b22,
                        __b21,
                        __b20,
                        __b19,
                        __b18,
                        __b17,
                        __b16);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_epi64x(long long __a, long long __b, long long __c, long long __d) {
  __m256i_internal ret;
  ret.v0 = _mm_set_epi64x(__c, __d);
  ret.v1 = _mm_set_epi64x(__a, __b);
  return __m256i_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_setr_pd(double __a, double __b, double __c, double __d) {
  return _mm256_set_pd(__d, __c, __b, __a);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_setr_ps(float __a,
               float __b,
               float __c,
               float __d,
               float __e,
               float __f,
               float __g,
               float __h) {
  return _mm256_set_ps(__h, __g, __f, __e, __d, __c, __b, __a);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_epi32(int __i0,
                  int __i1,
                  int __i2,
                  int __i3,
                  int __i4,
                  int __i5,
                  int __i6,
                  int __i7) {
  return _mm256_set_epi32(__i7, __i6, __i5, __i4, __i3, __i2, __i1, __i0);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_epi16(short __w15,
                  short __w14,
                  short __w13,
                  short __w12,
                  short __w11,
                  short __w10,
                  short __w09,
                  short __w08,
                  short __w07,
                  short __w06,
                  short __w05,
                  short __w04,
                  short __w03,
                  short __w02,
                  short __w01,
                  short __w00) {
  return _mm256_set_epi16(__w00,
                          __w01,
                          __w02,
                          __w03,
                          __w04,
                          __w05,
                          __w06,
                          __w07,
                          __w08,
                          __w09,
                          __w10,
                          __w11,
                          __w12,
                          __w13,
                          __w14,
                          __w15);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_epi8(char __b31,
                 char __b30,
                 char __b29,
                 char __b28,
                 char __b27,
                 char __b26,
                 char __b25,
                 char __b24,
                 char __b23,
                 char __b22,
                 char __b21,
                 char __b20,
                 char __b19,
                 char __b18,
                 char __b17,
                 char __b16,
                 char __b15,
                 char __b14,
                 char __b13,
                 char __b12,
                 char __b11,
                 char __b10,
                 char __b09,
                 char __b08,
                 char __b07,
                 char __b06,
                 char __b05,
                 char __b04,
                 char __b03,
                 char __b02,
                 char __b01,
                 char __b00) {
  return _mm256_set_epi8(__b00,
                         __b01,
                         __b02,
                         __b03,
                         __b04,
                         __b05,
                         __b06,
                         __b07,
                         __b08,
                         __b09,
                         __b10,
                         __b11,
                         __b12,
                         __b13,
                         __b14,
                         __b15,
                         __b16,
                         __b17,
                         __b18,
                         __b19,
                         __b20,
                         __b21,
                         __b22,
                         __b23,
                         __b24,
                         __b25,
                         __b26,
                         __b27,
                         __b28,
                         __b29,
                         __b30,
                         __b31);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_epi64x(long long __a, long long __b, long long __c, long long __d) {
  return _mm256_set_epi64x(__d, __c, __b, __a);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_set1_pd(double __w) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = (__m128d)wasm_f64x2_splat(__w);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_set1_ps(float __w) {
  __m256_internal ret;
  ret.v1 = ret.v0 = (__m128)wasm_f32x4_splat(__w);
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set1_epi32(int __i) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = wasm_i32x4_splat(__i);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set1_epi16(short __w) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = wasm_i16x8_splat(__w);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set1_epi8(char __b) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = wasm_i8x16_splat(__b);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set1_epi64x(long long __q) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = wasm_i64x2_splat(__q);
  return __m256i_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_setzero_pd(void) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = _mm_setzero_pd();
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_setzero_ps(void) {
  __m256_internal ret;
  ret.v1 = ret.v0 = _mm_setzero_ps();
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setzero_si256(void) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_setzero_si128();
  return __m256i_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_castpd_ps(__m256d __a) {
  union __m256_data ret;
  ret.double_view = __a;
  return ret.float_view;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_castpd_si256(__m256d __a) {
  union __m256_data ret;
  ret.double_view = __a;
  return ret.int_view;
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_castps_pd(__m256 __a) {
  union __m256_data ret;
  ret.float_view = __a;
  return ret.double_view;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_castps_si256(__m256 __a) {
  union __m256_data ret;
  ret.float_view = __a;
  return ret.int_view;
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_castsi256_ps(__m256i __a) {
  union __m256_data ret;
  ret.int_view = __a;
  return ret.float_view;
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_castsi256_pd(__m256i __a) {
  union __m256_data ret;
  ret.int_view = __a;
  return ret.double_view;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm256_castpd256_pd128(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  return a.v0;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm256_castps256_ps128(__m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  return a.v0;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_castsi256_si128(__m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  return a.v0;
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_castpd128_pd256(__m128d __a) {
  __m256d_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_pd();
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_castps128_ps256(__m128 __a) {
  __m256_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_ps();
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_castsi128_si256(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_si128();
  return __m256i_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_zextpd128_pd256(__m128d __a) {
  __m256d_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_pd();
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_zextps128_ps256(__m128 __a) {
  __m256_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_ps();
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_zextsi128_si256(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_si128();
  return __m256i_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_insertf128_ps(__m256 __a, __m128 __b, const int imm8) {
  __m256_internal ret = __m256_to_internal(__a);
  if (imm8 & 0x1) {
    ret.v1 = __b;
  } else {
    ret.v0 = __b;
  }
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_insertf128_pd(__m256d __a, __m128d __b, const int imm8) {
  __m256d_internal ret = __m256d_to_internal(__a);
  if (imm8 & 0x1) {
    ret.v1 = __b;
  } else {
    ret.v0 = __b;
  }
  return __m256d_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_insertf128_si256(__m256i __a, __m128i __b, const int imm8) {
  __m256i_internal ret = __m256i_to_internal(__a);
  if (imm8 & 0x1) {
    ret.v1 = __b;
  } else {
    ret.v0 = __b;
  }
  return __m256i_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm256_extractf128_ps(__m256 __a, const int imm8) {
  __m256_internal a = __m256_to_internal(__a);
  if (imm8 & 0x1) {
    return a.v1;
  } else {
    return a.v0;
  }
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm256_extractf128_pd(__m256d __a, const int imm8) {
  __m256d_internal a = __m256d_to_internal(__a);
  if (imm8 & 0x1) {
    return a.v1;
  } else {
    return a.v0;
  }
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_extractf128_si256(__m256i __a, const int imm8) {
  __m256i_internal a = __m256i_to_internal(__a);
  if (imm8 & 0x1) {
    return a.v1;
  } else {
    return a.v0;
  }
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_set_m128(__m128 __hi, __m128 __lo) {
  __m256_internal ret;
  ret.v0 = __lo;
  ret.v1 = __hi;
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_set_m128d(__m128d __hi, __m128d __lo) {
  __m256d_internal ret;
  ret.v0 = __lo;
  ret.v1 = __hi;
  return __m256d_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_m128i(__m128i __hi, __m128i __lo) {
  __m256i_internal ret;
  ret.v0 = __lo;
  ret.v1 = __hi;
  return __m256i_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_setr_m128(__m128 __lo, __m128 __hi) {
  return _mm256_set_m128(__hi, __lo);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_setr_m128d(__m128d __lo, __m128d __hi) {
  return (__m256d)_mm256_set_m128d(__hi, __lo);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_m128i(__m128i __lo, __m128i __hi) {
  return (__m256i)_mm256_set_m128i(__hi, __lo);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_loadu2_m128(float const* __addr_hi, float const* __addr_lo) {
  return _mm256_set_m128(_mm_loadu_ps(__addr_hi), _mm_loadu_ps(__addr_lo));
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_loadu2_m128d(double const* __addr_hi, double const* __addr_lo) {
  return _mm256_set_m128d(_mm_loadu_pd(__addr_hi), _mm_loadu_pd(__addr_lo));
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_loadu2_m128i(__m128i_u const* __addr_hi, __m128i_u const* __addr_lo) {
  return _mm256_set_m128i(_mm_loadu_si128((__m128i const*)__addr_hi),
                          _mm_loadu_si128((__m128i const*)__addr_lo));
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu2_m128(float* __addr_hi, float* __addr_lo, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  _mm_storeu_ps(__addr_lo, a.v0);
  _mm_storeu_ps(__addr_hi, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu2_m128d(double* __addr_hi, double* __addr_lo, __m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  _mm_storeu_pd(__addr_lo, a.v0);
  _mm_storeu_pd(__addr_hi, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu2_m128i(__m128i_u* __addr_hi, __m128i_u* __addr_lo, __m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  _mm_storeu_si128((__m128i*)__addr_lo, a.v0);
  _mm_storeu_si128((__m128i*)__addr_hi, a.v1);
}

#endif /* __emscripten_avxintrin_h__ */
`,"avx2intrin.h":`/*
 * Copyright 2024 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */

#ifndef __emscripten_immintrin_h__
#error "Never use <avx2intrin.h> directly; include <immintrin.h> instead."
#endif

#ifndef __emscripten_avx2intrin_h__
#define __emscripten_avx2intrin_h__

#ifndef __AVX2__
#error "AVX2 instruction set not enabled"
#endif

#define _mm256_mpsadbw_epu8(__A, __B, __imm)                                   \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                           \\
    __m256i_internal __b = __m256i_to_internal(__B);                           \\
    _mm256_set_m128i(_mm_mpsadbw_epu8(__a.v1, __b.v1, (__imm) >> 3),           \\
                     _mm_mpsadbw_epu8(__a.v0, __b.v0, (__imm)));               \\
  })

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_abs_epi8(__m256i __a) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_abs_epi8(a.v0);
  ret.v1 = _mm_abs_epi8(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_abs_epi16(__m256i __a) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_abs_epi16(a.v0);
  ret.v1 = _mm_abs_epi16(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_abs_epi32(__m256i __a) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_abs_epi32(a.v0);
  ret.v1 = _mm_abs_epi32(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_packs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_packs_epi16(a.v0, b.v0);
  ret.v1 = _mm_packs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_packs_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_packs_epi32(a.v0, b.v0);
  ret.v1 = _mm_packs_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_packus_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_packus_epi16(a.v0, b.v0);
  ret.v1 = _mm_packus_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_packus_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_packus_epi32(a.v0, b.v0);
  ret.v1 = _mm_packus_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_add_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_add_epi8(a.v0, b.v0);
  ret.v1 = _mm_add_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_add_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_add_epi16(a.v0, b.v0);
  ret.v1 = _mm_add_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_add_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_add_epi32(a.v0, b.v0);
  ret.v1 = _mm_add_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_add_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_add_epi64(a.v0, b.v0);
  ret.v1 = _mm_add_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_adds_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_adds_epi8(a.v0, b.v0);
  ret.v1 = _mm_adds_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_adds_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_adds_epi16(a.v0, b.v0);
  ret.v1 = _mm_adds_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_adds_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_adds_epu8(a.v0, b.v0);
  ret.v1 = _mm_adds_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_adds_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_adds_epu16(a.v0, b.v0);
  ret.v1 = _mm_adds_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

#define _mm256_alignr_epi8(__A, __B, __imm)                                    \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    __m256i_internal __b = __m256i_to_internal(__B);                             \\
    _mm256_set_m128i(_mm_alignr_epi8(__a.v1, __b.v1, (__imm)),                 \\
                     _mm_alignr_epi8(__a.v0, __b.v0, (__imm)));                \\
  })

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_and_si256(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_and_si128(a.v0, b.v0);
  ret.v1 = _mm_and_si128(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_andnot_si256(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_andnot_si128(a.v0, b.v0);
  ret.v1 = _mm_andnot_si128(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_avg_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_avg_epu8(a.v0, b.v0);
  ret.v1 = _mm_avg_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_avg_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_avg_epu16(a.v0, b.v0);
  ret.v1 = _mm_avg_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_blendv_epi8(__m256i __a, __m256i __b, __m256i __mask) {
  __m256i_internal ret, a, b, mask;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  mask = __m256i_to_internal(__mask);
  ret.v0 = _mm_blendv_epi8(a.v0, b.v0, mask.v0);
  ret.v1 = _mm_blendv_epi8(a.v1, b.v1, mask.v1);
  return __m256i_from_internal(ret);
}

#define _mm256_blend_epi16(__A, __B, __imm)                                    \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    __m256i_internal __b = __m256i_to_internal(__B);                             \\
    _mm256_set_m128i(_mm_blend_epi16(__a.v1, __b.v1, (__imm)),                 \\
                     _mm_blend_epi16(__a.v0, __b.v0, (__imm)));                \\
  })

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpeq_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpeq_epi8(a.v0, b.v0);
  ret.v1 = _mm_cmpeq_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpeq_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpeq_epi16(a.v0, b.v0);
  ret.v1 = _mm_cmpeq_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpeq_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpeq_epi32(a.v0, b.v0);
  ret.v1 = _mm_cmpeq_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpeq_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpeq_epi64(a.v0, b.v0);
  ret.v1 = _mm_cmpeq_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpgt_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpgt_epi8(a.v0, b.v0);
  ret.v1 = _mm_cmpgt_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpgt_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpgt_epi16(a.v0, b.v0);
  ret.v1 = _mm_cmpgt_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpgt_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpgt_epi32(a.v0, b.v0);
  ret.v1 = _mm_cmpgt_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpgt_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpgt_epi64(a.v0, b.v0);
  ret.v1 = _mm_cmpgt_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hadd_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hadd_epi16(a.v0, b.v0);
  ret.v1 = _mm_hadd_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hadd_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hadd_epi32(a.v0, b.v0);
  ret.v1 = _mm_hadd_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hadds_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hadds_epi16(a.v0, b.v0);
  ret.v1 = _mm_hadds_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hsub_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hsub_epi16(a.v0, b.v0);
  ret.v1 = _mm_hsub_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hsub_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hsub_epi32(a.v0, b.v0);
  ret.v1 = _mm_hsub_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hsubs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hsubs_epi16(a.v0, b.v0);
  ret.v1 = _mm_hsubs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_maddubs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_maddubs_epi16(a.v0, b.v0);
  ret.v1 = _mm_maddubs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_madd_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_madd_epi16(a.v0, b.v0);
  ret.v1 = _mm_madd_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epi8(a.v0, b.v0);
  ret.v1 = _mm_max_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epi16(a.v0, b.v0);
  ret.v1 = _mm_max_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epi32(a.v0, b.v0);
  ret.v1 = _mm_max_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epu8(a.v0, b.v0);
  ret.v1 = _mm_max_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epu16(a.v0, b.v0);
  ret.v1 = _mm_max_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epu32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epu32(a.v0, b.v0);
  ret.v1 = _mm_max_epu32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epi8(a.v0, b.v0);
  ret.v1 = _mm_min_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epi16(a.v0, b.v0);
  ret.v1 = _mm_min_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epi32(a.v0, b.v0);
  ret.v1 = _mm_min_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epu8(a.v0, b.v0);
  ret.v1 = _mm_min_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epu16(a.v0, b.v0);
  ret.v1 = _mm_min_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epu32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epu32(a.v0, b.v0);
  ret.v1 = _mm_min_epu32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_movemask_epi8(__m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  return (_mm_movemask_epi8(a.v1) << 16) | _mm_movemask_epi8(a.v0);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi8_epi16(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi8_epi16(__a);
  ret.v1 = _mm_cvtepi8_epi16(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi8_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi8_epi32(__a);
  ret.v1 = _mm_cvtepi8_epi32(_mm_shuffle_epi32(__a, 0xE1));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi8_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi8_epi64(__a);
  ret.v1 = _mm_cvtepi8_epi64(_mm_srli_epi32(__a, 16));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi16_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi16_epi32(__a);
  ret.v1 = _mm_cvtepi16_epi32(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi16_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi16_epi64(__a);
  ret.v1 = _mm_cvtepi16_epi64(_mm_shuffle_epi32(__a, 0xE1));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi32_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi32_epi64(__a);
  ret.v1 = _mm_cvtepi32_epi64(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu8_epi16(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu8_epi16(__a);
  ret.v1 = _mm_cvtepu8_epi16(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu8_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu8_epi32(__a);
  ret.v1 = _mm_cvtepu8_epi32(_mm_shuffle_epi32(__a, 0xE1));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu8_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu8_epi64(__a);
  ret.v1 = _mm_cvtepu8_epi64(_mm_srli_epi32(__a, 16));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu16_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu16_epi32(__a);
  ret.v1 = _mm_cvtepu16_epi32(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu16_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu16_epi64(__a);
  ret.v1 = _mm_cvtepu16_epi64(_mm_shuffle_epi32(__a, 0xE1));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu32_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu32_epi64(__a);
  ret.v1 = _mm_cvtepu32_epi64(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mul_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mul_epi32(a.v0, b.v0);
  ret.v1 = _mm_mul_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mulhrs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mulhrs_epi16(a.v0, b.v0);
  ret.v1 = _mm_mulhrs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mulhi_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mulhi_epu16(a.v0, b.v0);
  ret.v1 = _mm_mulhi_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mulhi_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mulhi_epi16(a.v0, b.v0);
  ret.v1 = _mm_mulhi_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mullo_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mullo_epi16(a.v0, b.v0);
  ret.v1 = _mm_mullo_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mullo_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mullo_epi32(a.v0, b.v0);
  ret.v1 = _mm_mullo_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mul_epu32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mul_epu32(a.v0, b.v0);
  ret.v1 = _mm_mul_epu32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_or_si256(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_or_si128(a.v0, b.v0);
  ret.v1 = _mm_or_si128(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sad_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sad_epu8(a.v0, b.v0);
  ret.v1 = _mm_sad_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_shuffle_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_shuffle_epi8(a.v0, b.v0);
  ret.v1 = _mm_shuffle_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

#define _mm256_shuffle_epi32(__A, __imm)                                       \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_shuffle_epi32(__a.v1, (__imm)),                       \\
                     _mm_shuffle_epi32(__a.v0, (__imm)));                      \\
  })

#define _mm256_shufflehi_epi16(__A, __imm)                                     \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_shufflehi_epi16(__a.v1, (__imm)),                     \\
                     _mm_shufflehi_epi16(__a.v0, (__imm)));                    \\
  })

#define _mm256_shufflelo_epi16(__A, __imm)                                     \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_shufflelo_epi16(__a.v1, (__imm)),                     \\
                     _mm_shufflelo_epi16(__a.v0, (__imm)));                    \\
  })

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sign_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sign_epi8(a.v0, b.v0);
  ret.v1 = _mm_sign_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sign_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sign_epi16(a.v0, b.v0);
  ret.v1 = _mm_sign_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sign_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sign_epi32(a.v0, b.v0);
  ret.v1 = _mm_sign_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

#define _mm256_slli_si256(__A, __imm)                                          \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_slli_si128(__a.v1, (__imm)),                          \\
                     _mm_slli_si128(__a.v0, (__imm)));                         \\
  })

#define _mm256_bslli_epi128(__A, __imm) _mm256_slli_si256(__A, __imm)

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_slli_epi16(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_slli_epi16(a.v0, __count);
  ret.v1 = _mm_slli_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sll_epi16(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sll_epi16(a.v0, __count);
  ret.v1 = _mm_sll_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_slli_epi32(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_slli_epi32(a.v0, __count);
  ret.v1 = _mm_slli_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sll_epi32(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sll_epi32(a.v0, __count);
  ret.v1 = _mm_sll_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_slli_epi64(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_slli_epi64(a.v0, __count);
  ret.v1 = _mm_slli_epi64(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sll_epi64(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sll_epi64(a.v0, __count);
  ret.v1 = _mm_sll_epi64(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srai_epi16(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srai_epi16(a.v0, __count);
  ret.v1 = _mm_srai_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sra_epi16(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sra_epi16(a.v0, __count);
  ret.v1 = _mm_sra_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srai_epi32(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srai_epi32(a.v0, __count);
  ret.v1 = _mm_srai_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sra_epi32(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sra_epi32(a.v0, __count);
  ret.v1 = _mm_sra_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

#define _mm256_srli_si256(__A, __imm)                                          \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_srli_si128(__a.v1, (__imm)),                          \\
                     _mm_srli_si128(__a.v0, (__imm)));                         \\
  })

#define _mm256_bsrli_epi128(a, imm) _mm256_srli_si256(a, imm)

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srli_epi16(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srli_epi16(a.v0, __count);
  ret.v1 = _mm_srli_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srl_epi16(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srl_epi16(a.v0, __count);
  ret.v1 = _mm_srl_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srli_epi32(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srli_epi32(a.v0, __count);
  ret.v1 = _mm_srli_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srl_epi32(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srl_epi32(a.v0, __count);
  ret.v1 = _mm_srl_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srli_epi64(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srli_epi64(a.v0, __count);
  ret.v1 = _mm_srli_epi64(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srl_epi64(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srl_epi64(a.v0, __count);
  ret.v1 = _mm_srl_epi64(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sub_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sub_epi8(a.v0, b.v0);
  ret.v1 = _mm_sub_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sub_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sub_epi16(a.v0, b.v0);
  ret.v1 = _mm_sub_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sub_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sub_epi32(a.v0, b.v0);
  ret.v1 = _mm_sub_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sub_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sub_epi64(a.v0, b.v0);
  ret.v1 = _mm_sub_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_subs_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_subs_epi8(a.v0, b.v0);
  ret.v1 = _mm_subs_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_subs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_subs_epi16(a.v0, b.v0);
  ret.v1 = _mm_subs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_subs_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_subs_epu8(a.v0, b.v0);
  ret.v1 = _mm_subs_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_subs_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_subs_epu16(a.v0, b.v0);
  ret.v1 = _mm_subs_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpackhi_epi8(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpackhi_epi16(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpackhi_epi32(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpackhi_epi64(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpacklo_epi8(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpacklo_epi16(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpacklo_epi32(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpacklo_epi64(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_xor_si256(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_xor_si128(a.v0, b.v0);
  ret.v1 = _mm_xor_si128(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_stream_load_si256(const void* __V) {
  __m256i_internal ret;
  ret.v0 = _mm_stream_load_si128((const __m128i*)__V);
  ret.v1 = _mm_stream_load_si128((const __m128i*)(((const uint8_t*)__V) + 16));
  return __m256i_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_broadcastss_ps(__m128 __a) {
  return (__m128)wasm_i32x4_shuffle(__a, __a, 0, 0, 0, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_broadcastsd_pd(__m128d __a) {
  return (__m128d)wasm_i64x2_shuffle(__a, __a, 0, 0);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastss_ps(__m128 __a) {
  __m256_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastss_ps(__a);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastsd_pd(__m128d __a) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastsd_pd(__a);
  return __m256d_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastsi128_si256(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = __a;
  return __m256i_from_internal(ret);
}

#define _mm_broadcastsi128_si256(X) _mm256_broadcastsi128_si256(X)

#define _mm_blend_epi32(__a, __b, __imm8)                                      \\
  __extension__({                                                              \\
    (__m128i) __builtin_shufflevector((__i32x4)(__m128i)(__a),                 \\
                                      (__i32x4)(__m128i)(__b),                 \\
                                      (((__imm8) & 0x01) ? 4 : 0),             \\
                                      (((__imm8) & 0x02) ? 5 : 1),             \\
                                      (((__imm8) & 0x04) ? 6 : 2),             \\
                                      (((__imm8) & 0x08) ? 7 : 3));            \\
  })

#define _mm256_blend_epi32(__A, __B, __imm)                                    \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    __m256i_internal __b = __m256i_to_internal(__B);                             \\
    _mm256_set_m128i(_mm_blend_epi32(__a.v1, __b.v1, (__imm) >> 4),            \\
                     _mm_blend_epi32(__a.v0, __b.v0, (__imm)));                \\
  })

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_broadcastb_epi8(__m128i __a) {
  return (__m128i)wasm_i8x16_shuffle(
    __a, __a, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_broadcastw_epi16(__m128i __a) {
  return (__m128i)wasm_i16x8_shuffle(__a, __a, 0, 0, 0, 0, 0, 0, 0, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_broadcastd_epi32(__m128i __a) {
  return (__m128i)wasm_i32x4_shuffle(__a, __a, 0, 0, 0, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_broadcastq_epi64(__m128i __a) {
  return (__m128i)wasm_i64x2_shuffle(__a, __a, 0, 0);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastb_epi8(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastb_epi8(__a);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastw_epi16(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastw_epi16(__a);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastd_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastd_epi32(__a);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastq_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastq_epi64(__a);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_permutevar8x32_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  int index[8];
  int lane[8];
  for (int i = 0; i < 4; i++) {
    index[i] = ((__i32x4)b.v0)[i] & 7;
    index[i + 4] = ((__i32x4)b.v1)[i] & 7;
  }

  for (int j = 0; j < 8; j++) {
    lane[j] = index[j] < 4 ? ((__i32x4)(a.v0))[index[j]]
                           : ((__i32x4)(a.v1))[index[j] - 4];
  }

  ret.v0 = (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
  ret.v1 = (__m128i)wasm_i32x4_make(lane[4], lane[5], lane[6], lane[7]);
  return __m256i_from_internal(ret);
}

#define _mm256_permute4x64_pd(__A, __imm)                                      \\
  __extension__({                                                              \\
    __m256d_internal __a = __m256d_to_internal(__A);                             \\
    _mm256_set_m128d(                                                          \\
      (__m128d)wasm_i64x2_shuffle(                                             \\
        __a.v0, __a.v1, (((__imm) >> 4) & 3), (((__imm) >> 6) & 3)),           \\
      (__m128d)wasm_i64x2_shuffle(                                             \\
        __a.v0, __a.v1, ((__imm) & 3), (((__imm) >> 2) & 3)));                 \\
  })

static __inline__ __m256
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_permutevar8x32_ps(__m256 __a, __m256i __b) {
  __m256_internal ret;
  __m256_internal a = __m256_to_internal(__a);
  __m256i_internal b = __m256i_to_internal(__b);
  int index[8];
  float lane[8];
  for (int i = 0; i < 4; i++) {
    index[i] = ((__i32x4)b.v0)[i] & 7;
    index[i + 4] = ((__i32x4)b.v1)[i] & 7;
  }
  for (int j = 0; j < 8; j++) {
    lane[j] = index[j] < 4 ? ((__f32x4)(a.v0))[index[j]]
                           : ((__f32x4)(a.v1))[index[j] - 4];
  }
  ret.v0 = (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);
  ret.v1 = (__m128)wasm_f32x4_make(lane[4], lane[5], lane[6], lane[7]);
  return __m256_from_internal(ret);
}

#define _mm256_permute4x64_epi64(__A, __imm)                                   \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(                                                          \\
      wasm_i64x2_shuffle(                                                      \\
        __a.v0, __a.v1, (((__imm) >> 4) & 3), (((__imm) >> 6) & 3)),           \\
      wasm_i64x2_shuffle(                                                      \\
        __a.v0, __a.v1, ((__imm) & 3), (((__imm) >> 2) & 3)));                 \\
  })

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_permute2x128_si256(__m256i __a, __m256i __b, const int imm8) {
  __m256i_internal ret;
  ret.v0 = __avx_select4i(__a, __b, imm8);
  ret.v1 = __avx_select4i(__a, __b, imm8 >> 4);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_extracti128_si256(__m256i __a, const int imm8) {
  __m256i_internal a = __m256i_to_internal(__a);
  if (imm8 & 0x1) {
    return a.v1;
  } else {
    return a.v0;
  }
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_inserti128_si256(__m256i __a, __m128i __b, const int imm8) {
  __m256i_internal ret = __m256i_to_internal(__a);
  if (imm8 & 0x1) {
    ret.v1 = __b;
  } else {
    ret.v0 = __b;
  }
  return __m256i_from_internal(ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_maskload_epi32(int32_t const* __p, __m128i __m) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    uint32_t mask = ((__i32x4)__m)[i];
    lane[i] = ((mask >> 31) & 0x1) ? __p[i] : 0;
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_maskload_epi64(int64_t const* __p, __m128i __m) {
  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    uint64_t mask = ((__i64x2)__m)[i];
    lane[i] = ((mask >> 63) & 0x1) ? __p[i] : 0;
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_maskload_epi32(int const* __p, __m256i __m) {
  __m256i_internal ret, m;
  m = __m256i_to_internal(__m);
  ret.v0 = _mm_maskload_epi32(__p, m.v0);
  ret.v1 = _mm_maskload_epi32(((int32_t*)__p) + 4, m.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_maskload_epi64(long long const* __p, __m256i __m) {
  __m256i_internal ret, m;
  m = __m256i_to_internal(__m);
  ret.v0 = _mm_maskload_epi64(__p, m.v0);
  ret.v1 = _mm_maskload_epi64(((int64_t*)__p) + 2, m.v1);
  return __m256i_from_internal(ret);
}

static __inline__ void
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_maskstore_epi32(int* __p, __m128i __m, __m128i __a) {
  if ((wasm_i32x4_extract_lane(__m, 0) & 0x80000000ull) != 0)
    __p[0] = wasm_i32x4_extract_lane((v128_t)__a, 0);
  if ((wasm_i32x4_extract_lane(__m, 1) & 0x80000000ull) != 0)
    __p[1] = wasm_i32x4_extract_lane((v128_t)__a, 1);
  if ((wasm_i32x4_extract_lane(__m, 2) & 0x80000000ull) != 0)
    __p[2] = wasm_i32x4_extract_lane((v128_t)__a, 2);
  if ((wasm_i32x4_extract_lane(__m, 3) & 0x80000000ull) != 0)
    __p[3] = wasm_i32x4_extract_lane((v128_t)__a, 3);
}

static __inline__ void
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_maskstore_epi64(long long* __p, __m128i __m, __m128i __a) {
  if ((wasm_i64x2_extract_lane(__m, 0) & 0x8000000000000000ull) != 0)
    __p[0] = wasm_i64x2_extract_lane((v128_t)__a, 0);
  if ((wasm_i64x2_extract_lane(__m, 1) & 0x8000000000000000ull) != 0)
    __p[1] = wasm_i64x2_extract_lane((v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_maskstore_epi32(int* __p, __m256i __m, __m256i __a) {
  __m256i_internal m, a;
  m = __m256i_to_internal(__m);
  a = __m256i_to_internal(__a);
  _mm_maskstore_epi32(__p, m.v0, a.v0);
  _mm_maskstore_epi32(((int32_t*)__p) + 4, m.v1, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_maskstore_epi64(long long* __p, __m256i __m, __m256i __a) {
  __m256i_internal m, a;
  m = __m256i_to_internal(__m);
  a = __m256i_to_internal(__a);
  _mm_maskstore_epi64(__p, m.v0, a.v0);
  _mm_maskstore_epi64(((int64_t*)__p) + 2, m.v1, a.v1);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_sllv_epi32(__m128i __a, __m128i __count) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    uint32_t shift = ((__u32x4)__count)[i];
    lane[i] = shift < 32 ? ((__u32x4)__a)[i] << shift : 0;
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_sllv_epi32(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_sllv_epi32(a.v0, count.v0);
  ret.v1 = _mm_sllv_epi32(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_sllv_epi64(__m128i __a, __m128i __count) {

  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    uint64_t shift = (uint64_t)((__u64x2)__count)[i];
    lane[i] = shift < 64 ? ((__u64x2)__a)[i] << shift : 0;
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_sllv_epi64(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_sllv_epi64(a.v0, count.v0);
  ret.v1 = _mm_sllv_epi64(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_srav_epi32(__m128i __a, __m128i __count) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    uint32_t shift = ((__u32x4)__count)[i];
    shift = shift < 31 ? shift : 31;
    lane[i] = ((__i32x4)__a)[i] >> shift;
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_srav_epi32(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_srav_epi32(a.v0, count.v0);
  ret.v1 = _mm_srav_epi32(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_srlv_epi32(__m128i __a, __m128i __count) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    uint32_t shift = ((__u32x4)__count)[i];
    lane[i] = shift < 32 ? ((__u32x4)__a)[i] >> shift : 0;
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_srlv_epi32(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_srlv_epi32(a.v0, count.v0);
  ret.v1 = _mm_srlv_epi32(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_srlv_epi64(__m128i __a, __m128i __count) {
  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    uint64_t shift = ((__u64x2)__count)[i];
    lane[i] = shift < 64 ? ((__u64x2)__a)[i] >> shift : 0;
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_srlv_epi64(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_srlv_epi64(a.v0, count.v0);
  ret.v1 = _mm_srlv_epi64(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i32gather_pd(__m128d src,
                        const double* base_addr,
                        __m128i vindex,
                        __m128d mask,
                        const int scale) {
  double lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i64x2)mask)[i] >> 63) & 0x1) {
      double* addr =
        (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                          (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f64x2)src)[i];
    }
  }
  return (__m128d)wasm_f64x2_make(lane[0], lane[1]);
}

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i32gather_pd(__m256d __src,
                           const double* base_addr,
                           __m128i vindex,
                           __m256d __mask,
                           const int scale) {
  __m256d_internal ret, src, mask;
  src = __m256d_to_internal(__src);
  mask = __m256d_to_internal(__mask);
  ret.v0 = _mm_mask_i32gather_pd(src.v0, base_addr, vindex, mask.v0, scale);
  __m128i vindex1 = (__m128i)wasm_i32x4_shuffle(vindex, vindex, 2, 3, 0, 1);
  ret.v1 = _mm_mask_i32gather_pd(src.v1, base_addr, vindex1, mask.v1, scale);
  return __m256d_from_internal(ret);
}

static __inline__ __m128d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i64gather_pd(__m128d src,
                        const double* base_addr,
                        __m128i vindex,
                        __m128d mask,
                        const int scale) {
  double lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i64x2)mask)[i] >> 63) & 0x1) {
      double* addr =
        (double*)((uint8_t*)base_addr +
                  ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f64x2)src)[i];
    }
  }
  return (__m128d)wasm_f64x2_make(lane[0], lane[1]);
}

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i64gather_pd(__m256d __src,
                           const double* base_addr,
                           __m256i __vindex,
                           __m256d __mask,
                           const int scale) {
  __m256d_internal ret, src, mask;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  src = __m256d_to_internal(__src);
  mask = __m256d_to_internal(__mask);
  ret.v0 = _mm_mask_i64gather_pd(src.v0, base_addr, vindex.v0, mask.v0, scale);
  ret.v1 = _mm_mask_i64gather_pd(src.v1, base_addr, vindex.v1, mask.v1, scale);
  return __m256d_from_internal(ret);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i32gather_ps(__m128 src,
                        const float* base_addr,
                        __m128i vindex,
                        __m128 mask,
                        const int scale) {
  float lane[4];
  for (size_t i = 0; i < 4; i++) {
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      float* addr =
        (float*)((uint8_t*)base_addr +
                 (int64_t)(((__i32x4)vindex)[i]) * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f32x4)src)[i];
    }
  }
  return (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i32gather_ps(__m256 __src,
                           const float* base_addr,
                           __m256i __vindex,
                           __m256 __mask,
                           const int scale) {
  __m256_internal ret, src, mask;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  src = __m256_to_internal(__src);
  mask = __m256_to_internal(__mask);
  ret.v0 = _mm_mask_i32gather_ps(src.v0, base_addr, vindex.v0, mask.v0, scale);
  ret.v1 = _mm_mask_i32gather_ps(src.v1, base_addr, vindex.v1, mask.v1, scale);
  return __m256_from_internal(ret);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i64gather_ps(__m128 src,
                        const float* base_addr,
                        __m128i vindex,
                        __m128 mask,
                        const int scale) {
  float lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      float* addr =
        (float*)((uint8_t*)base_addr +
                 ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f32x4)src)[i];
    }
  }
  return (__m128)wasm_f32x4_make(lane[0], lane[1], 0, 0);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i64gather_ps(__m128 src,
                           const float* base_addr,
                           __m256i __vindex,
                           __m128 mask,
                           const int scale) {
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  float lane[4];
  __m128i current_vindex;
  for (size_t i = 0; i < 4; i++) {
    current_vindex = i < 2 ? vindex.v0 : vindex.v1;
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      float* addr =
        (float*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *
                                         (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f32x4)src)[i];
    }
  }
  return (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i32gather_epi32(__m128i src,
                           const int* base_addr,
                           __m128i vindex,
                           __m128i mask,
                           const int scale) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      int32_t* addr =
        (int32_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                           (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i32x4)src)[i];
    }
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i32gather_epi32(__m256i __src,
                              const int* base_addr,
                              __m256i __vindex,
                              __m256i __mask,
                              const int scale) {
  __m256i_internal ret, src, vindex, mask;
  src = __m256i_to_internal(__src);
  vindex = __m256i_to_internal(__vindex);
  mask = __m256i_to_internal(__mask);
  ret.v0 =
    _mm_mask_i32gather_epi32(src.v0, base_addr, vindex.v0, mask.v0, scale);
  ret.v1 =
    _mm_mask_i32gather_epi32(src.v1, base_addr, vindex.v1, mask.v1, scale);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i64gather_epi32(__m128i src,
                           const int* base_addr,
                           __m128i vindex,
                           __m128i mask,
                           const int scale) {
  int32_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      int32_t* addr =
        (int32_t*)((uint8_t*)base_addr +
                   ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i32x4)src)[i];
    }
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], 0, 0);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i64gather_epi32(__m128i src,
                              const int* base_addr,
                              __m256i __vindex,
                              __m128i mask,
                              const int scale) {
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  int32_t lane[4];
  __m128i current_vindex;
  for (size_t i = 0; i < 4; i++) {
    current_vindex = i < 2 ? vindex.v0 : vindex.v1;
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      int32_t* addr =
        (int32_t*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *
                                           (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i32x4)src)[i];
    }
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i32gather_epi64(__m128i src,
                           const long long* base_addr,
                           __m128i vindex,
                           __m128i mask,
                           const int scale) {
  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i64x2)mask)[i] >> 63) & 0x1) {
      int64_t* addr =
        (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                           (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i64x2)src)[i];
    }
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i32gather_epi64(__m256i __src,
                              const long long* base_addr,
                              __m128i vindex,
                              __m256i __mask,
                              const int scale) {
  __m256i_internal ret, src, mask;
  src = __m256i_to_internal(__src);
  mask = __m256i_to_internal(__mask);
  ret.v0 = _mm_mask_i32gather_epi64(src.v0, base_addr, vindex, mask.v0, scale);
  __m128i vindex1 = (__m128i)wasm_i32x4_shuffle(vindex, vindex, 2, 3, 0, 1);
  ret.v1 = _mm_mask_i32gather_epi64(src.v1, base_addr, vindex1, mask.v1, scale);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i64gather_epi64(__m128i src,
                           const long long* base_addr,
                           __m128i vindex,
                           __m128i mask,
                           const int scale) {
  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i64x2)mask)[i] >> 63) & 0x1) {
      int64_t* addr =
        (int64_t*)((uint8_t*)base_addr +
                   ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i64x2)src)[i];
    }
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i64gather_epi64(__m256i __src,
                              const long long* base_addr,
                              __m256i __vindex,
                              __m256i __mask,
                              const int scale) {
  __m256i_internal ret, src, vindex, mask;
  src = __m256i_to_internal(__src);
  vindex = __m256i_to_internal(__vindex);
  mask = __m256i_to_internal(__mask);
  ret.v0 =
    _mm_mask_i64gather_epi64(src.v0, base_addr, vindex.v0, mask.v0, scale);
  ret.v1 =
    _mm_mask_i64gather_epi64(src.v1, base_addr, vindex.v1, mask.v1, scale);
  return __m256i_from_internal(ret);
}

static __inline__ __m128d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i32gather_pd(const double* base_addr, __m128i vindex, const int scale) {
  double* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                (uint64_t)((uint32_t)scale));
  }
  return (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);
}

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i32gather_pd(const double* base_addr,
                      __m128i vindex,
                      const int scale) {
  __m256d_internal ret;
  double* lane[4];
  for (size_t i = 0; i < 4; i++) {
    lane[i] = (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                (uint64_t)((uint32_t)scale));
  }
  ret.v0 = (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);
  ret.v1 = (__m128d)wasm_f64x2_make(*lane[2], *lane[3]);
  return __m256d_from_internal(ret);
}

static __inline__ __m128d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i64gather_pd(const double* base_addr, __m128i vindex, const int scale) {
  double* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (double*)((uint8_t*)base_addr +
                        ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
  }
  return (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);
}

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i64gather_pd(const double* base_addr,
                      __m256i __vindex,
                      const int scale) {
  __m256d_internal ret;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  ret.v0 = _mm_i64gather_pd(base_addr, vindex.v0, scale);
  ret.v1 = _mm_i64gather_pd(base_addr, vindex.v1, scale);
  return __m256d_from_internal(ret);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i32gather_ps(const float* base_addr, __m128i vindex, const int scale) {
  float* lane[4];
  for (size_t i = 0; i < 4; i++) {
    lane[i] = (float*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                               (uint64_t)((uint32_t)scale));
  }
  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);
}

static __inline__ __m256
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i32gather_ps(const float* base_addr, __m256i __vindex, const int scale) {
  __m256_internal ret;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  ret.v0 = _mm_i32gather_ps(base_addr, vindex.v0, scale);
  ret.v1 = _mm_i32gather_ps(base_addr, vindex.v1, scale);
  return __m256_from_internal(ret);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i64gather_ps(const float* base_addr, __m128i vindex, const int scale) {
  float* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (float*)((uint8_t*)base_addr +
                       ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
  }
  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], 0, 0);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i64gather_ps(const float* base_addr, __m256i __vindex, const int scale) {
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  float* lane[4];
  __m128i current_vindex;
  for (size_t i = 0; i < 4; i++) {
    current_vindex = i < 2 ? vindex.v0 : vindex.v1;
    lane[i] = (float*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *
                                               (uint64_t)((uint32_t)scale));
  }
  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i32gather_epi32(const int* base_addr, __m128i vindex, const int scale) {
  int32_t* lane[4];
  for (size_t i = 0; i < 4; i++) {
    lane[i] = (int32_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                 (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i32gather_epi32(const int* base_addr,
                         __m256i __vindex,
                         const int scale) {
  __m256i_internal ret;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  ret.v0 = _mm_i32gather_epi32(base_addr, vindex.v0, scale);
  ret.v1 = _mm_i32gather_epi32(base_addr, vindex.v1, scale);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i64gather_epi32(const int* base_addr, __m128i vindex, const int scale) {
  int32_t* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (int32_t*)((uint8_t*)base_addr +
                         ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], 0, 0);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i64gather_epi32(const int* base_addr,
                         __m256i __vindex,
                         const int scale) {
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  int32_t* lane[4];
  __m128i current_vindex;
  for (size_t i = 0; i < 4; i++) {
    current_vindex = i < 2 ? vindex.v0 : vindex.v1;
    lane[i] =
      (int32_t*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *
                                         (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i32gather_epi64(const long long* base_addr,
                      __m128i vindex,
                      const int scale) {
  int64_t* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                 (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i32gather_epi64(const long long* base_addr,
                         __m128i vindex,
                         const int scale) {

  __m256i_internal ret;
  int64_t* lane[4];
  for (size_t i = 0; i < 4; i++) {
    lane[i] = (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                 (uint64_t)((uint32_t)scale));
  }
  ret.v0 = (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);
  ret.v1 = (__m128i)wasm_i64x2_make(*lane[2], *lane[3]);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i64gather_epi64(const long long* base_addr,
                      __m128i vindex,
                      const int scale) {
  int64_t* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (int64_t*)((uint8_t*)base_addr +
                         ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i64gather_epi64(const long long* base_addr,
                         __m256i __vindex,
                         const int scale) {
  __m256i_internal ret, vindex;
  vindex = __m256i_to_internal(__vindex);
  ret.v0 = _mm_i64gather_epi64(base_addr, vindex.v0, scale);
  ret.v1 = _mm_i64gather_epi64(base_addr, vindex.v1, scale);
  return __m256i_from_internal(ret);
}

#endif /* __emscripten_avx2intrin_h__ */
`,"wasm_simd128.h":`/*===---- wasm_simd128.h - WebAssembly portable SIMD intrinsics ------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __WASM_SIMD128_H
#define __WASM_SIMD128_H

#include <stdbool.h>
#include <stdint.h>

// User-facing type
typedef int32_t v128_t __attribute__((__vector_size__(16), __aligned__(16)));

// Internal types determined by clang builtin definitions
typedef int32_t __v128_u __attribute__((__vector_size__(16), __aligned__(1)));
typedef signed char __i8x16
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned char __u8x16
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef short __i16x8 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned short __u16x8
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef int __i32x4 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned int __u32x4
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef long long __i64x2 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned long long __u64x2
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef float __f32x4 __attribute__((__vector_size__(16), __aligned__(16)));
typedef double __f64x2 __attribute__((__vector_size__(16), __aligned__(16)));
typedef __fp16 __f16x8 __attribute__((__vector_size__(16), __aligned__(16)));

typedef signed char __i8x8 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned char __u8x8
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef short __i16x4 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned short __u16x4
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef int __i32x2 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned int __u32x2
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef float __f32x2 __attribute__((__vector_size__(8), __aligned__(8)));

#define __DEFAULT_FN_ATTRS                                                     \\
  __attribute__((__always_inline__, __nodebug__, __target__("simd128"),        \\
                 __min_vector_width__(128)))

#define __REQUIRE_CONSTANT(c)                                                  \\
  __attribute__((__diagnose_if__(!__builtin_constant_p(c),                     \\
                                 #c " must be constant", "error")))

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load(const void *__mem) {
  // UB-free unaligned access copied from xmmintrin.h
  struct __wasm_v128_load_struct {
    __v128_u __v;
  } __attribute__((__packed__, __may_alias__));
  return ((const struct __wasm_v128_load_struct *)__mem)->__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load8_splat(const void *__mem) {
  struct __wasm_v128_load8_splat_struct {
    uint8_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint8_t __v = ((const struct __wasm_v128_load8_splat_struct *)__mem)->__v;
  return (v128_t)(__u8x16){__v, __v, __v, __v, __v, __v, __v, __v,
                           __v, __v, __v, __v, __v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load16_splat(const void *__mem) {
  struct __wasm_v128_load16_splat_struct {
    uint16_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint16_t __v = ((const struct __wasm_v128_load16_splat_struct *)__mem)->__v;
  return (v128_t)(__u16x8){__v, __v, __v, __v, __v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load32_splat(const void *__mem) {
  struct __wasm_v128_load32_splat_struct {
    uint32_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint32_t __v = ((const struct __wasm_v128_load32_splat_struct *)__mem)->__v;
  return (v128_t)(__u32x4){__v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load64_splat(const void *__mem) {
  struct __wasm_v128_load64_splat_struct {
    uint64_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint64_t __v = ((const struct __wasm_v128_load64_splat_struct *)__mem)->__v;
  return (v128_t)(__u64x2){__v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_load8x8(const void *__mem) {
  struct __wasm_i16x8_load8x8_struct {
    __i8x8 __v;
  } __attribute__((__packed__, __may_alias__));
  __i8x8 __v = ((const struct __wasm_i16x8_load8x8_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_load8x8(const void *__mem) {
  struct __wasm_u16x8_load8x8_struct {
    __u8x8 __v;
  } __attribute__((__packed__, __may_alias__));
  __u8x8 __v = ((const struct __wasm_u16x8_load8x8_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_load16x4(const void *__mem) {
  struct __wasm_i32x4_load16x4_struct {
    __i16x4 __v;
  } __attribute__((__packed__, __may_alias__));
  __i16x4 __v = ((const struct __wasm_i32x4_load16x4_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_load16x4(const void *__mem) {
  struct __wasm_u32x4_load16x4_struct {
    __u16x4 __v;
  } __attribute__((__packed__, __may_alias__));
  __u16x4 __v = ((const struct __wasm_u32x4_load16x4_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_load32x2(const void *__mem) {
  struct __wasm_i64x2_load32x2_struct {
    __i32x2 __v;
  } __attribute__((__packed__, __may_alias__));
  __i32x2 __v = ((const struct __wasm_i64x2_load32x2_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_load32x2(const void *__mem) {
  struct __wasm_u64x2_load32x2_struct {
    __u32x2 __v;
  } __attribute__((__packed__, __may_alias__));
  __u32x2 __v = ((const struct __wasm_u64x2_load32x2_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load32_zero(const void *__mem) {
  struct __wasm_v128_load32_zero_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  int32_t __v = ((const struct __wasm_v128_load32_zero_struct *)__mem)->__v;
  return (v128_t)(__i32x4){__v, 0, 0, 0};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load64_zero(const void *__mem) {
  struct __wasm_v128_load64_zero_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  int64_t __v = ((const struct __wasm_v128_load64_zero_struct *)__mem)->__v;
  return (v128_t)(__i64x2){__v, 0};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load8_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load8_lane_struct {
    int8_t __v;
  } __attribute__((__packed__, __may_alias__));
  int8_t __v = ((const struct __wasm_v128_load8_lane_struct *)__mem)->__v;
  __i8x16 __ret = (__i8x16)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load16_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load16_lane_struct {
    int16_t __v;
  } __attribute__((__packed__, __may_alias__));
  int16_t __v = ((const struct __wasm_v128_load16_lane_struct *)__mem)->__v;
  __i16x8 __ret = (__i16x8)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load32_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load32_lane_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  int32_t __v = ((const struct __wasm_v128_load32_lane_struct *)__mem)->__v;
  __i32x4 __ret = (__i32x4)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load64_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load64_lane_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  int64_t __v = ((const struct __wasm_v128_load64_lane_struct *)__mem)->__v;
  __i64x2 __ret = (__i64x2)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store(void *__mem,
                                                          v128_t __a) {
  // UB-free unaligned access copied from xmmintrin.h
  struct __wasm_v128_store_struct {
    __v128_u __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store_struct *)__mem)->__v = __a;
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store8_lane(void *__mem,
                                                                v128_t __vec,
                                                                int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store8_lane_struct {
    int8_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store8_lane_struct *)__mem)->__v = ((__i8x16)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store16_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store16_lane_struct {
    int16_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store16_lane_struct *)__mem)->__v =
      ((__i16x8)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store32_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store32_lane_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store32_lane_struct *)__mem)->__v =
      ((__i32x4)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store64_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store64_lane_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store64_lane_struct *)__mem)->__v =
      ((__i64x2)__vec)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_make(int8_t __c0, int8_t __c1, int8_t __c2, int8_t __c3, int8_t __c4,
                int8_t __c5, int8_t __c6, int8_t __c7, int8_t __c8, int8_t __c9,
                int8_t __c10, int8_t __c11, int8_t __c12, int8_t __c13,
                int8_t __c14, int8_t __c15) {
  return (v128_t)(__i8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_make(uint8_t __c0, uint8_t __c1, uint8_t __c2, uint8_t __c3,
                uint8_t __c4, uint8_t __c5, uint8_t __c6, uint8_t __c7,
                uint8_t __c8, uint8_t __c9, uint8_t __c10, uint8_t __c11,
                uint8_t __c12, uint8_t __c13, uint8_t __c14, uint8_t __c15) {
  return (v128_t)(__u8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_make(int16_t __c0, int16_t __c1, int16_t __c2, int16_t __c3,
                int16_t __c4, int16_t __c5, int16_t __c6, int16_t __c7) {
  return (v128_t)(__i16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_make(uint16_t __c0, uint16_t __c1, uint16_t __c2, uint16_t __c3,
                uint16_t __c4, uint16_t __c5, uint16_t __c6, uint16_t __c7) {
  return (v128_t)(__u16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_make(int32_t __c0,
                                                            int32_t __c1,
                                                            int32_t __c2,
                                                            int32_t __c3) {
  return (v128_t)(__i32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_make(uint32_t __c0,
                                                            uint32_t __c1,
                                                            uint32_t __c2,
                                                            uint32_t __c3) {
  return (v128_t)(__u32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_make(int64_t __c0,
                                                            int64_t __c1) {
  return (v128_t)(__i64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_make(uint64_t __c0,
                                                            uint64_t __c1) {
  return (v128_t)(__u64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_make(float __c0,
                                                            float __c1,
                                                            float __c2,
                                                            float __c3) {
  return (v128_t)(__f32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_make(double __c0,
                                                            double __c1) {
  return (v128_t)(__f64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_const(int8_t __c0, int8_t __c1, int8_t __c2, int8_t __c3,
                 int8_t __c4, int8_t __c5, int8_t __c6, int8_t __c7,
                 int8_t __c8, int8_t __c9, int8_t __c10, int8_t __c11,
                 int8_t __c12, int8_t __c13, int8_t __c14, int8_t __c15)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) __REQUIRE_CONSTANT(__c8)
                    __REQUIRE_CONSTANT(__c9) __REQUIRE_CONSTANT(__c10)
                        __REQUIRE_CONSTANT(__c11) __REQUIRE_CONSTANT(__c12)
                            __REQUIRE_CONSTANT(__c13) __REQUIRE_CONSTANT(__c14)
                                __REQUIRE_CONSTANT(__c15) {
  return (v128_t)(__i8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_const(uint8_t __c0, uint8_t __c1, uint8_t __c2, uint8_t __c3,
                 uint8_t __c4, uint8_t __c5, uint8_t __c6, uint8_t __c7,
                 uint8_t __c8, uint8_t __c9, uint8_t __c10, uint8_t __c11,
                 uint8_t __c12, uint8_t __c13, uint8_t __c14, uint8_t __c15)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) __REQUIRE_CONSTANT(__c8)
                    __REQUIRE_CONSTANT(__c9) __REQUIRE_CONSTANT(__c10)
                        __REQUIRE_CONSTANT(__c11) __REQUIRE_CONSTANT(__c12)
                            __REQUIRE_CONSTANT(__c13) __REQUIRE_CONSTANT(__c14)
                                __REQUIRE_CONSTANT(__c15) {
  return (v128_t)(__u8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_const(int16_t __c0, int16_t __c1, int16_t __c2, int16_t __c3,
                 int16_t __c4, int16_t __c5, int16_t __c6, int16_t __c7)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) {
  return (v128_t)(__i16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_const(uint16_t __c0, uint16_t __c1, uint16_t __c2, uint16_t __c3,
                 uint16_t __c4, uint16_t __c5, uint16_t __c6, uint16_t __c7)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) {
  return (v128_t)(__u16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_const(int32_t __c0, int32_t __c1, int32_t __c2, int32_t __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__i32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_const(uint32_t __c0, uint32_t __c1, uint32_t __c2, uint32_t __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__u32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_const(int64_t __c0,
                                                             int64_t __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__i64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_const(uint64_t __c0,
                                                             uint64_t __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__u64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_const(float __c0, float __c1, float __c2, float __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__f32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_const(double __c0,
                                                             double __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__f64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_const_splat(int8_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i8x16){__c, __c, __c, __c, __c, __c, __c, __c,
                           __c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_const_splat(uint8_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u8x16){__c, __c, __c, __c, __c, __c, __c, __c,
                           __c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_const_splat(int16_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i16x8){__c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_const_splat(uint16_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u16x8){__c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_const_splat(int32_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_const_splat(uint32_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_const_splat(int64_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_const_splat(uint64_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_const_splat(float __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__f32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_const_splat(double __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__f64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_splat(int8_t __a) {
  return (v128_t)(__i8x16){__a, __a, __a, __a, __a, __a, __a, __a,
                           __a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_splat(uint8_t __a) {
  return (v128_t)(__u8x16){__a, __a, __a, __a, __a, __a, __a, __a,
                           __a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ int8_t __DEFAULT_FN_ATTRS wasm_i8x16_extract_lane(v128_t __a,
                                                                    int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i8x16)__a)[__i];
}

static __inline__ uint8_t __DEFAULT_FN_ATTRS wasm_u8x16_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__u8x16)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int8_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i8x16 __v = (__i8x16)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    uint8_t __b)
    __REQUIRE_CONSTANT(__i) {
  __u8x16 __v = (__u8x16)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_splat(int16_t __a) {
  return (v128_t)(__i16x8){__a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_splat(uint16_t __a) {
  return (v128_t)(__u16x8){__a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ int16_t __DEFAULT_FN_ATTRS wasm_i16x8_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i16x8)__a)[__i];
}

static __inline__ uint16_t __DEFAULT_FN_ATTRS
wasm_u16x8_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u16x8)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int16_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i16x8 __v = (__i16x8)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_replace_lane(
    v128_t __a, int __i, uint16_t __b) __REQUIRE_CONSTANT(__i) {
  __u16x8 __v = (__u16x8)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_splat(int32_t __a) {
  return (v128_t)(__i32x4){__a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_splat(uint32_t __a) {
  return (v128_t)(__u32x4){__a, __a, __a, __a};
}

static __inline__ int32_t __DEFAULT_FN_ATTRS wasm_i32x4_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i32x4)__a)[__i];
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS
wasm_u32x4_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u32x4)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int32_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i32x4 __v = (__i32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_replace_lane(
    v128_t __a, int __i, uint32_t __b) __REQUIRE_CONSTANT(__i) {
  __u32x4 __v = (__u32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_splat(int64_t __a) {
  return (v128_t)(__i64x2){__a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_splat(uint64_t __a) {
  return (v128_t)(__u64x2){__a, __a};
}

static __inline__ int64_t __DEFAULT_FN_ATTRS wasm_i64x2_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i64x2)__a)[__i];
}

static __inline__ uint64_t __DEFAULT_FN_ATTRS
wasm_u64x2_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u64x2)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int64_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i64x2 __v = (__i64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_replace_lane(
    v128_t __a, int __i, uint64_t __b) __REQUIRE_CONSTANT(__i) {
  __u64x2 __v = (__u64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_splat(float __a) {
  return (v128_t)(__f32x4){__a, __a, __a, __a};
}

static __inline__ float __DEFAULT_FN_ATTRS wasm_f32x4_extract_lane(v128_t __a,
                                                                   int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__f32x4)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    float __b)
    __REQUIRE_CONSTANT(__i) {
  __f32x4 __v = (__f32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_splat(double __a) {
  return (v128_t)(__f64x2){__a, __a};
}

static __inline__ double __DEFAULT_FN_ATTRS wasm_f64x2_extract_lane(v128_t __a,
                                                                    int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__f64x2)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    double __b)
    __REQUIRE_CONSTANT(__i) {
  __f64x2 __v = (__f64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a == (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a != (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a < (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a < (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a > (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a > (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a <= (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a <= (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a >= (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a >= (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a == (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a != (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a < (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a < (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a > (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a > (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a <= (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a <= (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a >= (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a >= (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a == (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a != (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a < (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a < (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a > (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a > (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a <= (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a <= (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a >= (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a >= (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a == (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a != (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a < (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a > (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a <= (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a >= (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a == (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a != (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a < (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a > (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a <= (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a >= (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a == (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a != (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a < (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a > (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a <= (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a >= (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_not(v128_t __a) {
  return ~__a;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_and(v128_t __a,
                                                          v128_t __b) {
  return __a & __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_or(v128_t __a,
                                                         v128_t __b) {
  return __a | __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_xor(v128_t __a,
                                                          v128_t __b) {
  return __a ^ __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_andnot(v128_t __a,
                                                             v128_t __b) {
  return __a & ~__b;
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_v128_any_true(v128_t __a) {
  return __builtin_wasm_any_true_v128((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_bitselect(v128_t __a,
                                                                v128_t __b,
                                                                v128_t __mask) {
  return (v128_t)__builtin_wasm_bitselect((__i32x4)__a, (__i32x4)__b,
                                          (__i32x4)__mask);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i8x16((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_neg(v128_t __a) {
  return (v128_t)(-(__u8x16)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i8x16_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i8x16((__i8x16)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i8x16_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i8x16((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_popcnt(v128_t __a) {
  return (v128_t)__builtin_elementwise_popcount((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i8x16)__a << (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i8x16)__a >> (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u8x16)__a >> (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u8x16)__a + (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u8x16)__a - (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_avgr(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_avgr_u_i8x16((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i16x8((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_neg(v128_t __a) {
  return (v128_t)(-(__u16x8)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i16x8_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i16x8((__i16x8)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i16x8_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i16x8((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i16x8)__a << (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i16x8)__a >> (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u16x8)__a >> (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u16x8)__a + (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__i16x8)__a - (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u16x8)__a * (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_avgr(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_avgr_u_i16x8((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i32x4((__i32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_neg(v128_t __a) {
  return (v128_t)(-(__u32x4)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i32x4_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i32x4((__i32x4)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i32x4_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i32x4((__i32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i32x4)__a << (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i32x4)__a >> (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u32x4)__a >> (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a + (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a - (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a * (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i32x4)__a, (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u32x4)__a, (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i32x4)__a, (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u32x4)__a, (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_dot_i16x8(v128_t __a,
                                                                 v128_t __b) {
  return (v128_t)__builtin_wasm_dot_s_i32x4_i16x8((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i64x2((__i64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_neg(v128_t __a) {
  return (v128_t)(-(__u64x2)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i64x2_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i64x2((__i64x2)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i64x2_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i64x2((__i64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i64x2)__a << ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i64x2)__a >> ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u64x2)__a >> ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a + (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a - (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a * (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_neg(v128_t __a) {
  return (v128_t)(-(__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a + (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a - (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a * (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_div(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a / (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_min_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_max_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_pmin(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_pmax(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_neg(v128_t __a) {
  return (v128_t)(-(__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a + (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a - (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a * (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_div(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a / (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_min_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_max_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_pmin(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_pmax(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_trunc_sat_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_s_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_trunc_sat_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_u_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_convert_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i32x4)__a, __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_convert_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u32x4)__a, __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_convert_low_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i32x2){__a[0], __a[1]}, __f64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_convert_low_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u32x2){__a[0], __a[1]}, __f64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_trunc_sat_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_sat_s_zero_f64x2_i32x4((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_trunc_sat_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_sat_u_zero_f64x2_i32x4((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_demote_f64x2_zero(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      __builtin_shufflevector((__f64x2)__a, (__f64x2){0, 0}, 0, 1, 2, 3),
      __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_promote_low_f32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__f32x2){((__f32x4)__a)[0], ((__f32x4)__a)[1]}, __f64x2);
}

#define wasm_i8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7, __c8, __c9, __c10, __c11, __c12, __c13,       \\
                           __c14, __c15)                                       \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), __c0, __c1, __c2, __c3, __c4, __c5,      \\
      __c6, __c7, __c8, __c9, __c10, __c11, __c12, __c13, __c14, __c15))

#define wasm_i16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7)                                               \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*2, (__c0)*2 + 1, (__c1)*2,        \\
      (__c1)*2 + 1, (__c2)*2, (__c2)*2 + 1, (__c3)*2, (__c3)*2 + 1, (__c4)*2,  \\
      (__c4)*2 + 1, (__c5)*2, (__c5)*2 + 1, (__c6)*2, (__c6)*2 + 1, (__c7)*2,  \\
      (__c7)*2 + 1))

#define wasm_i32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*4, (__c0)*4 + 1, (__c0)*4 + 2,    \\
      (__c0)*4 + 3, (__c1)*4, (__c1)*4 + 1, (__c1)*4 + 2, (__c1)*4 + 3,        \\
      (__c2)*4, (__c2)*4 + 1, (__c2)*4 + 2, (__c2)*4 + 3, (__c3)*4,            \\
      (__c3)*4 + 1, (__c3)*4 + 2, (__c3)*4 + 3))

#define wasm_i64x2_shuffle(__a, __b, __c0, __c1)                               \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*8, (__c0)*8 + 1, (__c0)*8 + 2,    \\
      (__c0)*8 + 3, (__c0)*8 + 4, (__c0)*8 + 5, (__c0)*8 + 6, (__c0)*8 + 7,    \\
      (__c1)*8, (__c1)*8 + 1, (__c1)*8 + 2, (__c1)*8 + 3, (__c1)*8 + 4,        \\
      (__c1)*8 + 5, (__c1)*8 + 6, (__c1)*8 + 7))

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_swizzle(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_wasm_swizzle_i8x16((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_narrow_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_s_i8x16_i16x8((__i16x8)__a,
                                                     (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_narrow_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_u_i8x16_i16x8((__i16x8)__a,
                                                     (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_narrow_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_s_i16x8_i32x4((__i32x4)__a,
                                                     (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_narrow_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_u_i16x8_i32x4((__i32x4)__a,
                                                     (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extend_low_i8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i8x8){((__i8x16)__a)[0], ((__i8x16)__a)[1], ((__i8x16)__a)[2],
               ((__i8x16)__a)[3], ((__i8x16)__a)[4], ((__i8x16)__a)[5],
               ((__i8x16)__a)[6], ((__i8x16)__a)[7]},
      __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extend_high_i8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i8x8){((__i8x16)__a)[8], ((__i8x16)__a)[9], ((__i8x16)__a)[10],
               ((__i8x16)__a)[11], ((__i8x16)__a)[12], ((__i8x16)__a)[13],
               ((__i8x16)__a)[14], ((__i8x16)__a)[15]},
      __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extend_low_u8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u8x8){((__u8x16)__a)[0], ((__u8x16)__a)[1], ((__u8x16)__a)[2],
               ((__u8x16)__a)[3], ((__u8x16)__a)[4], ((__u8x16)__a)[5],
               ((__u8x16)__a)[6], ((__u8x16)__a)[7]},
      __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extend_high_u8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u8x8){((__u8x16)__a)[8], ((__u8x16)__a)[9], ((__u8x16)__a)[10],
               ((__u8x16)__a)[11], ((__u8x16)__a)[12], ((__u8x16)__a)[13],
               ((__u8x16)__a)[14], ((__u8x16)__a)[15]},
      __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extend_low_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i16x4){((__i16x8)__a)[0], ((__i16x8)__a)[1], ((__i16x8)__a)[2],
                ((__i16x8)__a)[3]},
      __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extend_high_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i16x4){((__i16x8)__a)[4], ((__i16x8)__a)[5], ((__i16x8)__a)[6],
                ((__i16x8)__a)[7]},
      __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extend_low_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u16x4){((__u16x8)__a)[0], ((__u16x8)__a)[1], ((__u16x8)__a)[2],
                ((__u16x8)__a)[3]},
      __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extend_high_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u16x4){((__u16x8)__a)[4], ((__u16x8)__a)[5], ((__u16x8)__a)[6],
                ((__u16x8)__a)[7]},
      __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extend_low_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i32x2){((__i32x4)__a)[0], ((__i32x4)__a)[1]}, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extend_high_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i32x2){((__i32x4)__a)[2], ((__i32x4)__a)[3]}, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extend_low_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u32x2){((__u32x4)__a)[0], ((__u32x4)__a)[1]}, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extend_high_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u32x2){((__u32x4)__a)[2], ((__u32x4)__a)[3]}, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extadd_pairwise_i8x16(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i8x16_s_i16x8((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extadd_pairwise_u8x16(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i8x16_u_i16x8((__u8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extadd_pairwise_i16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i16x8_s_i32x4((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extadd_pairwise_u16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i16x8_u_i32x4((__u16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extmul_low_i8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__i16x8)wasm_i16x8_extend_low_i8x16(__a) *
                  (__i16x8)wasm_i16x8_extend_low_i8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extmul_high_i8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__i16x8)wasm_i16x8_extend_high_i8x16(__a) *
                  (__i16x8)wasm_i16x8_extend_high_i8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extmul_low_u8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__u16x8)wasm_u16x8_extend_low_u8x16(__a) *
                  (__u16x8)wasm_u16x8_extend_low_u8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extmul_high_u8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__u16x8)wasm_u16x8_extend_high_u8x16(__a) *
                  (__u16x8)wasm_u16x8_extend_high_u8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extmul_low_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__i32x4)wasm_i32x4_extend_low_i16x8(__a) *
                  (__i32x4)wasm_i32x4_extend_low_i16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extmul_high_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__i32x4)wasm_i32x4_extend_high_i16x8(__a) *
                  (__i32x4)wasm_i32x4_extend_high_i16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extmul_low_u16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__u32x4)wasm_u32x4_extend_low_u16x8(__a) *
                  (__u32x4)wasm_u32x4_extend_low_u16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extmul_high_u16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__u32x4)wasm_u32x4_extend_high_u16x8(__a) *
                  (__u32x4)wasm_u32x4_extend_high_u16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extmul_low_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__i64x2)wasm_i64x2_extend_low_i32x4(__a) *
                  (__i64x2)wasm_i64x2_extend_low_i32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extmul_high_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__i64x2)wasm_i64x2_extend_high_i32x4(__a) *
                  (__i64x2)wasm_i64x2_extend_high_i32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extmul_low_u32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__u64x2)wasm_u64x2_extend_low_u32x4(__a) *
                  (__u64x2)wasm_u64x2_extend_low_u32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extmul_high_u32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__u64x2)wasm_u64x2_extend_high_u32x4(__a) *
                  (__u64x2)wasm_u64x2_extend_high_u32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_q15mulr_sat(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_q15mulr_sat_s_i16x8((__i16x8)__a, (__i16x8)__b);
}

// Old intrinsic names supported to ease transitioning to the standard names. Do
// not use these; they will be removed in the near future.

#define __DEPRECATED_FN_ATTRS(__replacement)                                   \\
  __DEFAULT_FN_ATTRS __attribute__(                                            \\
      (deprecated("use " __replacement " instead", __replacement)))

#define __WASM_STR(X) #X

#ifdef __DEPRECATED
#define __DEPRECATED_WASM_MACRO(__name, __replacement)                         \\
  _Pragma(__WASM_STR(GCC warning(                                              \\
      "'" __name "' is deprecated: use '" __replacement "' instead")))
#else
#define __DEPRECATED_WASM_MACRO(__name, __replacement)
#endif

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load8_splat")
wasm_v8x16_load_splat(const void *__mem) {
  return wasm_v128_load8_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load16_splat")
wasm_v16x8_load_splat(const void *__mem) {
  return wasm_v128_load16_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load32_splat")
wasm_v32x4_load_splat(const void *__mem) {
  return wasm_v128_load32_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load64_splat")
wasm_v64x2_load_splat(const void *__mem) {
  return wasm_v128_load64_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_load8x8")
wasm_i16x8_load_8x8(const void *__mem) {
  return wasm_i16x8_load8x8(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_load8x8")
wasm_u16x8_load_8x8(const void *__mem) {
  return wasm_u16x8_load8x8(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_load16x4")
wasm_i32x4_load_16x4(const void *__mem) {
  return wasm_i32x4_load16x4(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_load16x4")
wasm_u32x4_load_16x4(const void *__mem) {
  return wasm_u32x4_load16x4(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i64x2_load32x2")
wasm_i64x2_load_32x2(const void *__mem) {
  return wasm_i64x2_load32x2(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u64x2_load32x2")
wasm_u64x2_load_32x2(const void *__mem) {
  return wasm_u64x2_load32x2(__mem);
}

#define wasm_v8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7, __c8, __c9, __c10, __c11, __c12, __c13,       \\
                           __c14, __c15)                                       \\
  __DEPRECATED_WASM_MACRO("wasm_v8x16_shuffle", "wasm_i8x16_shuffle")          \\
  wasm_i8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7, \\
                     __c8, __c9, __c10, __c11, __c12, __c13, __c14, __c15)

#define wasm_v16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7)                                               \\
  __DEPRECATED_WASM_MACRO("wasm_v16x8_shuffle", "wasm_i16x8_shuffle")          \\
  wasm_i16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7)

#define wasm_v32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  __DEPRECATED_WASM_MACRO("wasm_v32x4_shuffle", "wasm_i32x4_shuffle")          \\
  wasm_i32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)

#define wasm_v64x2_shuffle(__a, __b, __c0, __c1)                               \\
  __DEPRECATED_WASM_MACRO("wasm_v64x2_shuffle", "wasm_i64x2_shuffle")          \\
  wasm_i64x2_shuffle(__a, __b, __c0, __c1)

// Relaxed SIMD intrinsics

#define __RELAXED_FN_ATTRS                                                     \\
  __attribute__((__always_inline__, __nodebug__, __target__("relaxed-simd"),   \\
                 __min_vector_width__(128)))

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f32x4_relaxed_madd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f32x4((__f32x4)__a, (__f32x4)__b,
                                                   (__f32x4)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f32x4_relaxed_nmadd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f32x4((__f32x4)__a, (__f32x4)__b,
                                                    (__f32x4)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f64x2_relaxed_madd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f64x2((__f64x2)__a, (__f64x2)__b,
                                                   (__f64x2)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f64x2_relaxed_nmadd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f64x2((__f64x2)__a, (__f64x2)__b,
                                                    (__f64x2)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i8x16_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i8x16(
      (__i8x16)__a, (__i8x16)__b, (__i8x16)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i16x8(
      (__i16x8)__a, (__i16x8)__b, (__i16x8)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i32x4(
      (__i32x4)__a, (__i32x4)__b, (__i32x4)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i64x2_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i64x2(
      (__i64x2)__a, (__i64x2)__b, (__i64x2)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i8x16_relaxed_swizzle(v128_t __a, v128_t __s) {
  return (v128_t)__builtin_wasm_relaxed_swizzle_i8x16((__i8x16)__a,
                                                      (__i8x16)__s);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f32x4_relaxed_min(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_min_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f32x4_relaxed_max(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_max_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f64x2_relaxed_min(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_min_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f64x2_relaxed_max(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_max_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_trunc_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_s_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_u32x4_relaxed_trunc_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_u_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_trunc_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_s_zero_i32x4_f64x2((__f64x2)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_u32x4_relaxed_trunc_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_u_zero_i32x4_f64x2((__f64x2)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_q15mulr(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_q15mulr_s_i16x8((__i16x8)__a,
                                                        (__i16x8)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_dot_i8x16_i7x16(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_dot_i8x16_i7x16_s_i16x8((__i8x16)__a,
                                                                (__i8x16)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_dot_i8x16_i7x16_add(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_dot_i8x16_i7x16_add_s_i32x4(
      (__i8x16)__a, (__i8x16)__b, (__i32x4)__c);
}

// FP16 intrinsics
#define __FP16_FN_ATTRS                                                        \\
  __attribute__((__always_inline__, __nodebug__, __target__("fp16"),           \\
                 __min_vector_width__(128)))

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_splat(float __a) {
  return (v128_t)__builtin_wasm_splat_f16x8(__a);
}

#ifdef __wasm_fp16__
// TODO Replace the following macros with regular C functions and use normal
// target-independent vector code like the other replace/extract instructions.

#define wasm_f16x8_extract_lane(__a, __i)                                      \\
  (__builtin_wasm_extract_lane_f16x8((__f16x8)(__a), __i))

#define wasm_f16x8_replace_lane(__a, __i, __b)                                 \\
  ((v128_t)__builtin_wasm_replace_lane_f16x8((__f16x8)(__a), __i, __b))

#endif

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_neg(v128_t __a) {
  return (v128_t)(-(__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_eq(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a == (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ne(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a != (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_lt(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a < (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_gt(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a > (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_le(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a <= (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ge(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a >= (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_add(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a + (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_sub(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a - (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_mul(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a * (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_div(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a / (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_min(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)__builtin_wasm_min_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_max(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)__builtin_wasm_max_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_pmin(v128_t __a,
                                                         v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_pmax(v128_t __a,
                                                         v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS
wasm_i16x8_trunc_sat_f16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_s_i16x8_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS
wasm_u16x8_trunc_sat_f16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_u_i16x8_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_convert_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i16x8)__a, __f16x8);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_convert_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u16x8)__a, __f16x8);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_relaxed_madd(v128_t __a,
                                                                 v128_t __b,
                                                                 v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f16x8((__f16x8)__a, (__f16x8)__b,
                                                   (__f16x8)__c);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_relaxed_nmadd(v128_t __a,
                                                                  v128_t __b,
                                                                  v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f16x8((__f16x8)__a, (__f16x8)__b,
                                                    (__f16x8)__c);
}

// Deprecated intrinsics

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_swizzle")
wasm_v8x16_swizzle(v128_t __a, v128_t __b) {
  return wasm_i8x16_swizzle(__a, __b);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i8x16_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i16x8_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i32x4_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_add_sat")
wasm_i8x16_add_saturate(v128_t __a, v128_t __b) {
  return wasm_i8x16_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u8x16_add_sat")
wasm_u8x16_add_saturate(v128_t __a, v128_t __b) {
  return wasm_u8x16_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_sub_sat")
wasm_i8x16_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_i8x16_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u8x16_sub_sat")
wasm_u8x16_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_u8x16_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_add_sat")
wasm_i16x8_add_saturate(v128_t __a, v128_t __b) {
  return wasm_i16x8_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_add_sat")
wasm_u16x8_add_saturate(v128_t __a, v128_t __b) {
  return wasm_u16x8_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_sub_sat")
wasm_i16x8_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_i16x8_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_sub_sat")
wasm_u16x8_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_u16x8_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_extend_low_i8x16")
wasm_i16x8_widen_low_i8x16(v128_t __a) {
  return wasm_i16x8_extend_low_i8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_extend_high_i8x16")
wasm_i16x8_widen_high_i8x16(v128_t __a) {
  return wasm_i16x8_extend_high_i8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_extend_low_u8x16")
wasm_i16x8_widen_low_u8x16(v128_t __a) {
  return wasm_u16x8_extend_low_u8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_extend_high_u8x16")
wasm_i16x8_widen_high_u8x16(v128_t __a) {
  return wasm_u16x8_extend_high_u8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_extend_low_i16x8")
wasm_i32x4_widen_low_i16x8(v128_t __a) {
  return wasm_i32x4_extend_low_i16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_extend_high_i16x8")
wasm_i32x4_widen_high_i16x8(v128_t __a) {
  return wasm_i32x4_extend_high_i16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_extend_low_u16x8")
wasm_i32x4_widen_low_u16x8(v128_t __a) {
  return wasm_u32x4_extend_low_u16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_extend_high_u16x8")
wasm_i32x4_widen_high_u16x8(v128_t __a) {
  return wasm_u32x4_extend_high_u16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_trunc_sat_f32x4")
wasm_i32x4_trunc_saturate_f32x4(v128_t __a) {
  return wasm_i32x4_trunc_sat_f32x4(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_trunc_sat_f32x4")
wasm_u32x4_trunc_saturate_f32x4(v128_t __a) {
  return wasm_u32x4_trunc_sat_f32x4(__a);
}

// Undefine helper macros
#undef __DEFAULT_FN_ATTRS
#undef __DEPRECATED_FN_ATTRS

#endif // __WASM_SIMD128_H
`,"mm_malloc.h":`/*===---- mm_malloc.h - Allocating and Freeing Aligned Memory Blocks -------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __MM_MALLOC_H
#define __MM_MALLOC_H

#include <stdlib.h>

#ifdef _WIN32
#include <malloc.h>
#else
#ifndef __cplusplus
extern int posix_memalign(void **__memptr, size_t __alignment, size_t __size);
#else
// Some systems (e.g. those with GNU libc) declare posix_memalign with an
// exception specifier. Via an "egregious workaround" in
// Sema::CheckEquivalentExceptionSpec, Clang accepts the following as a valid
// redeclaration of glibc's declaration.
extern "C" int posix_memalign(void **__memptr, size_t __alignment, size_t __size);
#endif
#endif

#if !(defined(_WIN32) && defined(_mm_malloc))
static __inline__ void *__attribute__((__always_inline__, __nodebug__,
                                       __malloc__, __alloc_size__(1),
                                       __alloc_align__(2)))
_mm_malloc(size_t __size, size_t __align) {
  if (__align == 1) {
    return malloc(__size);
  }

  if (!(__align & (__align - 1)) && __align < sizeof(void *))
    __align = sizeof(void *);

  void *__mallocedMemory;
#if defined(__MINGW32__)
  __mallocedMemory = __mingw_aligned_malloc(__size, __align);
#elif defined(_WIN32)
  __mallocedMemory = _aligned_malloc(__size, __align);
#else
  if (posix_memalign(&__mallocedMemory, __align, __size))
    return 0;
#endif

  return __mallocedMemory;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_free(void *__p)
{
#if defined(__MINGW32__)
  __mingw_aligned_free(__p);
#elif defined(_WIN32)
  _aligned_free(__p);
#else
  free(__p);
#endif
}
#endif

#endif /* __MM_MALLOC_H */
`});var Pm="include/wasm-idle/simd",Ps="__wasm_idle_simd_target.h",Dm=`#ifndef __wasm_idle_simd_target_h__
#define __wasm_idle_simd_target_h__
#ifndef __wasm_simd128__
#undef __SSE__
#undef __SSE2__
#undef __SSE3__
#undef __SSSE3__
#undef __SSE4_1__
#undef __SSE4_2__
#undef __AVX__
#undef __AVX2__
#endif
#endif
`;function Ds(n){return`${n.replace(/\/+$/,"")}/${Pm}`}function Fs(n="",_=!0){let e=Ds(n);return["-target-feature","+simd128",...Cs,"-include",`${e}/${Ps}`,..._?["-internal-isystem",e]:[]]}function Os(n,_=""){let e=Ds(_),t=e.split("/").filter(Boolean);for(let r=1;r<=t.length;r++)n.mkdirTree(`${e.startsWith("/")?"/":""}${t.slice(0,r).join("/")}`);let a=new TextEncoder;n.mkdirTree(`${e}/emscripten`);for(let[r,s]of Object.entries(Ms)){let o=r==="xmmintrin.h"?`emscripten/${r}`:r;n.writeFile(`${e}/${o}`,a.encode(s))}n.writeFile(`${e}/xmmintrin.h`,a.encode(`#ifndef __wasm_idle_xmmintrin_h__
#define __wasm_idle_xmmintrin_h__
#include "emscripten/xmmintrin.h"
#undef _mm_malloc
#undef _mm_free
#include <mm_malloc.h>
#endif
`)),n.writeFile(`${e}/x86intrin.h`,a.encode(`#ifndef __wasm_idle_x86intrin_h__
#define __wasm_idle_x86intrin_h__
/* Wasm compatibility for SSE through AVX2; native x86-only intrinsics are excluded. */
#include <immintrin.h>
#endif
`)),n.writeFile(`${e}/${Ps}`,a.encode(Dm))}var Jt=Object.freeze({name:"clang",version:"22.1.8",revision:"ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"}),Zt=Object.freeze({path:"ostream",bytes:8445,sha256:"f193fb44780e6aed1fb4cf9da83142fcceb62efc7d4087cd051c117db12fce81"}),Us=Object.freeze({"__algorithm/ranges_contains_subrange.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H
#define _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H

#include <__algorithm/ranges_search.h>
#include <__config>
#include <__functional/identity.h>
#include <__functional/ranges_operations.h>
#include <__functional/reference_wrapper.h>
#include <__iterator/concepts.h>
#include <__iterator/indirectly_comparable.h>
#include <__iterator/projected.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__ranges/size.h>
#include <__ranges/subrange.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

namespace ranges {
struct __contains_subrange {
  template <forward_iterator _Iter1,
            sentinel_for<_Iter1> _Sent1,
            forward_iterator _Iter2,
            sentinel_for<_Iter2> _Sent2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool static operator()(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred __pred   = {},
      _Proj1 __proj1 = {},
      _Proj2 __proj2 = {}) {
    if (__first2 == __last2)
      return true;

    auto __ret = ranges::search(
        std::move(__first1), __last1, std::move(__first2), __last2, __pred, std::ref(__proj1), std::ref(__proj2));
    return __ret.empty() == false;
  }

  template <forward_range _Range1,
            forward_range _Range2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool static
  operator()(_Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) {
    if constexpr (sized_range<_Range2>) {
      if (ranges::size(__range2) == 0)
        return true;
    } else {
      if (ranges::begin(__range2) == ranges::end(__range2))
        return true;
    }

    auto __ret = ranges::search(__range1, __range2, __pred, std::ref(__proj1), std::ref(__proj2));
    return __ret.empty() == false;
  }
};

inline namespace __cpo {
inline constexpr auto contains_subrange = __contains_subrange{};
} // namespace __cpo
} // namespace ranges

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H
`,"__algorithm/ranges_ends_with.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H
#define _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H

#include <__algorithm/ranges_equal.h>
#include <__algorithm/ranges_starts_with.h>
#include <__config>
#include <__functional/identity.h>
#include <__functional/ranges_operations.h>
#include <__functional/reference_wrapper.h>
#include <__iterator/advance.h>
#include <__iterator/concepts.h>
#include <__iterator/distance.h>
#include <__iterator/indirectly_comparable.h>
#include <__iterator/reverse_iterator.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__ranges/size.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

namespace ranges {
struct __ends_with {
  template <class _Iter1, class _Sent1, class _Iter2, class _Sent2, class _Pred, class _Proj1, class _Proj2>
  _LIBCPP_HIDE_FROM_ABI static constexpr bool __ends_with_fn_impl_bidirectional(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred& __pred,
      _Proj1& __proj1,
      _Proj2& __proj2) {
    auto __rbegin1 = std::make_reverse_iterator(__last1);
    auto __rend1   = std::make_reverse_iterator(__first1);
    auto __rbegin2 = std::make_reverse_iterator(__last2);
    auto __rend2   = std::make_reverse_iterator(__first2);
    return ranges::starts_with(
        __rbegin1, __rend1, __rbegin2, __rend2, std::ref(__pred), std::ref(__proj1), std::ref(__proj2));
  }

  template <class _Iter1, class _Sent1, class _Iter2, class _Sent2, class _Pred, class _Proj1, class _Proj2>
  _LIBCPP_HIDE_FROM_ABI static constexpr bool __ends_with_fn_impl(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred& __pred,
      _Proj1& __proj1,
      _Proj2& __proj2) {
    if constexpr (std::bidirectional_iterator<_Sent1> && std::bidirectional_iterator<_Sent2> &&
                  (!std::random_access_iterator<_Sent1>) && (!std::random_access_iterator<_Sent2>)) {
      return __ends_with_fn_impl_bidirectional(__first1, __last1, __first2, __last2, __pred, __proj1, __proj2);

    } else {
      auto __n1 = ranges::distance(__first1, __last1);
      auto __n2 = ranges::distance(__first2, __last2);
      if (__n2 == 0)
        return true;
      if (__n2 > __n1)
        return false;

      return __ends_with_fn_impl_with_offset(
          std::move(__first1),
          std::move(__last1),
          std::move(__first2),
          std::move(__last2),
          __pred,
          __proj1,
          __proj2,
          __n1 - __n2);
    }
  }

  template <class _Iter1,
            class _Sent1,
            class _Iter2,
            class _Sent2,
            class _Pred,
            class _Proj1,
            class _Proj2,
            class _Offset>
  static _LIBCPP_HIDE_FROM_ABI constexpr bool __ends_with_fn_impl_with_offset(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred& __pred,
      _Proj1& __proj1,
      _Proj2& __proj2,
      _Offset __offset) {
    if constexpr (std::bidirectional_iterator<_Sent1> && std::bidirectional_iterator<_Sent2> &&
                  !std::random_access_iterator<_Sent1> && !std::random_access_iterator<_Sent2>) {
      return __ends_with_fn_impl_bidirectional(
          std::move(__first1), std::move(__last1), std::move(__first2), std::move(__last2), __pred, __proj1, __proj2);

    } else {
      ranges::advance(__first1, __offset);
      return ranges::equal(
          std::move(__first1),
          std::move(__last1),
          std::move(__first2),
          std::move(__last2),
          std::ref(__pred),
          std::ref(__proj1),
          std::ref(__proj2));
    }
  }

  template <input_iterator _Iter1,
            sentinel_for<_Iter1> _Sent1,
            input_iterator _Iter2,
            sentinel_for<_Iter2> _Sent2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires(forward_iterator<_Iter1> || sized_sentinel_for<_Sent1, _Iter1>) &&
            (forward_iterator<_Iter2> || sized_sentinel_for<_Sent2, _Iter2>) &&
            indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool operator()(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred __pred   = {},
      _Proj1 __proj1 = {},
      _Proj2 __proj2 = {}) const {
    return __ends_with_fn_impl(
        std::move(__first1), std::move(__last1), std::move(__first2), std::move(__last2), __pred, __proj1, __proj2);
  }

  template <input_range _Range1,
            input_range _Range2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires(forward_range<_Range1> || sized_range<_Range1>) && (forward_range<_Range2> || sized_range<_Range2>) &&
            indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool operator()(
      _Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) const {
    if constexpr (sized_range<_Range1> && sized_range<_Range2>) {
      auto __n1 = ranges::size(__range1);
      auto __n2 = ranges::size(__range2);
      if (__n2 == 0)
        return true;
      if (__n2 > __n1)
        return false;
      auto __offset = __n1 - __n2;

      return __ends_with_fn_impl_with_offset(
          ranges::begin(__range1),
          ranges::end(__range1),
          ranges::begin(__range2),
          ranges::end(__range2),
          __pred,
          __proj1,
          __proj2,
          __offset);

    } else {
      return __ends_with_fn_impl(
          ranges::begin(__range1),
          ranges::end(__range1),
          ranges::begin(__range2),
          ranges::end(__range2),
          __pred,
          __proj1,
          __proj2);
    }
  }
};

inline namespace __cpo {
inline constexpr auto ends_with = __ends_with{};
} // namespace __cpo
} // namespace ranges

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H
`,"__algorithm/ranges_find_last.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H
#define _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H

#include <__config>
#include <__functional/identity.h>
#include <__functional/invoke.h>
#include <__functional/ranges_operations.h>
#include <__iterator/concepts.h>
#include <__iterator/indirectly_comparable.h>
#include <__iterator/next.h>
#include <__iterator/prev.h>
#include <__iterator/projected.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__ranges/subrange.h>
#include <__utility/forward.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

namespace ranges {

template <class _Iter, class _Sent, class _Pred, class _Proj>
_LIBCPP_HIDE_FROM_ABI constexpr subrange<_Iter>
__find_last_impl(_Iter __first, _Sent __last, _Pred __pred, _Proj& __proj) {
  if (__first == __last) {
    return subrange<_Iter>(__first, __first);
  }

  if constexpr (bidirectional_iterator<_Iter>) {
    auto __last_it = ranges::next(__first, __last);
    for (auto __it = ranges::prev(__last_it); __it != __first; --__it) {
      if (__pred(std::invoke(__proj, *__it))) {
        return subrange<_Iter>(std::move(__it), std::move(__last_it));
      }
    }
    if (__pred(std::invoke(__proj, *__first))) {
      return subrange<_Iter>(std::move(__first), std::move(__last_it));
    }
    return subrange<_Iter>(__last_it, __last_it);
  } else {
    bool __found = false;
    _Iter __found_it;
    for (; __first != __last; ++__first) {
      if (__pred(std::invoke(__proj, *__first))) {
        __found    = true;
        __found_it = __first;
      }
    }

    if (__found) {
      return subrange<_Iter>(std::move(__found_it), std::move(__first));
    } else {
      return subrange<_Iter>(__first, __first);
    }
  }
}

struct __find_last {
  template <class _Type>
  struct __op {
    const _Type& __value;
    template <class _Elem>
    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {
      return std::forward<_Elem>(__elem) == __value;
    }
  };

  template <forward_iterator _Iter, sentinel_for<_Iter> _Sent, class _Type, class _Proj = identity>
    requires indirect_binary_predicate<ranges::equal_to, projected<_Iter, _Proj>, const _Type*>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>
  operator()(_Iter __first, _Sent __last, const _Type& __value, _Proj __proj = {}) {
    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Type>{__value}, __proj);
  }

  template <forward_range _Range, class _Type, class _Proj = identity>
    requires indirect_binary_predicate<ranges::equal_to, projected<iterator_t<_Range>, _Proj>, const _Type*>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>
  operator()(_Range&& __range, const _Type& __value, _Proj __proj = {}) {
    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Type>{__value}, __proj);
  }
};

struct __find_last_if {
  template <class _Pred>
  struct __op {
    _Pred& __pred;
    template <class _Elem>
    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {
      return std::invoke(__pred, std::forward<_Elem>(__elem));
    }
  };

  template <forward_iterator _Iter,
            sentinel_for<_Iter> _Sent,
            class _Proj = identity,
            indirect_unary_predicate<projected<_Iter, _Proj>> _Pred>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>
  operator()(_Iter __first, _Sent __last, _Pred __pred, _Proj __proj = {}) {
    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Pred>{__pred}, __proj);
  }

  template <forward_range _Range,
            class _Proj = identity,
            indirect_unary_predicate<projected<iterator_t<_Range>, _Proj>> _Pred>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>
  operator()(_Range&& __range, _Pred __pred, _Proj __proj = {}) {
    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Pred>{__pred}, __proj);
  }
};

struct __find_last_if_not {
  template <class _Pred>
  struct __op {
    _Pred& __pred;
    template <class _Elem>
    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {
      return !std::invoke(__pred, std::forward<_Elem>(__elem));
    }
  };

  template <forward_iterator _Iter,
            sentinel_for<_Iter> _Sent,
            class _Proj = identity,
            indirect_unary_predicate<projected<_Iter, _Proj>> _Pred>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>
  operator()(_Iter __first, _Sent __last, _Pred __pred, _Proj __proj = {}) {
    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Pred>{__pred}, __proj);
  }

  template <forward_range _Range,
            class _Proj = identity,
            indirect_unary_predicate<projected<iterator_t<_Range>, _Proj>> _Pred>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>
  operator()(_Range&& __range, _Pred __pred, _Proj __proj = {}) {
    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Pred>{__pred}, __proj);
  }
};

inline namespace __cpo {
inline constexpr auto find_last        = __find_last{};
inline constexpr auto find_last_if     = __find_last_if{};
inline constexpr auto find_last_if_not = __find_last_if_not{};
} // namespace __cpo
} // namespace ranges

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H
`,"__algorithm/ranges_fold.h":`// -*- C++ -*-
//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_FOLD_H
#define _LIBCPP___ALGORITHM_RANGES_FOLD_H

#include <__concepts/assignable.h>
#include <__concepts/constructible.h>
#include <__concepts/convertible_to.h>
#include <__concepts/invocable.h>
#include <__concepts/movable.h>
#include <__config>
#include <__functional/invoke.h>
#include <__functional/reference_wrapper.h>
#include <__iterator/concepts.h>
#include <__iterator/iterator_traits.h>
#include <__iterator/next.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__ranges/dangling.h>
#include <__type_traits/decay.h>
#include <__type_traits/invoke.h>
#include <__utility/forward.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

_LIBCPP_BEGIN_NAMESPACE_STD

#if _LIBCPP_STD_VER >= 23

namespace ranges {
template <class _Ip, class _Tp>
struct in_value_result {
  _LIBCPP_NO_UNIQUE_ADDRESS _Ip in;
  _LIBCPP_NO_UNIQUE_ADDRESS _Tp value;

  template <class _I2, class _T2>
    requires convertible_to<const _Ip&, _I2> && convertible_to<const _Tp&, _T2>
  _LIBCPP_HIDE_FROM_ABI constexpr operator in_value_result<_I2, _T2>() const& {
    return {in, value};
  }

  template <class _I2, class _T2>
    requires convertible_to<_Ip, _I2> && convertible_to<_Tp, _T2>
  _LIBCPP_HIDE_FROM_ABI constexpr operator in_value_result<_I2, _T2>() && {
    return {std::move(in), std::move(value)};
  }
};

template <class _Ip, class _Tp>
using fold_left_with_iter_result = in_value_result<_Ip, _Tp>;

template <class _Fp, class _Tp, class _Ip, class _Rp, class _Up = decay_t<_Rp>>
concept __indirectly_binary_left_foldable_impl =
    convertible_to<_Rp, _Up> &&                    //
    movable<_Tp> &&                                //
    movable<_Up> &&                                //
    convertible_to<_Tp, _Up> &&                    //
    invocable<_Fp&, _Up, iter_reference_t<_Ip>> && //
    assignable_from<_Up&, invoke_result_t<_Fp&, _Up, iter_reference_t<_Ip>>>;

template <class _Fp, class _Tp, class _Ip>
concept __indirectly_binary_left_foldable =
    copy_constructible<_Fp> &&                     //
    invocable<_Fp&, _Tp, iter_reference_t<_Ip>> && //
    __indirectly_binary_left_foldable_impl<_Fp, _Tp, _Ip, invoke_result_t<_Fp&, _Tp, iter_reference_t<_Ip>>>;

struct __fold_left_with_iter {
  template <input_iterator _Ip, sentinel_for<_Ip> _Sp, class _Tp, __indirectly_binary_left_foldable<_Tp, _Ip> _Fp>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Ip __first, _Sp __last, _Tp __init, _Fp __f) {
    using _Up = decay_t<invoke_result_t<_Fp&, _Tp, iter_reference_t<_Ip>>>;

    if (__first == __last) {
      return fold_left_with_iter_result<_Ip, _Up>{std::move(__first), _Up(std::move(__init))};
    }

    _Up __result = std::invoke(__f, std::move(__init), *__first);
    for (++__first; __first != __last; ++__first) {
      __result = std::invoke(__f, std::move(__result), *__first);
    }

    return fold_left_with_iter_result<_Ip, _Up>{std::move(__first), std::move(__result)};
  }

  template <input_range _Rp, class _Tp, __indirectly_binary_left_foldable<_Tp, iterator_t<_Rp>> _Fp>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Rp&& __r, _Tp __init, _Fp __f) {
    auto __result = operator()(ranges::begin(__r), ranges::end(__r), std::move(__init), std::ref(__f));

    using _Up = decay_t<invoke_result_t<_Fp&, _Tp, range_reference_t<_Rp>>>;
    return fold_left_with_iter_result<borrowed_iterator_t<_Rp>, _Up>{std::move(__result.in), std::move(__result.value)};
  }
};

inline constexpr auto fold_left_with_iter = __fold_left_with_iter();

struct __fold_left {
  template <input_iterator _Ip, sentinel_for<_Ip> _Sp, class _Tp, __indirectly_binary_left_foldable<_Tp, _Ip> _Fp>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Ip __first, _Sp __last, _Tp __init, _Fp __f) {
    return fold_left_with_iter(std::move(__first), std::move(__last), std::move(__init), std::ref(__f)).value;
  }

  template <input_range _Rp, class _Tp, __indirectly_binary_left_foldable<_Tp, iterator_t<_Rp>> _Fp>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Rp&& __r, _Tp __init, _Fp __f) {
    return fold_left_with_iter(ranges::begin(__r), ranges::end(__r), std::move(__init), std::ref(__f)).value;
  }
};

inline constexpr auto fold_left = __fold_left();
} // namespace ranges

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_END_NAMESPACE_STD

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_FOLD_H
`,"__algorithm/ranges_starts_with.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H
#define _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H

#include <__algorithm/in_in_result.h>
#include <__algorithm/ranges_mismatch.h>
#include <__config>
#include <__functional/identity.h>
#include <__functional/ranges_operations.h>
#include <__iterator/concepts.h>
#include <__iterator/indirectly_comparable.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

namespace ranges {
struct __starts_with {
  template <input_iterator _Iter1,
            sentinel_for<_Iter1> _Sent1,
            input_iterator _Iter2,
            sentinel_for<_Iter2> _Sent2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr bool operator()(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred __pred   = {},
      _Proj1 __proj1 = {},
      _Proj2 __proj2 = {}) {
    return __mismatch::__go(
               std::move(__first1),
               std::move(__last1),
               std::move(__first2),
               std::move(__last2),
               __pred,
               __proj1,
               __proj2)
               .in2 == __last2;
  }

  template <input_range _Range1,
            input_range _Range2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr bool
  operator()(_Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) {
    return __mismatch::__go(
               ranges::begin(__range1),
               ranges::end(__range1),
               ranges::begin(__range2),
               ranges::end(__range2),
               __pred,
               __proj1,
               __proj2)
               .in2 == ranges::end(__range2);
  }
};
inline namespace __cpo {
inline constexpr auto starts_with = __starts_with{};
} // namespace __cpo
} // namespace ranges

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H
`,"__ostream/print.h":`//===---------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===---------------------------------------------------------------------===//

#ifndef _LIBCPP___OSTREAM_PRINT_H
#define _LIBCPP___OSTREAM_PRINT_H

#include <__config>

#if _LIBCPP_HAS_LOCALIZATION

#  include <__fwd/ostream.h>
#  include <__iterator/ostreambuf_iterator.h>
#  include <__ostream/basic_ostream.h>
#  include <format>
#  include <ios>
#  include <print>
#  include <streambuf>

#  if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#    pragma GCC system_header
#  endif

_LIBCPP_BEGIN_NAMESPACE_STD

#  if _LIBCPP_STD_VER >= 23

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void
__vprint_nonunicode(ostream& __os, string_view __fmt, format_args __args, bool __write_nl) {
  // [ostream.formatted.print]/3
  // Effects: Behaves as a formatted output function
  // ([ostream.formatted.reqmts]) of os, except that:
  // - failure to generate output is reported as specified below, and
  // - any exception thrown by the call to vformat is propagated without regard
  //   to the value of os.exceptions() and without turning on ios_base::badbit
  //   in the error state of os.
  // After constructing a sentry object, the function initializes an automatic
  // variable via
  //   string out = vformat(os.getloc(), fmt, args);

  ostream::sentry __s(__os);
  if (__s) {
    string __o = std::vformat(__os.getloc(), __fmt, __args);
    if (__write_nl)
      __o += '\\n';

#    if _LIBCPP_HAS_EXCEPTIONS
    try {
#    endif // _LIBCPP_HAS_EXCEPTIONS
      if (auto __rdbuf = __os.rdbuf();
          !__rdbuf || __rdbuf->sputn(__o.data(), __o.size()) != static_cast<streamsize>(__o.size()))
        __os.setstate(ios_base::badbit | ios_base::failbit);

#    if _LIBCPP_HAS_EXCEPTIONS
    } catch (...) {
      __os.__set_badbit_and_consider_rethrow();
    }
#    endif // _LIBCPP_HAS_EXCEPTIONS
  }
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void vprint_nonunicode(ostream& __os, string_view __fmt, format_args __args) {
  std::__vprint_nonunicode(__os, __fmt, __args, false);
}

// Returns the FILE* associated with the __os.
// Returns a nullptr when no FILE* is associated with __os.
// This function is in the dylib since the type of the buffer associated
// with std::cout, std::cerr, and std::clog is only known in the dylib.
//
// This function implements part of the implementation-defined behavior
// of [ostream.formatted.print]/3
//   If the function is vprint_unicode and os is a stream that refers to
//   a terminal capable of displaying Unicode which is determined in an
//   implementation-defined manner, writes out to the terminal using the
//   native Unicode API;
// Whether the returned FILE* is "a terminal capable of displaying Unicode"
// is determined in the same way as the print(FILE*, ...) overloads.
_LIBCPP_EXPORTED_FROM_ABI FILE* __get_ostream_file(ostream& __os);

#    if _LIBCPP_HAS_UNICODE
template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI void __vprint_unicode(ostream& __os, string_view __fmt, format_args __args, bool __write_nl) {
#      if _LIBCPP_AVAILABILITY_HAS_PRINT == 0
  return std::__vprint_nonunicode(__os, __fmt, __args, __write_nl);
#      else
  FILE* __file = std::__get_ostream_file(__os);
  if (!__file || !__print::__is_terminal(__file))
    return std::__vprint_nonunicode(__os, __fmt, __args, __write_nl);

  // [ostream.formatted.print]/3
  //    If the function is vprint_unicode and os is a stream that refers to a
  //    terminal capable of displaying Unicode which is determined in an
  //    implementation-defined manner, writes out to the terminal using the
  //    native Unicode API; if out contains invalid code units, the behavior is
  //    undefined and implementations are encouraged to diagnose it. If the
  //    native Unicode API is used, the function flushes os before writing out.
  //
  // This is the path for the native API, start with flushing.
  __os.flush();

#        if _LIBCPP_HAS_EXCEPTIONS
  try {
#        endif // _LIBCPP_HAS_EXCEPTIONS
    ostream::sentry __s(__os);
    if (__s) {
#        ifndef _LIBCPP_WIN32API
      __print::__vprint_unicode_posix(__file, __fmt, __args, __write_nl, true);
#        elif _LIBCPP_HAS_WIDE_CHARACTERS
    __print::__vprint_unicode_windows(__file, __fmt, __args, __write_nl, true);
#        else
#          error "Windows builds with wchar_t disabled are not supported."
#        endif
    }

#        if _LIBCPP_HAS_EXCEPTIONS
  } catch (...) {
    __os.__set_badbit_and_consider_rethrow();
  }
#        endif // _LIBCPP_HAS_EXCEPTIONS
#      endif   // _LIBCPP_AVAILABILITY_HAS_PRINT
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void vprint_unicode(ostream& __os, string_view __fmt, format_args __args) {
  std::__vprint_unicode(__os, __fmt, __args, false);
}
#    endif // _LIBCPP_HAS_UNICODE

template <class... _Args>
_LIBCPP_HIDE_FROM_ABI void print(ostream& __os, format_string<_Args...> __fmt, _Args&&... __args) {
#    if _LIBCPP_HAS_UNICODE
  if constexpr (__print::__use_unicode_execution_charset)
    std::__vprint_unicode(__os, __fmt.get(), std::make_format_args(__args...), false);
  else
    std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), false);
#    else  // _LIBCPP_HAS_UNICODE
  std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), false);
#    endif // _LIBCPP_HAS_UNICODE
}

template <class... _Args>
_LIBCPP_HIDE_FROM_ABI void println(ostream& __os, format_string<_Args...> __fmt, _Args&&... __args) {
#    if _LIBCPP_HAS_UNICODE
  // Note the wording in the Standard is inefficient. The output of
  // std::format is a std::string which is then copied. This solution
  // just appends a newline at the end of the output.
  if constexpr (__print::__use_unicode_execution_charset)
    std::__vprint_unicode(__os, __fmt.get(), std::make_format_args(__args...), true);
  else
    std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), true);
#    else  // _LIBCPP_HAS_UNICODE
  std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), true);
#    endif // _LIBCPP_HAS_UNICODE
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void println(ostream& __os) {
  std::print(__os, "\\n");
}

#  endif // _LIBCPP_STD_VER >= 23

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_HAS_LOCALIZATION

#endif // _LIBCPP___OSTREAM_PRINT_H
`,"__type_traits/is_implicit_lifetime.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H
#define _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H

#include <__config>
#include <__type_traits/integral_constant.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_BEGIN_NAMESPACE_STD

#if _LIBCPP_STD_VER >= 23
#  if __has_builtin(__builtin_is_implicit_lifetime)

template <class _Tp>
struct _LIBCPP_NO_SPECIALIZATIONS is_implicit_lifetime : bool_constant<__builtin_is_implicit_lifetime(_Tp)> {};

template <class _Tp>
_LIBCPP_NO_SPECIALIZATIONS inline constexpr bool is_implicit_lifetime_v = __builtin_is_implicit_lifetime(_Tp);

#  endif
#endif

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H
`,"__type_traits/is_within_lifetime.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H
#define _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H

#include <__config>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_BEGIN_NAMESPACE_STD

#if _LIBCPP_STD_VER >= 26 && __has_builtin(__builtin_is_within_lifetime)
template <class _Tp>
_LIBCPP_HIDE_FROM_ABI consteval bool is_within_lifetime(const _Tp* __p) noexcept {
  return __builtin_is_within_lifetime(__p);
}
#endif

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H
`,"__type_traits/reference_converts_from_temporary.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H
#define _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H

#include <__config>
#include <__type_traits/integral_constant.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_BEGIN_NAMESPACE_STD

#if _LIBCPP_STD_VER >= 23

template <class _Tp, class _Up>
struct _LIBCPP_NO_SPECIALIZATIONS reference_converts_from_temporary
    : public bool_constant<__reference_converts_from_temporary(_Tp, _Up)> {};

template <class _Tp, class _Up>
_LIBCPP_NO_SPECIALIZATIONS inline constexpr bool reference_converts_from_temporary_v =
    __reference_converts_from_temporary(_Tp, _Up);

#endif

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H
`,"__vector/vector_bool_formatter.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H
#define _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H

#include <__concepts/same_as.h>
#include <__config>
#include <__format/formatter.h>
#include <__format/formatter_bool.h>
#include <__fwd/vector.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

template <class _Tp, class _CharT>
// Since is-vector-bool-reference is only used once it's inlined here.
  requires same_as<typename _Tp::__container, vector<bool, typename _Tp::__container::allocator_type>>
struct formatter<_Tp, _CharT> {
private:
  formatter<bool, _CharT> __underlying_;

public:
  template <class _ParseContext>
  _LIBCPP_HIDE_FROM_ABI constexpr typename _ParseContext::iterator parse(_ParseContext& __ctx) {
    return __underlying_.parse(__ctx);
  }

  template <class _FormatContext>
  _LIBCPP_HIDE_FROM_ABI typename _FormatContext::iterator format(const _Tp& __ref, _FormatContext& __ctx) const {
    return __underlying_.format(__ref, __ctx);
  }
};

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

#endif // _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H
`});async function ks(n,_){if(_?.name!==Jt.name||_.version!==Jt.version||_.revision!==Jt.revision)return!1;let e="/include/c++/v1/",t=new TextDecoder("utf-8",{fatal:!0}),a=n.readFile(`${e}${Zt.path}`);if(a===null||a.byteLength!==Zt.bytes)return!1;let r=new Uint8Array(await crypto.subtle.digest("SHA-256",Uint8Array.from(a).buffer));if(Array.from(r,m=>m.toString(16).padStart(2,"0")).join("")!==Zt.sha256)return!1;let o=[];for(let[m,d]of Object.entries(Us)){let c=`${e}${m}`,f=n.readFile(c);if(f===null)o.push([c,d]);else if(t.decode(f)!==d)throw new Error(`Clang ${_.version} C++ header differs from its pinned source: ${m}`)}let l=new TextEncoder;for(let[m,d]of o)n.mkdirTree(m.slice(0,m.lastIndexOf("/"))),n.writeFile(m,l.encode(d));return!0}var Hs=0,Fm=new TextEncoder,Om=new TextDecoder,ba=new Uint8Array(0),Gs=()=>{},va=n=>JSON.stringify(n.length>96?n.slice(0,93)+"...":n),Je=class{ready;mem=null;hostMem_=null;stdinStr;stdinBytes=ba;stdinOffset=0;stdin;stdout;trace;isTraceEnabled;instance=null;exports;out=!0;filePaths=new Set;nativeFilePaths=new Set;deletedFilePaths=new Set;fileOverlays=new Map;directoryPaths=new Set;outputDecoders=new Map;constructor(_){this.stdin=_.stdin,this.stdout=_.stdout,this.stdinStr=_.stdinStr||"",this.trace=_.trace||Gs,this.isTraceEnabled=_.isTraceEnabled;let e=se(this,"abort","host_write","host_read","memfs_log","copy_in","copy_out");this.ready=(_.fetchImpl?Dn(_.moduleUrl,_.progress,_.signal,_.maxAssetBytes,_.fetchImpl):_.maxAssetBytes!==void 0?Dn(_.moduleUrl,_.progress,_.signal,_.maxAssetBytes):_.signal?Dn(_.moduleUrl,_.progress,_.signal):Dn(_.moduleUrl,_.progress)).then(t=>WebAssembly.instantiate(t,{env:e})).then(t=>{this.instance=t,this.exports=t.exports,this.mem=new Vn(this.exports.memory),this.exports.init()})}set hostMem(_){this.outputDecoders.clear(),this.hostMem_=_}setStdinStr(_){this.stdinStr=_,this.stdinBytes=ba,this.stdinOffset=0}addDirectory(_){let e=this.normalizePath(_);this.directoryPaths.has(e)||(this.mem.check(),this.mem.write(this.exports.GetPathBuf(),_),this.exports.AddDirectoryNode(_.length),this.directoryPaths.add(e))}addFile(_,e){let t=e instanceof ArrayBuffer?e.byteLength:e.length;this.mem.check(),this.mem.write(this.exports.GetPathBuf(),_);let a=this.exports.AddFileNode(_.length,t),r=this.exports.GetFileNodeAddress(a);this.mem.check(),this.mem.write(r,e),this.fileOverlays.delete(this.normalizePath(_)),this.deletedFilePaths.delete(this.normalizePath(_)),this.filePaths.add(this.normalizePath(_)),this.nativeFilePaths.add(this.normalizePath(_))}setFile(_,e){let t=this.normalizePath(_);this.filePaths.add(t),this.deletedFilePaths.delete(t),this.fileOverlays.set(t,Uint8Array.from(e))}hasFile(_){return this.filePaths.has(this.normalizePath(_))}getFileSize(_){let e=this.normalizePath(_);if(!this.filePaths.has(e))return;let t=this.fileOverlays.get(e);return t?t.byteLength:(this.mem.check(),this.mem.write(this.exports.GetPathBuf(),e),this.exports.GetFileNodeSize(this.exports.FindNode(e.length)))}removeFile(_){let e=this.normalizePath(_);this.fileOverlays.delete(e);let t=this.filePaths.delete(e);return t&&this.nativeFilePaths.has(e)&&this.deletedFilePaths.add(e),t}isFileDeleted(_){return this.deletedFilePaths.has(this.normalizePath(_))}renameFile(_,e){let t=this.normalizePath(_),a=this.normalizePath(e);if(!this.filePaths.has(t))return!1;if(t===a)return!0;let r=this.fileOverlays.get(t)??Uint8Array.from(this.getFileContents(t));return this.fileOverlays.set(a,r),this.filePaths.add(a),this.deletedFilePaths.delete(a),this.removeFile(t),!0}tracingEnabled(){return this.trace!==Gs&&this.isTraceEnabled?.()!==!1}normalizePath(_){return _.replaceAll("\\","/").replace(/^\.\//,"").replace(/^\/+/,"")}getFileContents(_){if(!this.hasFile(_))throw new Error(`File not found: ${_}`);let e=this.fileOverlays.get(this.normalizePath(_));if(e)return e;this.mem.check(),this.mem.write(this.exports.GetPathBuf(),_);let t=this.exports.FindNode(_.length),a=this.exports.GetFileNodeAddress(t),r=this.exports.GetFileNodeSize(t);return new Uint8Array(this.mem.buffer,a,r)}abort(){throw this.trace("abort()"),new jn}host_write(_,e,t,a){this.hostMem_.check(),da(_<=2);let r=0,s="",o=this.outputDecoders.get(_);o||(o=new TextDecoder("utf-8",{ignoreBOM:!0}),this.outputDecoders.set(_,o));for(let l=0;l<t;++l){let m=this.hostMem_.read32(e);e+=4;let d=this.hostMem_.read32(e);e+=4,s+=o.decode(this.hostMem_.u8.subarray(m,m+d),{stream:!0}),r+=d}return this.hostMem_.write32(a,r),this.tracingEnabled()&&this.trace(`host_write(fd=${_}, bytes=${r}, data=${va(s)})`),this.out&&s&&this.stdout(s),Hs}flushOutput(_){let e=_===void 0?[...this.outputDecoders.keys()]:[_];for(let t of e){let a=this.outputDecoders.get(t);if(!a)continue;this.outputDecoders.delete(t);let r=a.decode();this.out&&r&&this.stdout(r)}}host_read(_,e,t,a){this.hostMem_.check(),da(_===0);let r=0;for(let s=0;s<t;++s){let o=this.hostMem_.read32(e);e+=4;let l=this.hostMem_.read32(e);if(e+=4,l===0)continue;if(this.stdinOffset===this.stdinBytes.length){let c=this.stdinStr.length?this.stdinStr:this.stdin();this.stdinStr="",this.stdinBytes=Fm.encode(c),this.stdinOffset=0}let m=Math.min(l,this.stdinBytes.length-this.stdinOffset);if(m===0)break;let d=this.stdinBytes.subarray(this.stdinOffset,this.stdinOffset+m);if(this.hostMem_.write(o,d),this.stdinOffset+=m,this.stdinOffset===this.stdinBytes.length&&(this.stdinBytes=ba,this.stdinOffset=0),r+=m,this.tracingEnabled()&&this.trace(`host_read(fd=${_}, bytes=${m}, data=${va(Om.decode(d))})`),m!==l)break}return this.hostMem_.write32(a,r),r===0&&this.tracingEnabled()&&this.trace(`host_read(fd=${_}, bytes=0)`),Hs}memfs_log(_,e){if(!this.tracingEnabled())return;this.mem.check();let t=this.mem.readStr(_,e);this.trace(`memfs_log(${va(t)})`)}copy_out(_,e,t){this.hostMem_.check();let a=new Uint8Array(this.hostMem_.buffer,_,t);this.mem.check();let r=new Uint8Array(this.mem.buffer,e,t);a.set(r)}copy_in(_,e,t){this.mem.check();let a=new Uint8Array(this.mem.buffer,_,t);this.hostMem_.check();let r=new Uint8Array(this.hostMem_.buffer,e,t);a.set(r)}};var Um=new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0});function km(n,_,e){let t=n.subarray(_,_+e),a=t.indexOf(0);return Um.decode(a<0?t:t.subarray(0,a))}function Hm(n,_){let e=new Map,t=0;for(;t<n.length;){let a=n.indexOf(32,t),r=a>t?Wn(n,t,a-t):"",s=t+Number(r),o=n.indexOf(61,a+1);if(!/^[1-9][0-9]*$/.test(r)||!Number.isSafeInteger(s)||s>n.length||n[s-1]!==10||o<=a+1||o>=s-1)throw new Error("Invalid PAX record");let l=Wn(n,a+1,o-a-1);(l==="path"||l==="size")&&e.set(l,_(n,o+1,s-o-2)),t=s}return e}function Ze(n,_){let e=_.pathEncoding==="utf-8"?km:Wn,t=n instanceof Uint8Array?n:new Uint8Array(n),a=0,r="",s=new Map,o=new Map;for(;a+512<=t.length;){let l=a;if(t[l]===0&&t.subarray(l,l+512).every(h=>h===0))return;let m=o.get("path")??s.get("path"),d=Wn(t,l+156,1),c=d==="x"||d==="g",f=d==="L",u=!c&&!f&&!m&&!r,w=u?e(t,l,100):"";zn(t,l+100,8),zn(t,l+108,8),zn(t,l+116,8);let p=zn(t,l+124,12);zn(t,l+136,12),zn(t,l+148,8);let b=u&&t[l+257]?e(t,l+345,155):"",T=o.get("size")??s.get("size");if(!c&&!f&&T&&(p=Number(T),!/^[0-9]+$/.test(T)||!Number.isSafeInteger(p)))throw new Error("Invalid PAX file size");let y=l+512;if(a=y+Math.ceil(p/512)*512,p<0||!Number.isSafeInteger(a)||a>t.length)throw new Error("TAR has a truncated or out-of-range payload");if(c){let h=d==="g"?s:o;for(let[A,E]of Hm(t.subarray(y,y+p),e))h.set(A,E);continue}if(f){r=e(t,y,p);continue}let S=m||r||(b?`${b}/${w}`:w);switch(r="",o.clear(),d){case"":if(S.endsWith("/")){_.addDirectory(S);break}case"0":_.addFile(S,t.subarray(y,y+p));break;case"5":_.addDirectory(S);break;default:throw new Error(`unsupported tar entry type: ${d}`)}}}var ga="\x1B[92m",_i="\x1B[0m",Bs="\x1B[1;93m";var Gm=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));function Ws(n){let _={clang:0,lld:0,memfs:0},e=()=>{n((_.clang+_.memfs)/2)},t=a=>({set(r){_[a]=Gm(r),e()}});return{clang:t("clang"),lld:t("lld"),memfs:t("memfs")}}var wa=(n,_)=>{let e=n?.toString().trim();if(!e)throw new Error(`${_} is required`);let t;try{t=new URL(e,typeof location<"u"?location.href:void 0)}catch{throw new Error(`${_} must be an absolute HTTP(S) URL`)}if(t.protocol!=="http:"&&t.protocol!=="https:")throw new Error(`${_} must use HTTP(S)`);return t},zs=n=>{let _=wa(n,"wasm-clang runtime base URL");return _.pathname.endsWith("/")||(_.pathname+="/"),_.hash="",_},sn=(n,_)=>new URL(_,zs(n)).toString(),Bm=(n,_)=>sn(n,_),xe=n=>zs(n).toString();var ni=n=>Bm(n,"runtime-manifest.v1.json");function Vs(n,_){let e=xe(n),t=_?.compiler.sysroot.profiles;if(t&&(typeof t.c?.asset!="string"||!t.c.asset||typeof t.cppAddon?.asset!="string"||!t.cppAddon.asset))throw new TypeError("Clang sysroot profiles require both C and C++ add-on assets");return{manifest:ni(e).toString(),memfs:sn(e,_?.compiler.memfs.asset||"bin/memfs.wasm.gz").toString(),clang:sn(e,_?.compiler.clang.asset||"bin/clang.wasm.gz").toString(),lld:sn(e,_?.compiler.lld.asset||"bin/lld.wasm.gz").toString(),sysroot:sn(e,_?.compiler.sysroot.asset||"bin/sysroot.tar.gz").toString(),...t?{cSysroot:sn(e,t.c.asset).toString(),cppAddon:sn(e,t.cppAddon.asset).toString()}:{},..._?.compiler.sysroot.printscanLongDouble?{printscanLongDouble:sn(e,_.compiler.sysroot.printscanLongDouble.asset).toString()}:{},clangdJs:sn(e,_?.clangd.js||"clangd/clangd.js").toString(),clangdWasm:sn(e,_?.clangd.wasm||"clangd/clangd.wasm.gz").toString()}}var P_=n=>n.replaceAll("\\","/").split("/").filter(_=>_&&_!=="."&&_!=="..").join("/"),En=n=>{let _=P_(n);return _.startsWith("workspace/")?_.slice(10):_};function Fn(n,_){let e=P_(_||""),t="main",a=e&&/\.[A-Za-z0-9_-]+$/.test(e)?e:`${e||t}.${n==="C"?"c":n==="OBJC"?"m":"cc"}`,r=(a.split("/").pop()||a).replace(/\.[^.]+$/,"")||t;return{input:a,obj:`${r}.o`,wasm:`${r}.wasm`}}async function $s(n){let _=typeof n=="string"?new TextEncoder().encode(n):n instanceof Uint8Array?new Uint8Array(n):new Uint8Array(n),e=await globalThis.crypto.subtle.digest("SHA-256",_);return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}async function ei(n,_,e){if(!e)throw new Error("LLDB debug compilation requires compiler provenance in the wasm-clang runtime manifest");let t=n.language||"CPP",a=En(n.activePath||"")||En(n.fileName||"")||void 0,{input:r}=Fn(t,a),s=new Map;for(let l of n.workspaceFiles||[]){let m=En(l.path);m&&s.set(m,l.content)}s.set(r,n.code);let o=[...s.entries()].sort(([l],[m])=>l<m?-1:l>m?1:0);return{kind:"dwarf",sourceRoot:"/workspace",moduleSha256:await $s(_),files:await Promise.all(o.map(async([l,m])=>({path:`/workspace/${l}`,contentSha256:await $s(m)}))),compiler:e}}var ti=65536;function ye(n){if(n!==void 0){if(!Number.isSafeInteger(n)||n<ti)throw new V_("Clang Wasm memory limit must allow at least one 64 KiB page");return Math.min(65536,Math.floor(n/ti))*ti}}function Xs(n,_){let e=8,t=n.length,a=()=>{let r=0;for(let s=0;s<35;s+=7){if(e>=t)throw new V_("Truncated Wasm memory declaration");let o=n[e++];if(s===28&&o>15)throw new V_("Invalid Wasm section length or memory declaration");if(r+=(o&127)*2**s,!(o&128))return r}throw new V_("Invalid Wasm memory declaration")};for(;e<n.length;){let r=n[e++],s=a(),o=e+s;if(o>n.length)throw new V_("Truncated Wasm section");if(r===5){if(t=o,a()!==1||a()!==1)throw new V_("Clang memory limits require one bounded wasm32 memory");let l=a(),m=a();if(e!==t||l>m||m*ti>_)throw new V_(`Wasm memory declaration exceeds the ${_} byte limit`);return}e=o}throw new V_("Clang memory limits require a bounded memory declaration")}var Ta="/include/bits/stdc++.h",pn="__wasm_idle_build/pch/stdc++.pch",Wm=[/^-[DU][A-Za-z_]/,/^-W/,/^-w$/,/^-f[a-z]/,/^-O([0-3sz]|fast)?$/,/^-std=/,/^-pedantic(-errors)?$/],js=/precompiled (header|file)|PCH file|AST file/i;async function ii(n){try{let _=n.buffer,e=_ instanceof ArrayBuffer&&!("resizable"in _&&_.resizable)?new Uint8Array(_,n.byteOffset,n.byteLength):Uint8Array.from(n);return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",e)),t=>t.toString(16).padStart(2,"0")).join("")}catch{return}}async function qs(n){let _=new TextEncoder,e=[...n].sort(([s],[o])=>s.localeCompare(o)).map(([s,o])=>({bytes:o,metadata:_.encode(JSON.stringify([s,o.byteLength])+`
`)})),t=e.reduce((s,o)=>s+o.metadata.byteLength+o.bytes.byteLength,0),a=new Uint8Array(t),r=0;for(let{metadata:s,bytes:o}of e)a.set(s,r),r+=s.byteLength,a.set(o,r),r+=o.byteLength;return ii(a)}function Ys(n){let _=n.replace(/^\uFEFF/,"");for(;;)if(_=_.replace(/^\s+/,""),_.startsWith("//")){let e=_.indexOf(`
`);if(e<0||_.slice(0,e).trimEnd().endsWith("\\"))return!1;_=_.slice(e+1)}else if(_.startsWith("/*")){let e=_.indexOf("*/",2);if(e<0)return!1;_=_.slice(e+2)}else break;return/^#[ \t]*include[ \t]*<bits\/stdc\+\+\.h>/.test(_)}function Qs(n){return n.every(_=>typeof _=="string"&&_!=="-fsyntax-only"&&Wm.some(e=>e.test(_)))}var zm="/lib/clang/8.0.1",Ks="lib/clang/8.0.1/lib/wasi",on="__wasm_idle_build",xa=new WeakSet,ya="lib/wasm32-wasi/libc-printscan-long-double.a",Vm=n=>n.some(_=>typeof _!="string"||_.startsWith("-x")||_.startsWith("@")),$m=new Set(["-target","--target","-triple","-target-feature","-target-cpu","-target-abi","-mcpu","-march","-mattr","-mthread-model","-mllvm","-pthread","-fopenmp","-msimd128","-mno-simd128","-matomics","-mno-atomics","-mmemory64","-mno-memory64","-mshared-memory","-mno-shared-memory","-mmulti-memory","-mno-multi-memory"]),Xm=["-target=","--target=","-triple=","-target-feature=","-target-cpu=","-target-abi=","-mcpu=","-march=","-mattr=","-mthread-model=","-mllvm="],Js=new TextEncoder;function Zs(n){if(/\p{Surrogate}/u.test(n))throw new URIError("URI malformed");return n}function jm(n,_){let e=[...n],t=_,a,r=!1;for(let s=0;s<n.length;s+=1){let o=n[s],l=n[s+1];if(t){e[s]=" ",o==="*"&&l==="/"&&(e[s+1]=" ",s+=1,t=!1);continue}if(a){e[s]=" ",r?r=!1:o==="\\"?r=!0:o===a&&(a=void 0);continue}if(o==="/"&&l==="*"){e[s]=" ",e[s+1]=" ",s+=1,t=!0;continue}if(o==="/"&&l==="/"){for(let m=s;m<n.length;m+=1)e[m]=" ";break}(o==='"'||o==="'")&&(e[s]=" ",a=o)}return{line:e.join(""),inBlockComment:t}}var Aa=class{ready;memfs;stdout;moduleCache;moduleLoads;showTiming;log;debug=!1;debugBreakpoints=new Set;debugPauseOnEntry=!1;debugBuffer;debugInterruptBuffer;debugWatchBuffer;debugWatchResultBuffer;onDebugEvent;debugVariableMetadata={};debugGlobalMetadata=[];debugFunctionMetadata={};lastBuildKey="";precompiledHeaderPlan;usedPrecompiledHeader=!1;mountedPrecompiledHeaderKey="";path;assetUrls;compilerConfig;wasm;lastArtifactPath="main.wasm";traceStartedAt=0;progress;maxAssetBytes;signal;fetchImpl;cppSysrootReady;printscanLongDoubleReady;persistentCache;sysrootFingerprints=[];runtimeHeaders=new Map;pchFingerprint;mountedWorkspace=new Map;workspaceOverridesSystemHeaders=!1;simdCompatibility=!1;constructor(_){let e=_.maxAssetBytes??Te;if(!Number.isSafeInteger(e)||e<=0)throw new TypeError("Clang maxAssetBytes must be a positive safe integer");this.maxAssetBytes=e,this.signal=_.signal,this.fetchImpl=_.fetchImpl,this.persistentCache=_.persistentCache,this.moduleCache={},this.moduleLoads={},this.stdout=_.stdout||(()=>{}),this.showTiming=_.showTiming||!1,this.log=_.log||!1,this.path=_.runtimeBaseUrl.toString(),this.assetUrls=Vs(this.path,_.manifest),this.compilerConfig=_.manifest?.compiler,this.onDebugEvent=_.onDebugEvent,this.progress=Ws(l=>_.progress?.(l)),this.memfs=new Je({stdout:this.stdout,stdin:_.stdin||(()=>""),moduleUrl:this.assetUrls.memfs,progress:this.progress.memfs,signal:_.signal,fetchImpl:_.fetchImpl,maxAssetBytes:e,trace:l=>this.trace(l),isTraceEnabled:()=>this.debug&&this.log});let t=this.getModule(this.assetUrls.clang,this.progress.clang,_.signal),a=this.assetUrls.cSysroot||this.assetUrls.sysroot,r=this.fetchImpl?fn(a,void 0,e,_.signal,this.fetchImpl):_.signal?fn(a,void 0,e,_.signal):fn(a,void 0,e),o=Promise.all([this.memfs.ready,r]).then(async([,l])=>{this.sysrootFingerprints.push(ii(l)),await this.hostLogAsync(`Untarring ${a}`,Promise.resolve().then(()=>(_.signal?.throwIfAborted(),Ze(l,this.memfs)))),_.signal?.throwIfAborted(),Ls({readFile:d=>this.memfs.hasFile(d)?this.memfs.getFileContents(d.replace(/^\/+/,"")):null,mkdirTree:d=>this.memfs.addDirectory(d.replace(/^\/+/,"")),writeFile:(d,c)=>this.installRuntimeHeader(d,c)},this.compilerConfig?.provenance,this.compilerConfig?.resourceDir)&&(Os({mkdirTree:d=>this.memfs.addDirectory(d.replace(/^\/+/,"")),writeFile:(d,c)=>this.installRuntimeHeader(d,c)}),this.simdCompatibility=!0),this.assetUrls.cppAddon||await this.installCppHeaders()});this.ready=Promise.all([t,o]).then(()=>{})}ensureCppSysroot(){let _=this.assetUrls.cppAddon;if(!_)return this.ready;if(this.cppSysrootReady)return this.cppSysrootReady;let e=this.fetchImpl?fn(_,void 0,this.maxAssetBytes,this.signal,this.fetchImpl):this.signal?fn(_,void 0,this.maxAssetBytes,this.signal):fn(_,void 0,this.maxAssetBytes),t=Promise.all([this.ready,e]).then(async([,a])=>{this.sysrootFingerprints.push(ii(a)),await this.hostLogAsync(`Untarring ${_}`,Promise.resolve().then(()=>(this.signal?.throwIfAborted(),Ze(a,{addDirectory:r=>this.memfs.addDirectory(r),addFile:(r,s)=>this.installSysrootFile(r,s)})))),this.signal?.throwIfAborted(),await this.installCppHeaders()});return this.cppSysrootReady=t,e.catch(()=>{this.cppSysrootReady===t&&(this.cppSysrootReady=void 0)}),t}prefetch(_="CPP"){_!=="C"&&this.ensureCppSysroot().catch(()=>{}),this.ready.then(()=>{this.signal?.aborted||(this.getModule(this.assetUrls.lld).catch(()=>{}),this.prepareLongDoubleLinkArgs().catch(()=>{}))},()=>{})}async installCppHeaders(){Ns({addDirectory:_=>this.memfs.addDirectory(_),addFile:(_,e)=>this.installRuntimeHeader(_,new TextEncoder().encode(e))}),await ks({readFile:_=>{let e=_.replace(/^\/+/,"");return this.mountedWorkspace.has(e)?this.mountedWorkspace.get(e)??null:this.memfs.hasFile(e)?this.memfs.getFileContents(e):null},mkdirTree:_=>this.memfs.addDirectory(_.replace(/^\/+/,"")),writeFile:(_,e)=>this.installRuntimeHeader(_,e)},this.compilerConfig?.provenance)}installSysrootFile(_,e){if(this.mountedWorkspace.size){let t=P_(_);if(this.mountedWorkspace.has(t)){this.mountedWorkspace.set(t,Uint8Array.from(e));return}}this.memfs.addFile(_,e)}installRuntimeHeader(_,e){let t=_.replace(/^\/+/,"");this.installSysrootFile(t,e),this.runtimeHeaders.set(t,Uint8Array.from(e))}async getCompilerFingerprint(){return Zr(await this.getModule(this.assetUrls.clang))}async getPrecompiledHeaderFingerprint(){return this.pchFingerprint||(this.pchFingerprint=Promise.all([this.getCompilerFingerprint(),Promise.all(this.sysrootFingerprints),qs(this.runtimeHeaders)]).then(([_,e,t])=>_&&t&&e.length&&e.every(a=>!!a)?{compiler:_,sysroot:e,runtimeHeaders:t}:void 0).catch(()=>{})),this.pchFingerprint}async prepareLongDoubleLinkArgs(){await this.ready;let _=this.assetUrls.printscanLongDouble;if(_&&!this.memfs.hasFile(ya)){if(!this.printscanLongDoubleReady){let e=(this.fetchImpl?fn(_,void 0,this.maxAssetBytes,this.signal,this.fetchImpl):this.signal?fn(_,void 0,this.maxAssetBytes,this.signal):fn(_,void 0,this.maxAssetBytes)).then(t=>{this.signal?.throwIfAborted(),this.memfs.addFile(ya,t)});this.printscanLongDoubleReady=e,e.catch(()=>{this.printscanLongDoubleReady===e&&(this.printscanLongDoubleReady=void 0)})}await this.printscanLongDoubleReady}return this.memfs.hasFile(ya)?["-lc-printscan-long-double"]:[]}hostLog(_){if(!this.log)return;let e=`${Bs}>${_i} `;this.stdout(`${e}${_}`)}beginTrace(_){this.debug=_,this.traceStartedAt=Date.now()}trace(_){if(!this.debug||!this.log)return;let e=Date.now()-this.traceStartedAt;this.stdout(`\x1B[2m[debug +${e}ms] ${_}\x1B[0m
`)}async hostLogAsync(_,e){let t=+new Date;this.hostLog(`${_}...`);let a=await e,r=+new Date;return this.log&&this.stdout(" done."),this.showTiming&&this.stdout(` ${ga}(${r-t}ms)${_i}
`),this.log&&this.stdout(`
`),a}async getModule(_,e,t=this.signal){if(this.moduleCache[_])return this.moduleCache[_];let a=this.moduleLoads[_];if(a)return await a;let r=this.hostLogAsync(`Fetching and compiling ${_}`,this.fetchImpl?Dn(_,e,t,this.maxAssetBytes,this.fetchImpl):Dn(_,e,t,this.maxAssetBytes)).then(s=>(this.moduleCache[_]=s,delete this.moduleLoads[_],s),s=>{throw delete this.moduleLoads[_],s});return this.moduleLoads[_]=r,await r}addWorkspaceDirectories(_,e=new Set){let t=P_(_).split("/").slice(0,-1),a="";for(let r of t)a=a?`${a}/${r}`:r,e.has(a)||(this.memfs.addDirectory(a),e.add(a))}addWorkspaceFiles(_=[],e=""){let t=new Set,a=P_(e);for(let r of _){let s=P_(r.path);!s||s===a||((s.startsWith("include/")||s.startsWith("lib/clang/"))&&(this.workspaceOverridesSystemHeaders=!0),this.addWorkspaceDirectories(s,t),this.memfs.addFile(s,Js.encode(Zs(r.content))))}}async compile(_){let e=P_(_.input||"main.cc")||"main.cc",t=_.code,a=_.obj,r=_.language==="C"?"C":_.language==="OBJC"?"OBJC":"CPP",s=_.compileArgs??_.args??[],{languageArg:o,standardArg:l}=Is(r,_),m=H_(_),d=m==="trace",c=m==="lldb";if(c)for(let E of s){if(typeof E!="string")throw new TypeError("LLDB compile arguments must be strings");if($m.has(E)||Xm.some(g=>E.startsWith(g)))throw new Error(`LLDB compile argument ${JSON.stringify(E)} cannot change the WAMR debug target profile`)}let f=m==="none"?_.opt||"2":"0";if(d){let E=t.split(`
`),g=!1,x=E.map(V=>{let $=jm(V,g);return g=$.inBlockComment,$.line}),I=V=>{if(/^(?:do|else)$/.test(V))return!0;if(!/^(?:else\s+)?(?:if|for|while)\s*\(/.test(V))return!1;let $=V.indexOf("("),K=0;for(let h_=$;h_<V.length;h_+=1)if(V[h_]==="("&&(K+=1),V[h_]===")"&&(K-=1,K===0))return V.slice(h_+1).trim()==="";return!1},R=new Set,C=!1,F=!1;for(let V=0;V<x.length;V+=1){let $=x[V].trim();if(!$)continue;let K=F,h_=K;K&&$.includes(";")&&(F=!1),C&&(C=!1,$!=="{"&&(h_=!0,!$.includes(";")&&!$.includes("{")&&!I($)&&(F=!0))),/^while\s*\(.*\)\s*;$/.test($)&&(h_=!0),h_&&R.add(V),I($)&&(C=!0)}let O=0,M=0,L=0,W=1,D=1,P=new Map,H=new Map,s_=new Map,__,n_=new Map,d_="",E_=[],c_=!1;for(let V of E){let $=V;if(c_){let w_=$.indexOf("*/");if(w_===-1)continue;$=$.slice(w_+2),c_=!1}let K=$.indexOf("/*");if(K!==-1){let w_=$.indexOf("*/",K+2);w_===-1?(c_=!0,$=$.slice(0,K)):$=$.slice(0,K)+$.slice(w_+2)}let h_=$.indexOf("//");h_!==-1&&($=$.slice(0,h_));let q_=$.trim();if(!d_){let w_=q_.match(/^struct\s+([A-Za-z_]\w*)\s*\{$/);w_?.[1]&&(d_=w_[1],E_=[]);continue}if(q_==="};"){let w_=0,K_=1,In=[];for(let Tn of E_){let dn=Tn.kind==="double"?8:Tn.kind==="bool"||Tn.kind==="char"?1:4;w_%dn!==0&&(w_+=dn-w_%dn),In.push({name:Tn.name,kind:Tn.kind,offset:w_}),w_+=dn,K_=Math.max(K_,dn)}w_%K_!==0&&(w_+=K_-w_%K_),n_.set(d_,{fields:In,size:Math.max(w_,1)}),d_="",E_=[];continue}let U=q_.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/);if(U)for(let w_ of U[2].split(",")){let K_=w_.split("=")[0]?.trim()||"";if(!K_||/[*&\[]/.test(K_))continue;let In=K_.match(/([A-Za-z_]\w*)\s*$/)?.[1];In&&E_.push({name:In,kind:U[1]})}}this.debugVariableMetadata={},this.debugGlobalMetadata=[],this.debugFunctionMetadata={};let D_=[],z_=r==="CPP"?'extern "C" ':"",wn=[`${z_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_enter"))) void __wasm_idle_debug_enter(int functionId, int line);`,`${z_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_leave"))) void __wasm_idle_debug_leave(int functionId);`,`${z_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_num"))) void __wasm_idle_debug_value_num(int functionId, int slot, double value);`,`${z_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_bool"))) void __wasm_idle_debug_value_bool(int functionId, int slot, int value);`,`${z_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_addr"))) void __wasm_idle_debug_value_addr(int functionId, int slot, int value);`,`${z_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_text"))) void __wasm_idle_debug_value_text(int functionId, int slot, const char* ptr, int len);`,`${z_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_line"))) void __wasm_idle_debug_line(int functionId, int line);`],u_=r==="CPP"?["#include <cstdio>","#include <iostream>","#include <map>","#include <set>","#include <string>","#include <type_traits>","#include <vector>",...wn,"template <typename T>","static inline std::string __wasm_idle_debug_format_value(const T& value) {",'    if constexpr (std::is_same_v<T, bool>) return value ? "true" : "false";',`    else if constexpr (std::is_same_v<T, char>) return std::string("'") + value + "'";`,"    else if constexpr (std::is_same_v<T, signed char> || std::is_same_v<T, unsigned char>) return std::to_string((int)value);","    else if constexpr (std::is_integral_v<T> || std::is_floating_point_v<T>) return std::to_string(value);",'    else return "?";',"}","template <typename T>","static inline void __wasm_idle_debug_emit_vector(int functionId, int slot, const std::vector<T>& values) {",'    std::string text = "[";',"    int count = 0;","    for (const auto& value : values) {",'        if (count > 0) text += ", ";','        if (count >= 8) { text += "..."; break; }',"        text += __wasm_idle_debug_format_value(value);","        count += 1;","    }",'    text += "]";',"    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());","}","template <typename T>","static inline void __wasm_idle_debug_emit_set(int functionId, int slot, const std::set<T>& values) {",'    std::string text = "{";',"    int count = 0;","    for (const auto& value : values) {",'        if (count > 0) text += ", ";','        if (count >= 8) { text += "..."; break; }',"        text += __wasm_idle_debug_format_value(value);","        count += 1;","    }",'    text += "}";',"    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());","}","template <typename K, typename V>","static inline void __wasm_idle_debug_emit_map(int functionId, int slot, const std::map<K, V>& values) {",'    std::string text = "{";',"    int count = 0;","    for (const auto& entry : values) {",'        if (count > 0) text += ", ";','        if (count >= 8) { text += "..."; break; }',"        text += __wasm_idle_debug_format_value(entry.first);",'        text += ": ";',"        text += __wasm_idle_debug_format_value(entry.second);","        count += 1;","    }",'    text += "}";',"    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());","}"]:["#include <stdio.h>",...wn];for(let V=0;V<E.length;V+=1){let $=E[V],K=$.match(/^\s*/)?.[0]||"",h_=$,q_=x[V],U=q_.trim(),w_=R.has(V),K_=M>0&&O>=M,In=M===0&&O===0&&!U.includes("(")&&!U.startsWith("#"),Tn=/^(while|if|for)\s*\(/.test(U)&&!U.includes("{"),dn=[],Nn=[],qa=new Set,Li=In&&U.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/);if(Li){let T_=Li[1]==="bool"?"bool":"number",N_=[],U_="",Q=0;for(let j of Li[2]){if(j===","&&Q===0){U_.trim()&&N_.push(U_.trim()),U_="";continue}j==="{"&&(Q+=1),j==="}"&&(Q=Math.max(0,Q-1)),U_+=j}U_.trim()&&N_.push(U_.trim());for(let j of N_){let[J]=j.split("="),b_=J?.trim()||"";if(/[*&\[]/.test(b_))continue;let t_=b_.match(/([A-Za-z_]\w*)\s*$/)?.[1];if(!t_)continue;let m_=D++;H.set(t_,{slot:m_,kind:T_,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugGlobalMetadata=[...this.debugGlobalMetadata,{slot:m_,name:t_,kind:T_,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}],D_.push(`${T_==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(0, ${m_}, ${t_});`)}}let ne=In&&U.match(/^(?:const\s+)?([A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s*\[(\d+)\]\s*(?:=.*)?;$/);if(ne){let T_=n_.get(ne[1]);if(T_){let N_=D++;this.debugGlobalMetadata=[...this.debugGlobalMetadata,{slot:N_,name:ne[2],kind:"array",length:Number(ne[3]),dimensions:[Number(ne[3])],structFields:T_.fields,structSize:T_.size,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}],D_.push(`__wasm_idle_debug_value_addr(0, ${N_}, (int)((unsigned long long)(${ne[2]})));`)}}if(K_&&!w_&&U&&!U.startsWith("#")&&U!=="{"&&U!=="}"&&!U.startsWith("else")&&!U.startsWith("case ")&&U!=="case"&&!U.startsWith("default")&&!U.startsWith("catch")&&!/^(public|private|protected)\s*:/.test(U)&&!U.endsWith(":")&&!U.includes(" else ")){dn.push(`${K}__wasm_idle_debug_line(${L}, ${V+1});`);let T_=U.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/),N_=U.match(/^(?:const\s+)?(?:(?:std::)?(vector|set|map))\s*<(.+)>\s+([A-Za-z_]\w*)\s*(?:=.*)?;$/);if(N_&&L){let Q=D++,j=N_[1],J=N_[3];qa.add(J),s_.set(J,{slot:Q,container:j,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[L]=[...this.debugVariableMetadata[L]||[],{slot:Q,name:J,kind:"text",fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}],Nn.push(`${K}__wasm_idle_debug_emit_${j}(${L}, ${Q}, ${J});`)}if(T_&&L){let Q=T_[1]==="bool"?"bool":"number",j=[],J="",b_=0,t_=0;for(let m_ of T_[2]){if(m_===","&&b_===0&&t_===0){J.trim()&&j.push(J.trim()),J="";continue}m_==="("&&(b_+=1),m_===")"&&(b_=Math.max(0,b_-1)),m_==="{"&&(t_+=1),m_==="}"&&(t_=Math.max(0,t_-1)),J+=m_}J.trim()&&j.push(J.trim());for(let m_ of j){let[A_]=m_.split("="),o_=A_?.trim()||"",R_=[];for(let S_ of o_.matchAll(/\[(\d+)\]/g))R_.push(Number(S_[1]));let L_=o_.match(/([A-Za-z_]\w*)\s*(?=\[\d+\])/);if(R_.length&&L_){let S_=D++;this.debugVariableMetadata[L]=[...this.debugVariableMetadata[L]||[],{slot:S_,name:L_[1],kind:"array",elementKind:T_[1],length:R_[0],dimensions:R_,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}],Nn.push(`${K}__wasm_idle_debug_value_addr(${L}, ${S_}, (int)((unsigned long long)(${L_[1]})));`);continue}if(/[*&]/.test(o_))continue;let Y_=o_.match(/([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?$/)?.[1];if(Y_){if(!P.has(Y_)){let S_=D++;P.set(Y_,{slot:S_,kind:Q,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[L]=[...this.debugVariableMetadata[L]||[],{slot:S_,name:Y_,kind:Q,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}]}if(m_.includes("=")){let S_=P.get(Y_);S_&&Nn.push(`${K}${S_.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${L}, ${S_.slot}, ${Y_});`)}}}}let U_=U.match(/^for\s*\(\s*(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+([A-Za-z_]\w*)\s*=/);if(U_&&L){let Q=U_[1]==="bool"?"bool":"number",j=U_[2];if(!P.has(j)){let J=D++;P.set(j,{slot:J,kind:Q,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[L]=[...this.debugVariableMetadata[L]||[],{slot:J,name:j,kind:Q,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}]}}if(!Tn){for(let[Q,j]of s_){if(qa.has(Q))continue;let J=Q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");new RegExp(`\\b${J}\\b`).test(U)&&Nn.push(`${K}__wasm_idle_debug_emit_${j.container}(${L}, ${j.slot}, ${Q});`)}for(let[Q,j]of P){let J=Q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");U.startsWith("for")&&j.toLine===V+1||(new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${J}\\b`).test(U)||new RegExp(`\\b${J}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(U)||new RegExp(`&\\s*${J}\\b`).test(U)||new RegExp(`\\b(?:cin|std::cin)\\b[^;]*>>\\s*${J}\\b`).test(U))&&Nn.push(`${K}${j.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${L}, ${j.slot}, ${Q});`)}for(let[Q,j]of H){if(P.has(Q)||s_.has(Q))continue;let J=Q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");(new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${J}\\b`).test(U)||new RegExp(`\\b${J}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(U)||new RegExp(`&\\s*${J}\\b`).test(U)||new RegExp(`\\b(?:cin|std::cin)\\b[^;]*>>\\s*${J}\\b`).test(U))&&Nn.push(`${K}${j.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(0, ${j.slot}, ${Q});`)}}/^return\b/.test(U)&&dn.push(`${K}__wasm_idle_debug_leave(${L});`)}if(M>0&&O===M&&U==="}"&&dn.push(`${K}__wasm_idle_debug_leave(${L});`),K_&&L&&(/^(while|if)\s*\(/.test(U)||/^for\s*\(/.test(U))){let N_=U.match(/^(while|if|for)\b/)?.[1],U_=$.indexOf(N_||""),Q=U_>=0?$.indexOf("(",U_):-1;if(Q>=0){let j=-1,J=0;for(let b_=Q;b_<$.length;b_+=1){let t_=$[b_];if(t_==="("&&(J+=1),t_===")"&&(J-=1,J===0)){j=b_;break}for(let[m_,A_]of H){if(P.has(m_)||s_.has(m_))continue;let o_=m_.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");!Tn&&(new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${o_}\\b`).test(U)||new RegExp(`\\b${o_}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(U)||new RegExp(`&\\s*${o_}\\b`).test(U))&&Nn.push(`${K}${A_.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(0, ${A_.slot}, ${m_});`)}}if(j>Q){let b_=$.slice(Q+1,j);if(N_==="for"){let t_=[],m_="",A_=0;for(let o_ of b_){if(o_===";"&&A_===0){t_.push(m_),m_="";continue}o_==="("&&(A_+=1),o_===")"&&(A_=Math.max(0,A_-1)),m_+=o_}if(t_.push(m_),t_.length===3&&t_[1]?.trim()){let o_=t_[0].trim(),R_=t_[2].trim(),L_=[],Y_=[],S_=[],Ya=/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(?:int|float|double|bool|char)\b/.test(o_);for(let[Tt,ee]of P){let Qa=Tt.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Ci=new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${Qa}\\b|\\b${Qa}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`);!Ya&&Ci.test(o_)&&L_.push(`${ee.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${L}, ${ee.slot}, ${Tt})`),Ya&&Ci.test(o_)&&Y_.push(`${ee.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${L}, ${ee.slot}, ${Tt})`),Ci.test(R_)&&S_.push(`${ee.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${L}, ${ee.slot}, ${Tt})`)}let il=L_.length&&o_?`(${o_}, ${L_.join(", ")})`:t_[0],al=S_.length&&R_?`(${R_}, ${S_.join(", ")})`:t_[2];h_=$.slice(0,Q+1)+`${il}; (${Y_.length?`${Y_.join(", ")}, `:""}__wasm_idle_debug_line(${L}, ${V+1}), (${t_[1].trim()})); ${al}`+$.slice(j)}}else{let t_=[];if(Tn){for(let[A_,o_]of P){let R_=A_.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${R_}\\b|\\b${R_}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(b_)&&t_.push(`${o_.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${L}, ${o_.slot}, ${A_})`)}for(let[A_,o_]of H){if(P.has(A_)||s_.has(A_))continue;let R_=A_.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${R_}\\b|\\b${R_}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(b_)&&t_.push(`${o_.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(0, ${o_.slot}, ${A_})`)}}let m_=t_.length?`((${b_.trim()}) ? (${t_.join(", ")}, 1) : (${t_.join(", ")}, 0))`:`(${b_.trim()})`;h_=$.slice(0,Q+1)+`(__wasm_idle_debug_line(${L}, ${V+1}), ${m_})`+$.slice(j)}}}}u_.push(...dn),u_.push(h_),u_.push(...Nn);let wt=M===0&&U.includes("(")&&U.includes(")")&&U.includes("{")&&(q_.match(/{/g)||[]).length>(q_.match(/}/g)||[]).length&&!/^(if|for|while|switch|catch)\b/.test(U)&&!/^(class|struct|namespace|enum|union)\b/.test(U),tl=M===0&&!!__&&U==="{";if(O+=(q_.match(/{/g)||[]).length,O-=(q_.match(/}/g)||[]).length,wt||tl){M=O,L=W++;let T_="anonymous",N_=r==="OBJC"&&wt?U.match(/^([-+])\s*\([^)]*\)\s*([A-Za-z_]\w*)/):null;if(wt?(T_=U.slice(0,U.indexOf("(")).trim().split(/\s+/).pop()||T_,N_&&(T_=`${N_[1]}${N_[2]}`)):__&&(T_=__.functionName||T_),this.debugFunctionMetadata[L]=T_,D=1,P=new Map,s_=new Map,u_.push(`${K}    __wasm_idle_debug_enter(${L}, ${V+1});`),T_==="main"){r==="CPP"&&(u_.push(`${K}    std::cout.setf(std::ios::unitbuf);`),u_.push(`${K}    std::cerr.setf(std::ios::unitbuf);`));let Q=r==="CPP"?"nullptr":"NULL";u_.push(`${K}    setvbuf(stdout, ${Q}, _IONBF, 0);`),u_.push(`${K}    setvbuf(stderr, ${Q}, _IONBF, 0);`)}let U_=wt?N_?"":U.slice(U.indexOf("(")+1,U.lastIndexOf(")")):__?.parameters||"";for(let Q of U_.split(",").map(j=>j.trim()).filter(Boolean)){let j=Q.split("=")[0]?.trim()||"",J=j.match(/^(?:const\s+)?(?:(?:std::)?(vector|set|map)\s*<.+>)\s*&?\s*([A-Za-z_]\w*)\s*$/);if(J){let L_=D++,Y_=J[1],S_=J[2];s_.set(S_,{slot:L_,container:Y_,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[L]=[...this.debugVariableMetadata[L]||[],{slot:L_,name:S_,kind:"text",fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}],u_.push(`${K}    __wasm_idle_debug_emit_${Y_}(${L}, ${L_}, ${S_});`);continue}let b_=[];for(let L_ of j.matchAll(/\[(\d+)\]/g))b_.push(Number(L_[1]));let t_=j.match(/([A-Za-z_]\w*)\s*(?=\[\d+\])/);if(b_.length&&t_&&/\b(int|float|double|bool|char)\b/.test(j)){let L_=D++;this.debugVariableMetadata[L]=[...this.debugVariableMetadata[L]||[],{slot:L_,name:t_[1],kind:"array",elementKind:j.match(/\b(int|float|double|bool|char)\b/)?.[1]||"int",length:b_[0],dimensions:b_,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}],u_.push(`${K}    __wasm_idle_debug_value_addr(${L}, ${L_}, (int)((unsigned long long)(${t_[1]})));`);continue}if(/[*&\[]/.test(j))continue;let m_=j.match(/([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?\s*$/);if(!m_)continue;let A_=m_[1],o_=/\bbool\b/.test(j)?"bool":/\b(?:int|float|double|char|short|long)\b/.test(j)?"number":"";if(!o_)continue;let R_=D++;P.set(A_,{slot:R_,kind:o_,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[L]=[...this.debugVariableMetadata[L]||[],{slot:R_,name:A_,kind:o_,fromLine:V+1,toLine:Number.MAX_SAFE_INTEGER}],u_.push(`${K}    ${o_==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${L}, ${R_}, ${A_});`)}__=void 0}else M===0&&U.includes("(")&&U.includes(")")&&!U.includes("{")&&!U.endsWith(";")&&!/^(if|for|while|switch|catch)\b/.test(U)&&!/^(class|struct|namespace|enum|union)\b/.test(U)?__={functionName:U.slice(0,U.indexOf("(")).trim().split(/\s+/).pop()||"anonymous",parameters:U.slice(U.indexOf("(")+1,U.lastIndexOf(")"))}:U&&U!=="{"&&(__=void 0);M>0&&O<M&&(M=0,L=0,P=new Map,s_=new Map)}D_.length&&(r==="CPP"?(u_.push("struct __wasm_idle_debug_globals_init {"),u_.push("    __wasm_idle_debug_globals_init() {"),u_.push(...D_.map(V=>`        ${V}`)),u_.push("    }"),u_.push("} __wasm_idle_debug_globals_init_instance;")):(u_.push("__attribute__((constructor)) static void __wasm_idle_debug_globals_init(void) {"),u_.push(...D_.map(V=>`    ${V}`)),u_.push("}"))),t=u_.join(`
`)}else this.debugVariableMetadata={},this.debugGlobalMetadata=[],this.debugFunctionMetadata={};typeof _.transformSource=="function"&&(t=_.transformSource(t));let u=Zs(t);await(r!=="C"||Vm(s)?this.ensureCppSysroot():this.ready),(e.startsWith("include/")||e.startsWith("lib/clang/"))&&(this.workspaceOverridesSystemHeaders=!0),_.sourceAlreadyMounted||(this.addWorkspaceFiles(_.workspaceFiles,e),this.addWorkspaceDirectories(e),this.memfs.addFile(e,Js.encode(u))),this.memfs.addFile(a,new Uint8Array(0));let p=await this.getModule(this.assetUrls.clang),b=this.compilerConfig?.resourceDir||zm,T=Kt(r,"",b).flatMap(E=>["-internal-isystem",E]),y=(E,g,x,I,R=[])=>["-cc1","-triple",As,E,"-disable-free","-isysroot","/","-resource-dir",b,...this.simdCompatibility&&!c?Fs():[],...T,...r==="OBJC"?["-I."]:[],"-ferror-limit","19","-fcolor-diagnostics",...c?[]:["-O"+f],"-o",g,l,"-x",x,...r==="OBJC"?Yt:[],...R,I,...s,...c?["-O0","-debug-info-kind=standalone","-dwarf-version=4","-debugger-tuning=gdb","-fdebug-compilation-dir=/workspace"]:[]],S=r==="CPP"&&!d&&typeof _.transformSource!="function"&&Ys(t)&&Qs(s)&&!this.workspaceOverridesSystemHeaders?await(async()=>{let E=y("-emit-pch",`/${pn}`,"c++-header",Ta),g=await this.getPrecompiledHeaderFingerprint();if(!g)return;let x=JSON.stringify({format:"clang-pch-v2",args:E,...g}),I=Gi(Lt(this.persistentCache,_.persistentCache));return{key:x,args:E,cache:I}})():void 0;if(S&&(this.precompiledHeaderPlan=S),_.planPrecompiledHeaderOnly)return null;let h=_.precompiledHeader;if(S&&h?.key!==S.key){let E=await S.cache.read(S.key,this.signal).catch(()=>{});this.signal?.throwIfAborted(),E?.byteLength&&(h={key:S.key,bytes:E})}if(S&&h?.key===S.key){this.mountedPrecompiledHeaderKey!==h.key&&(this.addWorkspaceDirectories(pn),this.memfs.addFile(pn,h.bytes),this.mountedPrecompiledHeaderKey=h.key),this.trace(`compile ${e} -> ${a} with ${pn}`);let E=[],g=0,x=new TextEncoder,I=this.memfs.stdout;this.memfs.stdout=C=>{if(!C)return;let F=g+x.encode(C).byteLength;_.onBufferedOutput?.(F),g=F,E.push(C)};let R=!1;try{let C=await this.run(p,!0,"clang",...y("-emit-obj",a,o,e,["-include-pch",`/${pn}`]));return this.usedPrecompiledHeader=!0,C}catch(C){if(R=js.test(E.join("")),!R){if(Uint8Array.from(this.memfs.getFileContents(a)).length>0)return this.usedPrecompiledHeader=!0,null;throw C}await S.cache.remove(S.key,this.signal).catch(()=>{}),this.trace(`precompiled header rejected; compiling ${e} without it`),this.memfs.addFile(a,new Uint8Array(0))}finally{if(this.memfs.stdout=I,!R)for(let C of E)I(C)}}let A=y("-emit-obj",a,o,e);this.trace(`compile ${e} -> ${a}`);try{return await this.run(p,!0,"clang",...A)}catch(E){if(Uint8Array.from(this.memfs.getFileContents(a)).length>0)return this.trace(`recover ${a} after clang output stream exit`),null;throw E}}async compileBitcodeArtifact(_,e={}){if(xa.has(this))throw new Error("Concurrent LLVM bitcode compilation on one Clang runtime is unsupported");xa.add(this);try{let t=_ instanceof Uint8Array?[_]:[..._];if(!t.length||t.some(u=>!(u instanceof Uint8Array)||!u.byteLength))throw new TypeError("At least one nonempty LLVM bitcode module is required");let a=ye(e.maxWasmMemoryBytes),r=e.stackSizeBytes===void 0?1024*1024:e.stackSizeBytes;if(!Number.isSafeInteger(r)||r<=0||r>=2**32||r%16!==0)throw new TypeError("Clang Wasm stack size must be a positive wasm32 byte count aligned to 16 bytes");if(a!==void 0&&r>a)throw new RangeError("Clang Wasm stack size exceeds the Wasm memory limit");await this.ready;let s=await this.getModule(this.assetUrls.clang),o=`${on}/bitcode`;this.memfs.addDirectory(on),this.memfs.addDirectory(o);let l=[];for(let[u,w]of t.entries()){let p=`${o}/${u}.bc`,b=`${o}/${u}.o`;if(this.memfs.addFile(p,new Uint8Array(w)),this.memfs.addFile(b,new Uint8Array),await this.run(s,this.log,"clang","-cc1","-triple","wasm32-unknown-wasip1","-emit-obj","-x","ir","-O0",p,"-o",b),!this.memfs.getFileContents(b).byteLength)throw new Error("Clang did not emit an object from LLVM bitcode");l.push(b)}let m=`${o}/output.wasm`;this.memfs.addFile(m,new Uint8Array);let d=await this.getModule(this.assetUrls.lld),c=this.compilerConfig?.compilerRuntimeLibDir||Ks;await this.run(d,this.log,"wasm-ld","--export-dynamic","-z",`stack-size=${r}`,...l,"-Llib/wasm32-wasi","-lc","-lm",`-L${c}`,"-lclang_rt.builtins-wasm32",...a===void 0?[]:[`--max-memory=${a}`],"-o",m);let f=Uint8Array.from(this.memfs.getFileContents(m));if(!f.byteLength)throw new Error("LLD did not emit a WASI module from LLVM bitcode");return f}finally{xa.delete(this)}}async link(_,e,t="none",a="CPP"){let r=typeof _=="string"?[_]:[..._];if(r.length===0||r.some(u=>typeof u!="string"||u.length===0))throw new TypeError("At least one nonempty object file is required for linking");let s=typeof t=="boolean"?H_({debug:t}):H_({debugMode:t}),o=1024*1024,l="lib/wasm32-wasi",m=this.compilerConfig?.compilerRuntimeLibDir||Ks,d=`${l}/crt1.o`;await(a==="C"?this.ready:this.ensureCppSysroot());let c=await this.prepareLongDoubleLinkArgs(),f=await this.getModule(this.assetUrls.lld);return this.trace(`link ${r.join(", ")} -> ${e}`),await this.run(f,this.log,"wasm-ld","--export-dynamic",...s==="trace"?["--allow-undefined"]:[],"-z",`stack-size=${o}`,`-L${l}/noeh`,`-L${l}`,d,...r,...c,"-lc",...a==="C"?[]:["-lc++","-lc++abi"],"-lm",`-L${m}`,"-lclang_rt.builtins-wasm32","-o",e)}async run(_,e,...t){return this.runWithOptions(_,e,t)}async runWithOptions(_,e,t,a={},r,s){this.memfs.out=e,this.hostLog(`${t.join(" ")}
`),this.trace(`run ${t.join(" ")}`);let o=+new Date,l=new Ke(_,this.memfs,t[0],...t.slice(1),{extraImports:r,instanceRef:s});l.environ={...l.environ,...a},l.trace=f=>this.trace(f),l.isTraceEnabled=()=>this.debug&&this.log,l.debugSession={buffer:this.debugBuffer,interruptBuffer:this.debugInterruptBuffer,watchBuffer:this.debugWatchBuffer,watchResultBuffer:this.debugWatchResultBuffer,breakpoints:new Set(this.debugBreakpoints),breakpointVersion:0,pauseOnEntry:this.debugPauseOnEntry,stepArmed:this.debugPauseOnEntry,nextLineArmed:!1,stepOutArmed:!1,callDepth:0,stepOutDepth:0,currentFunctionId:0,currentLine:0,resumeSkipActive:!1,resumeSkipFunctionId:0,resumeSkipLine:0,nextLineFunctionId:0,nextLineLine:0,variableMetadata:this.debugVariableMetadata,globalVariableMetadata:this.debugGlobalMetadata,functionMetadata:this.debugFunctionMetadata,frames:[],globalValues:new Map,onPause:f=>this.onDebugEvent?.(f)};let m=+new Date,d=await l.run(),c=+new Date;return this.log&&this.stdout(`
`),this.showTiming&&this.stdout(`${ga}(${o-m}ms/${c-m}ms)${_i}
`),d?l:null}async compileLink(_,e={}){let{language:t="CPP",fileName:a,activePath:r,workspaceFiles:s=[],args:o=[],compileArgs:l=o,debugMode:m,debug:d,breakpoints:c=[],pauseOnEntry:f=!1,cppVersion:u,cVersion:w,debugBuffer:p,interruptBuffer:b,watchBuffer:T,watchResultBuffer:y,precompiledHeader:S}=e,h=H_({debugMode:m,debug:d}),A=h==="lldb"?En:P_,E=s.map(H=>({...H,path:A(H.path)})),g=A(r||"")||A(a||"")||void 0,{input:x,obj:I,wasm:R}=Fn(t,g),C=new Map;for(let H of E)if(H.path){if(H.path===on||H.path.startsWith(`${on}/`))throw new Error(`Workspace path uses reserved build namespace ${JSON.stringify(on)}`);C.set(H.path,H)}if(x===on||x.startsWith(`${on}/`))throw new Error(`Active source path uses reserved build namespace ${JSON.stringify(on)}`);C.set(x,{path:x,content:_});let F=[...C.values()].sort((H,s_)=>H.path<s_.path?-1:H.path>s_.path?1:0),{units:O,cOnly:M}=Qt(F,x,t,l),L=M?["C"]:[],W=h==="trace";if(W&&O.length>1)throw new Error("Trace debug mode does not support multiple C/C++ translation units");this.beginTrace(W),this.debugBreakpoints=new Set(W?c:[]),this.debugPauseOnEntry=W&&f,this.debugBuffer=p,this.debugInterruptBuffer=b,this.debugWatchBuffer=T,this.debugWatchResultBuffer=y,this.lastArtifactPath=R;let D=JSON.stringify({code:_,input:x,wasm:R,language:t,compileArgs:l,workspaceFiles:F,cppVersion:u,cVersion:w,debugMode:h});if(this.lastBuildKey===D)return this.trace(`reuse ${R}`),this.wasm;if(this.precompiledHeaderPlan=void 0,this.usedPrecompiledHeader=!1,this.getModule(this.assetUrls.lld).catch(()=>{}),O.length===1)await this.compile({input:x,code:_,obj:I,language:O[0].language,compileArgs:l,workspaceFiles:E,cppVersion:u,cVersion:w,debugMode:h,precompiledHeader:S,persistentCache:e.persistentCache}),await this.link(I,R,h,...L);else{await this.ready,this.addWorkspaceFiles(F),this.memfs.addDirectory(on),this.memfs.addDirectory(`${on}/objects`);let H=[];for(let[s_,__]of O.entries()){let n_=`${on}/objects/${s_.toString().padStart(4,"0")}.o`;H.push(n_),await this.compile({input:__.path,code:__.content,obj:n_,language:__.language,compileArgs:l,workspaceFiles:[],cppVersion:u,cVersion:w,debugMode:h,precompiledHeader:S,persistentCache:e.persistentCache,sourceAlreadyMounted:!0})}await this.link(H,R,h,...L)}this.lastBuildKey=D;let P=Uint8Array.from(this.memfs.getFileContents(R));return this.wasm=await this.hostLogAsync(`Compiling ${R}`,WebAssembly.compile(P))}async buildPrecompiledHeader(){let _=this.precompiledHeaderPlan;if(!_)return;await this.ensureCppSysroot(),this.addWorkspaceDirectories(pn),this.memfs.addFile(pn,new Uint8Array(0)),this.mountedPrecompiledHeaderKey="";let e=await this.getModule(this.assetUrls.clang);this.trace(`precompile ${Ta} -> ${pn}`);try{await this.run(e,!1,"clang",..._.args)}catch{}let t=Uint8Array.from(this.memfs.getFileContents(pn));if(t.length!==0)return this.mountedPrecompiledHeaderKey=_.key,await _.cache?.write(_.key,t,this.signal).catch(()=>!1),this.signal?.throwIfAborted(),{key:_.key,bytes:t}}async buildPrecompiledHeaderFor(_,e={}){let{language:t="CPP",fileName:a,activePath:r,args:s=[],compileArgs:o=s}=e,l=H_(e),m=l==="lldb"?En:P_,d=m(r||"")||m(a||"")||void 0,{input:c,obj:f}=Fn(t,d);return this.precompiledHeaderPlan=void 0,await this.compile({input:c,code:_,obj:f,language:t,compileArgs:o,cppVersion:e.cppVersion,cVersion:e.cVersion,debugMode:l,planPrecompiledHeaderOnly:!0,persistentCache:e.persistentCache}),this.buildPrecompiledHeader()}async compileArtifact(_,e={}){let t=H_(e),a=await this.compileLink(_,e),r=Uint8Array.from(this.memfs.getFileContents(this.lastArtifactPath)),s=e.language||"CPP",o={code:_,language:s,fileName:e.fileName,activePath:e.activePath,workspaceFiles:e.workspaceFiles,compileArgs:e.compileArgs,cppVersion:e.cppVersion,cVersion:e.cVersion,debugMode:t};return{bytes:r,wasm:a,target:"wasm32-wasi",format:"wasi-core-wasm",fileName:this.lastArtifactPath,language:s,...t==="trace"?{debugMetadata:{variableMetadata:this.debugVariableMetadata,globalVariableMetadata:this.debugGlobalMetadata,functionMetadata:this.debugFunctionMetadata}}:{},...t==="lldb"?{debug:await ei(o,r,this.compilerConfig?.provenance)}:{}}}async compileLinkRun(_,e={}){let{language:t="CPP",fileName:a,activePath:r,workspaceFiles:s=[],args:o=[],compileArgs:l=o,programArgs:m=[],debugMode:d,debug:c,breakpoints:f=[],pauseOnEntry:u=!1,cppVersion:w,cVersion:p,debugBuffer:b,interruptBuffer:T,watchBuffer:y,watchResultBuffer:S,precompiledHeader:h}=e,A=H_({debugMode:d,debug:c});if(A==="lldb")throw new Error("compileLinkRun() cannot execute LLDB artifacts in the browser WebAssembly engine. Use compileArtifact() and @wasm-idle/llvm-core/debug instead.");this.debug=A==="trace";let E=P_(r||"")||P_(a||"")||void 0,{wasm:g}=Fn(t,E);return await this.run(await this.compileLink(_,{language:t,fileName:a,activePath:r,workspaceFiles:s,compileArgs:l,debugMode:A,breakpoints:f,pauseOnEntry:u,cppVersion:w,cVersion:p,debugBuffer:b,interruptBuffer:T,watchBuffer:y,watchResultBuffer:S,...h?{precompiledHeader:h}:{},persistentCache:e.persistentCache}),!0,g,...m)}};var _o=Aa;var eo="__wasm_idle_build/incremental",ai=`${eo}/current.ii`,ri=`${eo}/current.d`,qm=1024*1024,Ym=new TextEncoder,no=new TextDecoder("utf-8",{fatal:!0});function si(n,_,e){let t=n??_;if(!Number.isSafeInteger(t)||t<=0)throw new TypeError(`${e} must be a positive safe integer`);return t}async function Ea(n){let _=await crypto.subtle.digest("SHA-256",Uint8Array.from(n).buffer);return Array.from(new Uint8Array(_),e=>e.toString(16).padStart(2,"0")).join("")}function Qm(n){if(!n.startsWith("wasm_idle_cache:"))return;let _=n.slice(16),e=[],t="",a=()=>{t&&e.push(t),t=""};for(let r=0;r<_.length;r+=1){let s=_[r];if(s==="\\"){let o=_[++r];if(o===void 0)return;if(o===`
`){a();continue}if(o==="\r"&&_[r+1]===`
`){r+=1,a();continue}if(![" ","	","#","\\",":"].includes(o))return;t+=o}else if(s==="$"){if(_[++r]!=="$")return;t+="$"}else{if(s===":"||s==="#"||s==="\0")return;/\s/.test(s)?a():t+=s}}return a(),e.length?[...new Set(e)].sort():void 0}function to(n){return n.every(_=>typeof _=="string"&&(/^-O[0-3sz]$/.test(_)||/^-std=[a-zA-Z0-9+]+$/.test(_)||/^-[DU][A-Za-z_][^\r\n]*$/.test(_)||/^-I[^\r\n]+$/.test(_)||/^-W[a-zA-Z0-9=-]+$/.test(_)||["-w","-pedantic","-pedantic-errors","-ffreestanding","-fno-builtin","-fexceptions","-fno-exceptions","-frtti","-fno-rtti","-funsigned-char","-fsigned-char","-fwrapv","-fno-strict-aliasing"].includes(_)))}var oi=class{entries=new Map;maxEntries;maxBytes;maxPreprocessedBytes;maxDependencyBytes;bytes=0;active=!1;generation=0;counters={hits:0,misses:0,bypasses:0,preprocesses:0};constructor(_={}){this.maxEntries=si(_.maxEntries,16,"maxEntries"),this.maxBytes=si(_.maxBytes,32*1024*1024,"maxBytes"),this.maxPreprocessedBytes=si(_.maxPreprocessedBytes,16*1024*1024,"maxPreprocessedBytes"),this.maxDependencyBytes=si(_.maxDependencyBytes,64*1024*1024,"maxDependencyBytes")}get stats(){return{...this.counters,entries:this.entries.size,accountedBytes:this.bytes}}clear(){this.generation+=1,this.entries.clear(),this.bytes=0}async compile(_,e,t,a,r){if(this.active)throw new Error("Concurrent incremental compilations are unsupported");this.active=!0;try{return _.signal?.throwIfAborted(),await this.compileExclusive(_,e,t,a,r)}finally{try{_.write(ai,new Uint8Array)}catch{}try{_.write(ri,new Uint8Array)}catch{}this.active=!1}}async compileExclusive(_,e,t,a,r){let s=this.generation,o=async()=>(await _.execute([...e],!0)).value,l=e.indexOf("-emit-obj"),m=e.indexOf("-o");if(l<0||m<0||e[m+1]!==a||e.includes("-include-pch")||!e.includes(t))return this.counters.bypasses+=1,o();let d;try{let u=[...e];u[l]="-E",u[m+1]=ai,u.push("-C","-dependency-file",ri,"-MT","wasm_idle_cache","-sys-header-deps","-Werror=date-time"),_.write(ai,new Uint8Array),_.write(ri,new Uint8Array),this.counters.preprocesses+=1;let w=await _.execute(u,!1);if(!w.cacheable)throw new Error("Preprocessing was not a complete successful run");let p=_.read(ai);if(p.byteLength>this.maxPreprocessedBytes)throw new Error("Preprocessed input exceeds cache budget");let b=await Ea(p),T=_.read(ri);if(T.byteLength>qm)throw new Error("Dependency file exceeds cache budget");let y=Qm(no.decode(T));if(!y)throw new Error("Cannot safely parse compiler dependencies");let S=0,h=[];for(let E of[...new Set([t,...y])].sort()){_.signal?.throwIfAborted();let g=_.read(E);if(S+=g.byteLength,S>this.maxDependencyBytes)throw new Error("Dependencies exceed cache budget");let x=no.decode(g);if(/\b__(?:DATE|TIME|TIMESTAMP)__\b|date-time/.test(x))throw new Error("Time-dependent preprocessing is not cacheable");h.push([E,await Ea(g)])}let A=[...e];A[m+1]="<object-output>",d=await Ea(Ym.encode(JSON.stringify({format:"clang-object-v1",compilerIdentity:r,args:A,input:t,preprocessedHash:b,dependencies:h,preprocessingDiagnostics:w.diagnostics})))}catch{return _.signal?.throwIfAborted(),this.counters.bypasses+=1,o()}_.signal?.throwIfAborted();let c=this.entries.get(d);if(c)return this.entries.delete(d),this.entries.set(d,c),_.write(a,Uint8Array.from(c.bytes)),_.replay(c.diagnostics),this.counters.hits+=1,null;this.counters.misses+=1;let f=await _.execute([...e],!0);if(_.signal?.throwIfAborted(),f.cacheable&&f.value===null&&s===this.generation){let u=_.read(a),w=u.byteLength+2*f.diagnostics.length+2*d.length;if(u.byteLength>=8&&u[0]===0&&u[1]===97&&u[2]===115&&u[3]===109&&w<=this.maxBytes){for(;this.entries.size>=this.maxEntries||this.bytes+w>this.maxBytes;){let p=this.entries.keys().next().value;if(p===void 0)break;this.bytes-=this.entries.get(p).cost,this.entries.delete(p)}this.entries.set(d,{bytes:Uint8Array.from(u),diagnostics:f.diagnostics,cost:w}),this.bytes+=w}}return f.value}};var _t=class extends _o{objectCacheEnabled=!0;objects;cacheSignal;compilerIds=new WeakMap;nextCompilerId=0;compilation;constructor(_){let e=new oi(_.objectCache);super(_),this.objects=e,this.cacheSignal=_.signal}get incrementalCompilationStats(){return this.objects.stats}clearIncrementalCompilationCache(){this.objects.clear()}async compileLink(_,e={}){try{return await super.compileLink(_,e)}catch(t){throw this.lastBuildKey="",this.wasm=void 0,t}}async compile(_){if(this.compilation)throw new Error("Concurrent Clang compilations are unsupported");let e=P_(_.input||"main.cc")||"main.cc",t=_.compileArgs??_.args??[],a=[e,_.obj,...(_.workspaceFiles??[]).map(s=>P_(s.path))].every(s=>typeof s=="string"&&!s.replace(/^\/+/,"").startsWith("__wasm_idle_build/incremental"));if(!(this.objectCacheEnabled&&H_(_)==="none"&&(_.language===void 0||_.language==="C"||_.language==="CPP")&&typeof _.transformSource!="function"&&!_.planPrecompiledHeaderOnly&&Array.isArray(t)&&to(t)&&a))return super.compile(_);this.compilation={input:e,object:_.obj};try{return await super.compile(_)}finally{this.compilation=void 0}}async run(_,e,...t){let a=this.compilation;if(!a||!e||t[0]!=="clang"||!t.includes("-emit-obj")||t.includes("-include-pch"))return super.run(_,e,...t);let r=this.compilerIds.get(_);return r||(r=`runtime-module-${++this.nextCompilerId}`,this.compilerIds.set(_,r)),this.objects.compile({signal:this.cacheSignal,read:s=>this.memfs.getFileContents(s.replace(/^\/+/,"")),write:(s,o)=>{this.addWorkspaceDirectories(s),this.memfs.setFile(s,o)},replay:s=>{this.memfs.out=e,e&&s&&this.memfs.stdout(s)},execute:async(s,o)=>{let l=this.memfs.stdout,m="",d=!0;this.memfs.stdout=c=>{m.length+c.length<=128*1024?m+=c:d=!1,o&&l(c)};try{let c=await super.run(_,!0,...s);return{value:c,diagnostics:m,cacheable:d&&c===null}}finally{this.memfs.stdout=l}}},t,a.input,a.object,r)}};var Ae="__wasm_idle_build",Ee=class n extends _t{objectCacheEnabled=!1;cacheTranslationUnits="auto";exportDynamic=!1;minimalLink=!1;memoryLimit;linked;invalidateArtifact(){this.linked=void 0,this.lastBuildKey="",this.wasm=void 0}async compile(_){return this.invalidateArtifact(),super.compile(_)}async link(_,e,t="none",a="CPP"){this.invalidateArtifact();let r=typeof t=="boolean"?H_({debug:t}):H_({debugMode:t}),s=this.minimalLink;this.minimalLink=r==="none"&&!this.exportDynamic;try{return await super.link(_,e,r,a)}finally{this.minimalLink=s}}async run(_,e,...t){return this.minimalLink&&t[0]==="wasm-ld"&&(t=t.filter(a=>a!=="--export-dynamic")),this.memoryLimit!==void 0&&t[0]==="wasm-ld"&&(t=[...t,`--max-memory=${this.memoryLimit}`]),super.run(_,e,...t)}async buildBytes(_,e){try{return await this.buildLinkedBytes(_,e)}catch(t){throw this.invalidateArtifact(),t}}async buildLinkedBytes(_,e){let{language:t="CPP",fileName:a,activePath:r,workspaceFiles:s=[],args:o=[],compileArgs:l=o,cppVersion:m,cVersion:d,breakpoints:c=[],pauseOnEntry:f=!1,debugBuffer:u,interruptBuffer:w,watchBuffer:p,watchResultBuffer:b,precompiledHeader:T}=e,y=H_(e),S=ye(e.maxWasmMemoryBytes),h=y==="lldb"?En:P_,A=s.map(P=>({...P,path:h(P.path)})),{input:E,obj:g,wasm:x}=Fn(t,h(r||"")||h(a||"")||void 0),I=new Map;for(let P of[...A,{path:E,content:_}])if(P.path){if(P.path===Ae||P.path.startsWith(`${Ae}/`))throw new Error(`Workspace path uses reserved build namespace ${JSON.stringify(Ae)}`);I.set(P.path,P)}let R=[...I.values()].sort((P,H)=>P.path<H.path?-1:P.path>H.path?1:0),{units:C,cOnly:F}=Qt(R,E,t,l);if(y==="trace"&&C.length>1)throw new Error("Trace debug mode does not support multiple C/C++ translation units");this.beginTrace(y==="trace"),this.debugBreakpoints=new Set(y==="trace"?c:[]),this.debugPauseOnEntry=y==="trace"&&f,this.debugBuffer=u,this.debugInterruptBuffer=w,this.debugWatchBuffer=p,this.debugWatchResultBuffer=b;let O=JSON.stringify({input:E,wasm:x,language:t,compileArgs:l,workspaceFiles:R,cppVersion:m,cVersion:d,debugMode:y,memoryLimit:S,exportDynamic:this.exportDynamic});if(this.linked?.key===O)return this.lastArtifactPath=x,this.trace(`reuse ${x}`),this.linked;this.invalidateArtifact(),this.precompiledHeaderPlan=void 0,this.usedPrecompiledHeader=!1,this.getModule(this.assetUrls.lld).catch(()=>{});let M={compileArgs:l,cppVersion:m,cVersion:d,debugMode:y,precompiledHeader:T,persistentCache:e.persistentCache,onBufferedOutput:e.onBufferedOutput},L=[];await this.ready;for(let[P,H]of this.mountedWorkspace)I.has(P)||(H?this.memfs.setFile(P,H):this.memfs.removeFile(P),this.mountedWorkspace.delete(P));for(let{path:P}of R)this.mountedWorkspace.has(P)||this.mountedWorkspace.set(P,this.memfs.hasFile(P)?Uint8Array.from(this.memfs.getFileContents(P)):void 0);if(C.length===1)await this.compile({...M,input:E,code:_,obj:g,language:C[0].language,workspaceFiles:A}),L.push(g);else{this.addWorkspaceFiles(R),this.memfs.addDirectory(Ae),this.memfs.addDirectory(`${Ae}/objects`);try{for(let[P,H]of C.entries()){this.objectCacheEnabled=y==="none"&&(this.cacheTranslationUnits===!0||this.cacheTranslationUnits==="auto"&&H.language==="CPP");let s_=`${Ae}/objects/${P.toString().padStart(4,"0")}.o`;await this.compile({...M,input:H.path,code:H.content,obj:s_,language:H.language,workspaceFiles:[],sourceAlreadyMounted:!0}),L.push(s_)}}finally{this.objectCacheEnabled=!1}}this.memfs.addFile(x,new Uint8Array(0));let W=this.memoryLimit;this.memoryLimit=S;try{await this.link(L,x,y,F?"C":"CPP")}finally{this.memoryLimit=W}let D=Uint8Array.from(this.memfs.getFileContents(x));if(!D.length)throw new Error(`Linker produced an empty artifact: ${x}`);return this.lastArtifactPath=x,this.lastBuildKey=O,this.linked={key:O,bytes:D}}async compileLink(_,e={}){return this.compileLinkedModule(await this.buildBytes(_,e))}async compileLinkedModule(_){try{return _.module||(_.module=await this.hostLogAsync(`Compiling ${this.lastArtifactPath}`,WebAssembly.compile(_.bytes))),this.wasm=_.module,_.module}catch(e){throw this.invalidateArtifact(),e}}async compileArtifact(_,e={}){let t=await this.buildBytes(_,e),a=H_(e),r;a!=="lldb"&&(r=this.compileLink===n.prototype.compileLink?await this.compileLinkedModule(t):await this.compileLink(_,e));let s=Uint8Array.from(t.bytes),o=e.language||"CPP";return{bytes:s,...r?{wasm:r}:{},target:"wasm32-wasi",format:"wasi-core-wasm",fileName:this.lastArtifactPath,language:o,...a==="trace"?{debugMetadata:{variableMetadata:this.debugVariableMetadata,globalVariableMetadata:this.debugGlobalMetadata,functionMetadata:this.debugFunctionMetadata}}:{},...a==="lldb"?{debug:await ei({code:_,language:o,fileName:e.fileName,activePath:e.activePath,workspaceFiles:e.workspaceFiles,compileArgs:e.compileArgs??e.args,cppVersion:e.cppVersion,cVersion:e.cVersion,debugMode:a},s,this.compilerConfig?.provenance)}:{}}}};function I_(n,_){if(!n||typeof n!="object"||Array.isArray(n))throw new Error(`invalid ${_} in wasm-clang runtime manifest`);return n}function C_(n,_){if(typeof n!="string"||n.length===0)throw new Error(`invalid ${_} in wasm-clang runtime manifest`);return n}function io(n,_){if(n!=="wasm32-wasi")throw new Error(`invalid ${_} in wasm-clang runtime manifest`);return n}function Km(n){let _=I_(n,"root.compiler.provenance");if(_.name!=="clang")throw new Error("invalid root.compiler.provenance.name in wasm-clang runtime manifest");return{name:"clang",version:C_(_.version,"root.compiler.provenance.version"),revision:C_(_.revision,"root.compiler.provenance.revision")}}function Jm(n){let _=I_(n,"root.compiler.sysroot.profiles");return{c:{asset:C_(I_(_.c,"root.compiler.sysroot.profiles.c").asset,"root.compiler.sysroot.profiles.c.asset")},cppAddon:{asset:C_(I_(_.cppAddon,"root.compiler.sysroot.profiles.cppAddon").asset,"root.compiler.sysroot.profiles.cppAddon.asset")}}}function Zm(n){let _=I_(n,"root.compiler"),e=I_(_.sysroot,"root.compiler.sysroot");return{memfs:{asset:C_(I_(_.memfs,"root.compiler.memfs").asset,"root.compiler.memfs.asset"),argv0:C_(I_(_.memfs,"root.compiler.memfs").argv0,"root.compiler.memfs.argv0")},clang:{asset:C_(I_(_.clang,"root.compiler.clang").asset,"root.compiler.clang.asset"),argv0:C_(I_(_.clang,"root.compiler.clang").argv0,"root.compiler.clang.argv0")},lld:{asset:C_(I_(_.lld,"root.compiler.lld").asset,"root.compiler.lld.asset"),argv0:C_(I_(_.lld,"root.compiler.lld").argv0,"root.compiler.lld.argv0")},sysroot:{asset:C_(e.asset,"root.compiler.sysroot.asset"),...e.printscanLongDouble===void 0?{}:{printscanLongDouble:{asset:C_(I_(e.printscanLongDouble,"root.compiler.sysroot.printscanLongDouble").asset,"root.compiler.sysroot.printscanLongDouble.asset")}},...typeof e.runtimeRoot=="string"?{runtimeRoot:e.runtimeRoot}:{},...e.profiles===void 0?{}:{profiles:Jm(e.profiles)}},..._.resourceDir!==void 0?{resourceDir:C_(_.resourceDir,"root.compiler.resourceDir")}:{},..._.compilerRuntimeLibDir!==void 0?{compilerRuntimeLibDir:C_(_.compilerRuntimeLibDir,"root.compiler.compilerRuntimeLibDir")}:{},...typeof _.defaultCppStandard=="string"?{defaultCppStandard:_.defaultCppStandard}:{},...typeof _.defaultCStandard=="string"?{defaultCStandard:_.defaultCStandard}:{},..._.provenance!==void 0?{provenance:Km(_.provenance)}:{}}}function _d(n){let _=I_(n,"root.clangd.headers"),e=a=>{throw new Error(`invalid root.clangd.headers.${a} in wasm-clang runtime manifest`)};_.asset!=="clangd/clangd.headers.json.gz"&&e("asset"),_.format!=="clangd-headers-v1"&&e("format");for(let a of["sha256","uncompressedSha256","version"])(typeof _[a]!="string"||!/^[a-f0-9]{64}$/.test(_[a]))&&e(a);_.version!==_.uncompressedSha256&&e("version");for(let a of["bytes","uncompressedBytes"])(!Number.isSafeInteger(_[a])||_[a]<=0||_[a]>128*1024*1024)&&e(a);let t=C_(_.resourceDir,"root.clangd.headers.resourceDir");return(!/^\/lib\/clang\/[a-zA-Z0-9_.-]+$/.test(t)||[".",".."].includes(t.split("/").at(-1)))&&e("resourceDir"),{asset:"clangd/clangd.headers.json.gz",format:"clangd-headers-v1",version:_.version,targetTriple:io(_.targetTriple,"root.clangd.headers.targetTriple"),resourceDir:t,bytes:_.bytes,sha256:_.sha256,uncompressedBytes:_.uncompressedBytes,uncompressedSha256:_.uncompressedSha256}}function nd(n){let _=I_(n,"root.clangd");return{js:C_(_.js,"root.clangd.js"),wasm:C_(_.wasm,"root.clangd.wasm"),..._.headers===void 0?{}:{headers:_d(_.headers)}}}function ed(n,_){let e=I_(n,_);if(I_(e.execution,`${_}.execution`).kind!=="wasi-preview1")throw new Error(`invalid ${_}.execution.kind in wasm-clang runtime manifest`);if(e.artifactFormat!=="wasi-core-wasm")throw new Error(`invalid ${_}.artifactFormat in wasm-clang runtime manifest`);return{artifactFormat:"wasi-core-wasm",execution:{kind:"wasi-preview1"}}}function td(n){let _=I_(n,"root.targets");return{"wasm32-wasi":ed(_["wasm32-wasi"],"root.targets.wasm32-wasi")}}function li(n){let _=I_(n,"root");if(_.manifestVersion!==1)throw new Error("invalid root.manifestVersion in wasm-clang runtime manifest");let e=Zm(_.compiler),t=nd(_.clangd);if(t.headers&&e.resourceDir&&t.headers.resourceDir!==e.resourceDir)throw new Error("root.clangd.headers.resourceDir does not match the compiler in wasm-clang runtime manifest");return{manifestVersion:1,version:C_(_.version,"root.version"),defaultTarget:io(_.defaultTarget,"root.defaultTarget"),compiler:e,clangd:t,targets:td(_.targets)}}async function Sa(n,_=fetch,e,t=$t){let a=wa(n,"wasm-clang runtime manifest URL");return li(await as(a,{fetchImpl:_,label:"wasm-clang runtime manifest",maxBytes:Math.min(t,$t),signal:e}))}function Ia(n){return ni(n)}var f_={};Ja(f_,{ADVICE_DONTNEED:()=>eu,ADVICE_NOREUSE:()=>tu,ADVICE_NORMAL:()=>Jc,ADVICE_RANDOM:()=>_u,ADVICE_SEQUENTIAL:()=>Zc,ADVICE_WILLNEED:()=>nu,CLOCKID_MONOTONIC:()=>at,CLOCKID_PROCESS_CPUTIME_ID:()=>sd,CLOCKID_REALTIME:()=>it,CLOCKID_THREAD_CPUTIME_ID:()=>od,Ciovec:()=>Ie,Dirent:()=>Yn,ERRNO_2BIG:()=>ld,ERRNO_ACCES:()=>md,ERRNO_ADDRINUSE:()=>dd,ERRNO_ADDRNOTAVAIL:()=>cd,ERRNO_AFNOSUPPORT:()=>ud,ERRNO_AGAIN:()=>fd,ERRNO_ALREADY:()=>pd,ERRNO_BADF:()=>X,ERRNO_BADMSG:()=>hd,ERRNO_BUSY:()=>bd,ERRNO_CANCELED:()=>vd,ERRNO_CHILD:()=>gd,ERRNO_CONNABORTED:()=>wd,ERRNO_CONNREFUSED:()=>Td,ERRNO_CONNRESET:()=>xd,ERRNO_DEADLK:()=>yd,ERRNO_DESTADDRREQ:()=>Ad,ERRNO_DOM:()=>Ed,ERRNO_DQUOT:()=>Sd,ERRNO_EXIST:()=>Ne,ERRNO_FAULT:()=>Id,ERRNO_FBIG:()=>Nd,ERRNO_HOSTUNREACH:()=>Rd,ERRNO_IDRM:()=>Ld,ERRNO_ILSEQ:()=>Cd,ERRNO_INPROGRESS:()=>Md,ERRNO_INTR:()=>Pd,ERRNO_INVAL:()=>hn,ERRNO_IO:()=>Dd,ERRNO_ISCONN:()=>Fd,ERRNO_ISDIR:()=>di,ERRNO_LOOP:()=>Od,ERRNO_MFILE:()=>Ud,ERRNO_MLINK:()=>kd,ERRNO_MSGSIZE:()=>Hd,ERRNO_MULTIHOP:()=>Gd,ERRNO_NAMETOOLONG:()=>Na,ERRNO_NETDOWN:()=>Bd,ERRNO_NETRESET:()=>Wd,ERRNO_NETUNREACH:()=>zd,ERRNO_NFILE:()=>Vd,ERRNO_NOBUFS:()=>$d,ERRNO_NODEV:()=>Xd,ERRNO_NOENT:()=>Sn,ERRNO_NOEXEC:()=>jd,ERRNO_NOLCK:()=>qd,ERRNO_NOLINK:()=>Yd,ERRNO_NOMEM:()=>Qd,ERRNO_NOMSG:()=>Kd,ERRNO_NOPROTOOPT:()=>Jd,ERRNO_NOSPC:()=>Zd,ERRNO_NOSYS:()=>Ra,ERRNO_NOTCAPABLE:()=>ui,ERRNO_NOTCONN:()=>_c,ERRNO_NOTDIR:()=>ln,ERRNO_NOTEMPTY:()=>ci,ERRNO_NOTRECOVERABLE:()=>nc,ERRNO_NOTSOCK:()=>ec,ERRNO_NOTSUP:()=>r_,ERRNO_NOTTY:()=>tc,ERRNO_NXIO:()=>ic,ERRNO_OVERFLOW:()=>ac,ERRNO_OWNERDEAD:()=>rc,ERRNO_PERM:()=>Re,ERRNO_PIPE:()=>sc,ERRNO_PROTO:()=>oc,ERRNO_PROTONOSUPPORT:()=>lc,ERRNO_PROTOTYPE:()=>mc,ERRNO_RANGE:()=>dc,ERRNO_ROFS:()=>cc,ERRNO_SPIPE:()=>uc,ERRNO_SRCH:()=>fc,ERRNO_STALE:()=>pc,ERRNO_SUCCESS:()=>Z,ERRNO_TIMEDOUT:()=>hc,ERRNO_TXTBSY:()=>bc,ERRNO_XDEV:()=>vc,EVENTRWFLAGS_FD_READWRITE_HANGUP:()=>fu,EVENTTYPE_CLOCK:()=>La,EVENTTYPE_FD_READ:()=>cu,EVENTTYPE_FD_WRITE:()=>uu,Event:()=>et,FDFLAGS_APPEND:()=>hi,FDFLAGS_DSYNC:()=>iu,FDFLAGS_NONBLOCK:()=>au,FDFLAGS_RSYNC:()=>ru,FDFLAGS_SYNC:()=>su,FD_STDERR:()=>rd,FD_STDIN:()=>id,FD_STDOUT:()=>ad,FILETYPE_BLOCK_DEVICE:()=>qc,FILETYPE_CHARACTER_DEVICE:()=>ao,FILETYPE_DIRECTORY:()=>$_,FILETYPE_REGULAR_FILE:()=>Jn,FILETYPE_SOCKET_DGRAM:()=>Yc,FILETYPE_SOCKET_STREAM:()=>Qc,FILETYPE_SYMBOLIC_LINK:()=>Kc,FILETYPE_UNKNOWN:()=>jc,FSTFLAGS_ATIM:()=>ou,FSTFLAGS_ATIM_NOW:()=>lu,FSTFLAGS_MTIM:()=>mu,FSTFLAGS_MTIM_NOW:()=>du,Fdstat:()=>Qn,Filestat:()=>Kn,Iovec:()=>Se,OFLAGS_CREAT:()=>ot,OFLAGS_DIRECTORY:()=>Zn,OFLAGS_EXCL:()=>bi,OFLAGS_TRUNC:()=>lt,PREOPENTYPE_DIR:()=>ro,Prestat:()=>tt,PrestatDir:()=>mi,RIFLAGS_RECV_PEEK:()=>Xu,RIFLAGS_RECV_WAITALL:()=>ju,RIGHTS_FD_ADVISE:()=>Ec,RIGHTS_FD_ALLOCATE:()=>Sc,RIGHTS_FD_DATASYNC:()=>gc,RIGHTS_FD_FDSTAT_SET_FLAGS:()=>xc,RIGHTS_FD_FILESTAT_GET:()=>Hc,RIGHTS_FD_FILESTAT_SET_SIZE:()=>Gc,RIGHTS_FD_FILESTAT_SET_TIMES:()=>Bc,RIGHTS_FD_READ:()=>wc,RIGHTS_FD_READDIR:()=>Mc,RIGHTS_FD_SEEK:()=>Tc,RIGHTS_FD_SYNC:()=>yc,RIGHTS_FD_TELL:()=>Ac,RIGHTS_FD_WRITE:()=>rt,RIGHTS_PATH_CREATE_DIRECTORY:()=>Ic,RIGHTS_PATH_CREATE_FILE:()=>Nc,RIGHTS_PATH_FILESTAT_GET:()=>Oc,RIGHTS_PATH_FILESTAT_SET_SIZE:()=>Uc,RIGHTS_PATH_FILESTAT_SET_TIMES:()=>kc,RIGHTS_PATH_LINK_SOURCE:()=>Rc,RIGHTS_PATH_LINK_TARGET:()=>Lc,RIGHTS_PATH_OPEN:()=>Cc,RIGHTS_PATH_READLINK:()=>Pc,RIGHTS_PATH_REMOVE_DIRECTORY:()=>zc,RIGHTS_PATH_RENAME_SOURCE:()=>Dc,RIGHTS_PATH_RENAME_TARGET:()=>Fc,RIGHTS_PATH_SYMLINK:()=>Wc,RIGHTS_PATH_UNLINK_FILE:()=>Vc,RIGHTS_POLL_FD_READWRITE:()=>$c,RIGHTS_SOCK_SHUTDOWN:()=>Xc,ROFLAGS_RECV_DATA_TRUNCATED:()=>qu,SDFLAGS_RD:()=>Yu,SDFLAGS_WR:()=>Qu,SIGNAL_ABRT:()=>Tu,SIGNAL_ALRM:()=>Ru,SIGNAL_BUS:()=>xu,SIGNAL_CHLD:()=>Cu,SIGNAL_CONT:()=>Mu,SIGNAL_FPE:()=>yu,SIGNAL_HUP:()=>hu,SIGNAL_ILL:()=>gu,SIGNAL_INT:()=>bu,SIGNAL_KILL:()=>Au,SIGNAL_NONE:()=>pu,SIGNAL_PIPE:()=>Nu,SIGNAL_POLL:()=>zu,SIGNAL_PROF:()=>Bu,SIGNAL_PWR:()=>Vu,SIGNAL_QUIT:()=>vu,SIGNAL_SEGV:()=>Su,SIGNAL_STOP:()=>Pu,SIGNAL_SYS:()=>$u,SIGNAL_TERM:()=>Lu,SIGNAL_TRAP:()=>wu,SIGNAL_TSTP:()=>Du,SIGNAL_TTIN:()=>Fu,SIGNAL_TTOU:()=>Ou,SIGNAL_URG:()=>Uu,SIGNAL_USR1:()=>Eu,SIGNAL_USR2:()=>Iu,SIGNAL_VTALRM:()=>Gu,SIGNAL_WINCH:()=>Wu,SIGNAL_XCPU:()=>ku,SIGNAL_XFSZ:()=>Hu,SUBCLOCKFLAGS_SUBSCRIPTION_CLOCK_ABSTIME:()=>Ca,Subscription:()=>nt,WHENCE_CUR:()=>pi,WHENCE_END:()=>st,WHENCE_SET:()=>fi});var id=0,ad=1,rd=2,it=0,at=1,sd=2,od=3,Z=0,ld=1,md=2,dd=3,cd=4,ud=5,fd=6,pd=7,X=8,hd=9,bd=10,vd=11,gd=12,wd=13,Td=14,xd=15,yd=16,Ad=17,Ed=18,Sd=19,Ne=20,Id=21,Nd=22,Rd=23,Ld=24,Cd=25,Md=26,Pd=27,hn=28,Dd=29,Fd=30,di=31,Od=32,Ud=33,kd=34,Hd=35,Gd=36,Na=37,Bd=38,Wd=39,zd=40,Vd=41,$d=42,Xd=43,Sn=44,jd=45,qd=46,Yd=47,Qd=48,Kd=49,Jd=50,Zd=51,Ra=52,_c=53,ln=54,ci=55,nc=56,ec=57,r_=58,tc=59,ic=60,ac=61,rc=62,Re=63,sc=64,oc=65,lc=66,mc=67,dc=68,cc=69,uc=70,fc=71,pc=72,hc=73,bc=74,vc=75,ui=76,gc=1,wc=2,Tc=4,xc=8,yc=16,Ac=32,rt=64,Ec=128,Sc=256,Ic=512,Nc=1024,Rc=2048,Lc=4096,Cc=8192,Mc=16384,Pc=32768,Dc=65536,Fc=131072,Oc=262144,Uc=524288,kc=1048576,Hc=2097152,Gc=4194304,Bc=8388608,Wc=16777216,zc=33554432,Vc=67108864,$c=134217728,Xc=268435456,Se=class n{static read_bytes(_,e){let t=new n;return t.buf=_.getUint32(e,!0),t.buf_len=_.getUint32(e+4,!0),t}static read_bytes_array(_,e,t){let a=[];for(let r=0;r<t;r++)a.push(n.read_bytes(_,e+8*r));return a}},Ie=class n{static read_bytes(_,e){let t=new n;return t.buf=_.getUint32(e,!0),t.buf_len=_.getUint32(e+4,!0),t}static read_bytes_array(_,e,t){let a=[];for(let r=0;r<t;r++)a.push(n.read_bytes(_,e+8*r));return a}},fi=0,pi=1,st=2,jc=0,qc=1,ao=2,$_=3,Jn=4,Yc=5,Qc=6,Kc=7,Yn=class{head_length(){return 24}name_length(){return this.dir_name.byteLength}write_head_bytes(_,e){_.setBigUint64(e,this.d_next,!0),_.setBigUint64(e+8,this.d_ino,!0),_.setUint32(e+16,this.dir_name.length,!0),_.setUint8(e+20,this.d_type)}write_name_bytes(_,e,t){_.set(this.dir_name.slice(0,Math.min(this.dir_name.byteLength,t)),e)}constructor(_,e,t,a){let r=new TextEncoder().encode(t);this.d_next=_,this.d_ino=e,this.d_namlen=r.byteLength,this.d_type=a,this.dir_name=r}},Jc=0,Zc=1,_u=2,nu=3,eu=4,tu=5,hi=1,iu=2,au=4,ru=8,su=16,Qn=class{write_bytes(_,e){_.setUint8(e,this.fs_filetype),_.setUint16(e+2,this.fs_flags,!0),_.setBigUint64(e+8,this.fs_rights_base,!0),_.setBigUint64(e+16,this.fs_rights_inherited,!0)}constructor(_,e){this.fs_rights_base=0n,this.fs_rights_inherited=0n,this.fs_filetype=_,this.fs_flags=e}},ou=1,lu=2,mu=4,du=8,ot=1,Zn=2,bi=4,lt=8,Kn=class{write_bytes(_,e){_.setBigUint64(e,this.dev,!0),_.setBigUint64(e+8,this.ino,!0),_.setUint8(e+16,this.filetype),_.setBigUint64(e+24,this.nlink,!0),_.setBigUint64(e+32,this.size,!0),_.setBigUint64(e+38,this.atim,!0),_.setBigUint64(e+46,this.mtim,!0),_.setBigUint64(e+52,this.ctim,!0)}constructor(_,e,t){this.dev=0n,this.nlink=0n,this.atim=0n,this.mtim=0n,this.ctim=0n,this.ino=_,this.filetype=e,this.size=t}},La=0,cu=1,uu=2,fu=1,Ca=1,nt=class n{static read_bytes(_,e){return new n(_.getBigUint64(e,!0),_.getUint8(e+8),_.getUint32(e+16,!0),_.getBigUint64(e+24,!0),_.getUint16(e+36,!0))}constructor(_,e,t,a,r){this.userdata=_,this.eventtype=e,this.clockid=t,this.timeout=a,this.flags=r}},et=class{write_bytes(_,e){_.setBigUint64(e,this.userdata,!0),_.setUint16(e+8,this.error,!0),_.setUint8(e+10,this.eventtype)}constructor(_,e,t){this.userdata=_,this.error=e,this.eventtype=t}},pu=0,hu=1,bu=2,vu=3,gu=4,wu=5,Tu=6,xu=7,yu=8,Au=9,Eu=10,Su=11,Iu=12,Nu=13,Ru=14,Lu=15,Cu=16,Mu=17,Pu=18,Du=19,Fu=20,Ou=21,Uu=22,ku=23,Hu=24,Gu=25,Bu=26,Wu=27,zu=28,Vu=29,$u=30,Xu=1,ju=2,qu=1,Yu=1,Qu=2,ro=0,mi=class{write_bytes(_,e){_.setUint32(e,this.pr_name.byteLength,!0)}constructor(_){this.pr_name=new TextEncoder().encode(_)}},tt=class n{static dir(_){let e=new n;return e.tag=ro,e.inner=new mi(_),e}write_bytes(_,e){_.setUint32(e,this.tag,!0),this.inner.write_bytes(_,e+4)}};var Ku=class{enable(_){this.log=Ju(_===void 0?!0:_,this.prefix)}get enabled(){return this.isEnabled}constructor(_){this.isEnabled=_,this.prefix="wasi:",this.enable(_)}};function Ju(n,_){return n?console.log.bind(console,"%c%s","color: #265BA0",_):()=>{}}var M_=new Ku(!1);var mt=class extends Error{constructor(_){super("exit with exit code "+_),this.code=_}},dt=class{start(_){this.inst=_;try{return _.exports._start(),0}catch(e){if(e instanceof mt)return e.code;throw e}}initialize(_){this.inst=_,_.exports._initialize&&_.exports._initialize()}constructor(_,e,t,a={}){this.args=[],this.env=[],this.fds=[],M_.enable(a.debug),this.args=_,this.env=e,this.fds=t;let r=this;this.wasiImport={args_sizes_get(s,o){let l=new DataView(r.inst.exports.memory.buffer);l.setUint32(s,r.args.length,!0);let m=0;for(let d of r.args)m+=d.length+1;return l.setUint32(o,m,!0),M_.log(l.getUint32(s,!0),l.getUint32(o,!0)),0},args_get(s,o){let l=new DataView(r.inst.exports.memory.buffer),m=new Uint8Array(r.inst.exports.memory.buffer),d=o;for(let c=0;c<r.args.length;c++){l.setUint32(s,o,!0),s+=4;let f=new TextEncoder().encode(r.args[c]);m.set(f,o),l.setUint8(o+f.length,0),o+=f.length+1}return M_.enabled&&M_.log(new TextDecoder("utf-8").decode(m.slice(d,o))),0},environ_sizes_get(s,o){let l=new DataView(r.inst.exports.memory.buffer);l.setUint32(s,r.env.length,!0);let m=0;for(let d of r.env)m+=new TextEncoder().encode(d).length+1;return l.setUint32(o,m,!0),M_.log(l.getUint32(s,!0),l.getUint32(o,!0)),0},environ_get(s,o){let l=new DataView(r.inst.exports.memory.buffer),m=new Uint8Array(r.inst.exports.memory.buffer),d=o;for(let c=0;c<r.env.length;c++){l.setUint32(s,o,!0),s+=4;let f=new TextEncoder().encode(r.env[c]);m.set(f,o),l.setUint8(o+f.length,0),o+=f.length+1}return M_.enabled&&M_.log(new TextDecoder("utf-8").decode(m.slice(d,o))),0},clock_res_get(s,o){let l;switch(s){case 1:{l=5000n;break}case 0:{l=1000000n;break}default:return 52}return new DataView(r.inst.exports.memory.buffer).setBigUint64(o,l,!0),0},clock_time_get(s,o,l){let m=new DataView(r.inst.exports.memory.buffer);if(s===0)m.setBigUint64(l,BigInt(new Date().getTime())*1000000n,!0);else if(s==1){let d;try{d=BigInt(Math.round(performance.now()*1e6))}catch{d=0n}m.setBigUint64(l,d,!0)}else m.setBigUint64(l,0n,!0);return 0},fd_advise(s,o,l,m){return r.fds[s]!=null?0:8},fd_allocate(s,o,l){return r.fds[s]!=null?r.fds[s].fd_allocate(o,l):8},fd_close(s){if(r.fds[s]!=null){let o=r.fds[s].fd_close();return r.fds[s]=void 0,o}else return 8},fd_datasync(s){return r.fds[s]!=null?r.fds[s].fd_sync():8},fd_fdstat_get(s,o){if(r.fds[s]!=null){let{ret:l,fdstat:m}=r.fds[s].fd_fdstat_get();return m?.write_bytes(new DataView(r.inst.exports.memory.buffer),o),l}else return 8},fd_fdstat_set_flags(s,o){return r.fds[s]!=null?r.fds[s].fd_fdstat_set_flags(o):8},fd_fdstat_set_rights(s,o,l){return r.fds[s]!=null?r.fds[s].fd_fdstat_set_rights(o,l):8},fd_filestat_get(s,o){if(r.fds[s]!=null){let{ret:l,filestat:m}=r.fds[s].fd_filestat_get();return m?.write_bytes(new DataView(r.inst.exports.memory.buffer),o),l}else return 8},fd_filestat_set_size(s,o){return r.fds[s]!=null?r.fds[s].fd_filestat_set_size(o):8},fd_filestat_set_times(s,o,l,m){return r.fds[s]!=null?r.fds[s].fd_filestat_set_times(o,l,m):8},fd_pread(s,o,l,m,d){let c=new DataView(r.inst.exports.memory.buffer),f=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let u=Se.read_bytes_array(c,o,l),w=0;for(let p of u){let{ret:b,data:T}=r.fds[s].fd_pread(p.buf_len,m);if(b!=0)return c.setUint32(d,w,!0),b;if(f.set(T,p.buf),w+=T.length,m+=BigInt(T.length),T.length!=p.buf_len)break}return c.setUint32(d,w,!0),0}else return 8},fd_prestat_get(s,o){let l=new DataView(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let{ret:m,prestat:d}=r.fds[s].fd_prestat_get();return d?.write_bytes(l,o),m}else return 8},fd_prestat_dir_name(s,o,l){if(r.fds[s]!=null){let{ret:m,prestat:d}=r.fds[s].fd_prestat_get();if(d==null)return m;let c=d.inner.pr_name;return new Uint8Array(r.inst.exports.memory.buffer).set(c.slice(0,l),o),c.byteLength>l?37:0}else return 8},fd_pwrite(s,o,l,m,d){let c=new DataView(r.inst.exports.memory.buffer),f=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let u=Ie.read_bytes_array(c,o,l),w=0;for(let p of u){let b=f.slice(p.buf,p.buf+p.buf_len),{ret:T,nwritten:y}=r.fds[s].fd_pwrite(b,m);if(T!=0)return c.setUint32(d,w,!0),T;if(w+=y,m+=BigInt(y),y!=b.byteLength)break}return c.setUint32(d,w,!0),0}else return 8},fd_read(s,o,l,m){let d=new DataView(r.inst.exports.memory.buffer),c=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let f=Se.read_bytes_array(d,o,l),u=0;for(let w of f){let{ret:p,data:b}=r.fds[s].fd_read(w.buf_len);if(p!=0)return d.setUint32(m,u,!0),p;if(c.set(b,w.buf),u+=b.length,b.length!=w.buf_len)break}return d.setUint32(m,u,!0),0}else return 8},fd_readdir(s,o,l,m,d){let c=new DataView(r.inst.exports.memory.buffer),f=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let u=0;for(;;){let{ret:w,dirent:p}=r.fds[s].fd_readdir_single(m);if(w!=0)return c.setUint32(d,u,!0),w;if(p==null)break;if(l-u<p.head_length()){u=l;break}let b=new ArrayBuffer(p.head_length());if(p.write_head_bytes(new DataView(b),0),f.set(new Uint8Array(b).slice(0,Math.min(b.byteLength,l-u)),o),o+=p.head_length(),u+=p.head_length(),l-u<p.name_length()){u=l;break}p.write_name_bytes(f,o,l-u),o+=p.name_length(),u+=p.name_length(),m=p.d_next}return c.setUint32(d,u,!0),0}else return 8},fd_renumber(s,o){if(r.fds[s]!=null&&r.fds[o]!=null){let l=r.fds[o].fd_close();return l!=0?l:(r.fds[o]=r.fds[s],r.fds[s]=void 0,0)}else return 8},fd_seek(s,o,l,m){let d=new DataView(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let{ret:c,offset:f}=r.fds[s].fd_seek(o,l);return d.setBigInt64(m,f,!0),c}else return 8},fd_sync(s){return r.fds[s]!=null?r.fds[s].fd_sync():8},fd_tell(s,o){let l=new DataView(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let{ret:m,offset:d}=r.fds[s].fd_tell();return l.setBigUint64(o,d,!0),m}else return 8},fd_write(s,o,l,m){let d=new DataView(r.inst.exports.memory.buffer),c=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let f=Ie.read_bytes_array(d,o,l),u=0;for(let w of f){let p=c.slice(w.buf,w.buf+w.buf_len),{ret:b,nwritten:T}=r.fds[s].fd_write(p);if(b!=0)return d.setUint32(m,u,!0),b;if(u+=T,T!=p.byteLength)break}return d.setUint32(m,u,!0),0}else return 8},path_create_directory(s,o,l){let m=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let d=new TextDecoder("utf-8").decode(m.slice(o,o+l));return r.fds[s].path_create_directory(d)}else return 8},path_filestat_get(s,o,l,m,d){let c=new DataView(r.inst.exports.memory.buffer),f=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let u=new TextDecoder("utf-8").decode(f.slice(l,l+m)),{ret:w,filestat:p}=r.fds[s].path_filestat_get(o,u);return p?.write_bytes(c,d),w}else return 8},path_filestat_set_times(s,o,l,m,d,c,f){let u=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let w=new TextDecoder("utf-8").decode(u.slice(l,l+m));return r.fds[s].path_filestat_set_times(o,w,d,c,f)}else return 8},path_link(s,o,l,m,d,c,f){let u=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null&&r.fds[d]!=null){let w=new TextDecoder("utf-8").decode(u.slice(l,l+m)),p=new TextDecoder("utf-8").decode(u.slice(c,c+f)),{ret:b,inode_obj:T}=r.fds[s].path_lookup(w,o);return T==null?b:r.fds[d].path_link(p,T,!1)}else return 8},path_open(s,o,l,m,d,c,f,u,w){let p=new DataView(r.inst.exports.memory.buffer),b=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let T=new TextDecoder("utf-8").decode(b.slice(l,l+m));M_.log(T);let{ret:y,fd_obj:S}=r.fds[s].path_open(o,T,d,c,f,u);if(y!=0)return y;r.fds.push(S);let h=r.fds.length-1;return p.setUint32(w,h,!0),0}else return 8},path_readlink(s,o,l,m,d,c){let f=new DataView(r.inst.exports.memory.buffer),u=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let w=new TextDecoder("utf-8").decode(u.slice(o,o+l));M_.log(w);let{ret:p,data:b}=r.fds[s].path_readlink(w);if(b!=null){let T=new TextEncoder().encode(b);if(T.length>d)return f.setUint32(c,0,!0),8;u.set(T,m),f.setUint32(c,T.length,!0)}return p}else return 8},path_remove_directory(s,o,l){let m=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let d=new TextDecoder("utf-8").decode(m.slice(o,o+l));return r.fds[s].path_remove_directory(d)}else return 8},path_rename(s,o,l,m,d,c){let f=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null&&r.fds[m]!=null){let u=new TextDecoder("utf-8").decode(f.slice(o,o+l)),w=new TextDecoder("utf-8").decode(f.slice(d,d+c)),{ret:p,inode_obj:b}=r.fds[s].path_unlink(u);if(b==null)return p;if(p=r.fds[m].path_link(w,b,!0),p!=0&&r.fds[s].path_link(u,b,!0)!=0)throw"path_link should always return success when relinking an inode back to the original place";return p}else return 8},path_symlink(s,o,l,m,d){let c=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[l]!=null){let f=new TextDecoder("utf-8").decode(c.slice(s,s+o)),u=new TextDecoder("utf-8").decode(c.slice(m,m+d));return 58}else return 8},path_unlink_file(s,o,l){let m=new Uint8Array(r.inst.exports.memory.buffer);if(r.fds[s]!=null){let d=new TextDecoder("utf-8").decode(m.slice(o,o+l));return r.fds[s].path_unlink_file(d)}else return 8},poll_oneoff(s,o,l){if(l===0)return 28;if(l>1)return M_.log("poll_oneoff: only a single subscription is supported"),58;let m=new DataView(r.inst.exports.memory.buffer),d=nt.read_bytes(m,s),c=d.eventtype,f=d.clockid,u=d.timeout;if(c!==La)return M_.log("poll_oneoff: only clock subscriptions are supported"),58;let w;if(f===1)w=()=>BigInt(Math.round(performance.now()*1e6));else if(f===0)w=()=>BigInt(new Date().getTime())*1000000n;else return 28;let p=(d.flags&Ca)!==0?u:w()+u;for(;p>w(););return new et(d.userdata,0,c).write_bytes(m,o),0},proc_exit(s){throw new mt(s)},proc_raise(s){throw"raised signal "+s},sched_yield(){},random_get(s,o){let l=new Uint8Array(r.inst.exports.memory.buffer).subarray(s,s+o);if("crypto"in globalThis&&(typeof SharedArrayBuffer>"u"||!(r.inst.exports.memory.buffer instanceof SharedArrayBuffer)))for(let m=0;m<o;m+=65536)crypto.getRandomValues(l.subarray(m,m+65536));else for(let m=0;m<o;m++)l[m]=Math.random()*256|0},sock_recv(s,o,l){throw"sockets not supported"},sock_send(s,o,l){throw"sockets not supported"},sock_shutdown(s,o){throw"sockets not supported"},sock_accept(s,o){throw"sockets not supported"}}}};var bn=class{fd_allocate(_,e){return 58}fd_close(){return 0}fd_fdstat_get(){return{ret:58,fdstat:null}}fd_fdstat_set_flags(_){return 58}fd_fdstat_set_rights(_,e){return 58}fd_filestat_get(){return{ret:58,filestat:null}}fd_filestat_set_size(_){return 58}fd_filestat_set_times(_,e,t){return 58}fd_pread(_,e){return{ret:58,data:new Uint8Array}}fd_prestat_get(){return{ret:58,prestat:null}}fd_pwrite(_,e){return{ret:58,nwritten:0}}fd_read(_){return{ret:58,data:new Uint8Array}}fd_readdir_single(_){return{ret:58,dirent:null}}fd_seek(_,e){return{ret:58,offset:0n}}fd_sync(){return 0}fd_tell(){return{ret:58,offset:0n}}fd_write(_){return{ret:58,nwritten:0}}path_create_directory(_){return 58}path_filestat_get(_,e){return{ret:58,filestat:null}}path_filestat_set_times(_,e,t,a,r){return 58}path_link(_,e,t){return 58}path_unlink(_){return{ret:58,inode_obj:null}}path_lookup(_,e){return{ret:58,inode_obj:null}}path_open(_,e,t,a,r,s){return{ret:54,fd_obj:null}}path_readlink(_){return{ret:58,data:null}}path_remove_directory(_){return 58}path_rename(_,e,t){return 58}path_unlink_file(_){return 58}},tn=class n{static issue_ino(){return n.next_ino++}static root_ino(){return 0n}constructor(){this.ino=n.issue_ino()}};tn.next_ino=1n;var vi=class extends bn{fd_allocate(_,e){if(!(this.file.size>_+e)){let t=new Uint8Array(Number(_+e));t.set(this.file.data,0),this.file.data=t}return 0}fd_fdstat_get(){return{ret:0,fdstat:new Qn(Jn,0)}}fd_filestat_set_size(_){if(this.file.size>_)this.file.data=new Uint8Array(this.file.data.buffer.slice(0,Number(_)));else{let e=new Uint8Array(Number(_));e.set(this.file.data,0),this.file.data=e}return 0}fd_read(_){let e=this.file.data.slice(Number(this.file_pos),Number(this.file_pos+BigInt(_)));return this.file_pos+=BigInt(e.length),{ret:0,data:e}}fd_pread(_,e){return{ret:0,data:this.file.data.slice(Number(e),Number(e+BigInt(_)))}}fd_seek(_,e){let t;switch(e){case fi:t=_;break;case pi:t=this.file_pos+_;break;case st:t=BigInt(this.file.data.byteLength)+_;break;default:return{ret:28,offset:0n}}return t<0?{ret:28,offset:0n}:(this.file_pos=t,{ret:0,offset:this.file_pos})}fd_tell(){return{ret:0,offset:this.file_pos}}fd_write(_){if(this.file.readonly)return{ret:8,nwritten:0};if(this.file_pos+BigInt(_.byteLength)>this.file.size){let e=this.file.data;this.file.data=new Uint8Array(Number(this.file_pos+BigInt(_.byteLength))),this.file.data.set(e)}return this.file.data.set(_,Number(this.file_pos)),this.file_pos+=BigInt(_.byteLength),{ret:0,nwritten:_.byteLength}}fd_pwrite(_,e){if(this.file.readonly)return{ret:8,nwritten:0};if(e+BigInt(_.byteLength)>this.file.size){let t=this.file.data;this.file.data=new Uint8Array(Number(e+BigInt(_.byteLength))),this.file.data.set(t)}return this.file.data.set(_,Number(e)),{ret:0,nwritten:_.byteLength}}fd_filestat_get(){return{ret:0,filestat:this.file.stat()}}constructor(_){super(),this.file_pos=0n,this.file=_}},ct=class extends bn{fd_seek(_,e){return{ret:8,offset:0n}}fd_tell(){return{ret:8,offset:0n}}fd_allocate(_,e){return 8}fd_fdstat_get(){return{ret:0,fdstat:new Qn($_,0)}}fd_readdir_single(_){if(M_.enabled&&(M_.log("readdir_single",_),M_.log(_,this.dir.contents.keys())),_==0n)return{ret:0,dirent:new Yn(1n,this.dir.ino,".",$_)};if(_==1n)return{ret:0,dirent:new Yn(2n,this.dir.parent_ino(),"..",$_)};if(_>=BigInt(this.dir.contents.size)+2n)return{ret:0,dirent:null};let[e,t]=Array.from(this.dir.contents.entries())[Number(_-2n)];return{ret:0,dirent:new Yn(_+1n,t.ino,e,t.stat().filetype)}}path_filestat_get(_,e){let{ret:t,path:a}=On.from(e);if(a==null)return{ret:t,filestat:null};let{ret:r,entry:s}=this.dir.get_entry_for_path(a);return s==null?{ret:r,filestat:null}:{ret:0,filestat:s.stat()}}path_lookup(_,e){let{ret:t,path:a}=On.from(_);if(a==null)return{ret:t,inode_obj:null};let{ret:r,entry:s}=this.dir.get_entry_for_path(a);return s==null?{ret:r,inode_obj:null}:{ret:0,inode_obj:s}}path_open(_,e,t,a,r,s){let{ret:o,path:l}=On.from(e);if(l==null)return{ret:o,fd_obj:null};let{ret:m,entry:d}=this.dir.get_entry_for_path(l);if(d==null){if(m!=44)return{ret:m,fd_obj:null};if((t&ot)==ot){let{ret:c,entry:f}=this.dir.create_entry_for_path(e,(t&Zn)==Zn);if(f==null)return{ret:c,fd_obj:null};d=f}else return{ret:44,fd_obj:null}}else if((t&bi)==bi)return{ret:20,fd_obj:null};return(t&Zn)==Zn&&d.stat().filetype!==$_?{ret:54,fd_obj:null}:d.path_open(t,a,s)}path_create_directory(_){return this.path_open(0,_,ot|Zn,0n,0n,0).ret}path_link(_,e,t){let{ret:a,path:r}=On.from(_);if(r==null)return a;if(r.is_dir)return 44;let{ret:s,parent_entry:o,filename:l,entry:m}=this.dir.get_parent_dir_and_entry_for_path(r,!0);if(o==null||l==null)return s;if(m!=null){let d=e.stat().filetype==$_,c=m.stat().filetype==$_;if(d&&c)if(t&&m instanceof vn){if(m.contents.size!=0)return 55}else return 20;else{if(d&&!c)return 54;if(!d&&c)return 31;if(!(e.stat().filetype==Jn&&m.stat().filetype==Jn))return 20}}return!t&&e.stat().filetype==$_?63:(o.contents.set(l,e),0)}path_unlink(_){let{ret:e,path:t}=On.from(_);if(t==null)return{ret:e,inode_obj:null};let{ret:a,parent_entry:r,filename:s,entry:o}=this.dir.get_parent_dir_and_entry_for_path(t,!0);return r==null||s==null?{ret:a,inode_obj:null}:o==null?{ret:44,inode_obj:null}:(r.contents.delete(s),{ret:0,inode_obj:o})}path_unlink_file(_){let{ret:e,path:t}=On.from(_);if(t==null)return e;let{ret:a,parent_entry:r,filename:s,entry:o}=this.dir.get_parent_dir_and_entry_for_path(t,!1);return r==null||s==null||o==null?a:o.stat().filetype===$_?31:(r.contents.delete(s),0)}path_remove_directory(_){let{ret:e,path:t}=On.from(_);if(t==null)return e;let{ret:a,parent_entry:r,filename:s,entry:o}=this.dir.get_parent_dir_and_entry_for_path(t,!1);return r==null||s==null||o==null?a:!(o instanceof vn)||o.stat().filetype!==$_?54:o.contents.size!==0?55:r.contents.delete(s)?0:44}fd_filestat_get(){return{ret:0,filestat:this.dir.stat()}}fd_filestat_set_size(_){return 8}fd_read(_){return{ret:8,data:new Uint8Array}}fd_pread(_,e){return{ret:8,data:new Uint8Array}}fd_write(_){return{ret:8,nwritten:0}}fd_pwrite(_,e){return{ret:8,nwritten:0}}constructor(_){super(),this.dir=_}},Le=class extends ct{fd_prestat_get(){return{ret:0,prestat:tt.dir(this.prestat_name)}}constructor(_,e){super(new vn(e)),this.prestat_name=_}},Ce=class extends tn{path_open(_,e,t){if(this.readonly&&(e&BigInt(64))==BigInt(64))return{ret:63,fd_obj:null};if((_&lt)==lt){if(this.readonly)return{ret:63,fd_obj:null};this.data=new Uint8Array([])}let a=new vi(this);return t&hi&&a.fd_seek(0n,st),{ret:0,fd_obj:a}}get size(){return BigInt(this.data.byteLength)}stat(){return new Kn(this.ino,Jn,this.size)}constructor(_,e){super(),this.data=new Uint8Array(_),this.readonly=!!e?.readonly}},On=class so{static from(_){let e=new so;if(e.is_dir=_.endsWith("/"),_.startsWith("/"))return{ret:76,path:null};if(_.includes("\0"))return{ret:28,path:null};for(let t of _.split("/"))if(!(t===""||t===".")){if(t===".."){if(e.parts.pop()==null)return{ret:76,path:null};continue}e.parts.push(t)}return{ret:0,path:e}}to_path_string(){let _=this.parts.join("/");return this.is_dir&&(_+="/"),_}constructor(){this.parts=[],this.is_dir=!1}},vn=class n extends tn{parent_ino(){return this.parent==null?tn.root_ino():this.parent.ino}path_open(_,e,t){return{ret:0,fd_obj:new ct(this)}}stat(){return new Kn(this.ino,$_,0n)}get_entry_for_path(_){let e=this;for(let t of _.parts){if(!(e instanceof n))return{ret:54,entry:null};let a=e.contents.get(t);if(a!==void 0)e=a;else return M_.log(t),{ret:44,entry:null}}return _.is_dir&&e.stat().filetype!=$_?{ret:54,entry:null}:{ret:0,entry:e}}get_parent_dir_and_entry_for_path(_,e){let t=_.parts.pop();if(t===void 0)return{ret:28,parent_entry:null,filename:null,entry:null};let{ret:a,entry:r}=this.get_entry_for_path(_);if(r==null)return{ret:a,parent_entry:null,filename:null,entry:null};if(!(r instanceof n))return{ret:54,parent_entry:null,filename:null,entry:null};let s=r.contents.get(t);return s===void 0?e?{ret:0,parent_entry:r,filename:t,entry:null}:{ret:44,parent_entry:null,filename:null,entry:null}:_.is_dir&&s.stat().filetype!=$_?{ret:54,parent_entry:null,filename:null,entry:null}:{ret:0,parent_entry:r,filename:t,entry:s}}create_entry_for_path(_,e){let{ret:t,path:a}=On.from(_);if(a==null)return{ret:t,entry:null};let{ret:r,parent_entry:s,filename:o,entry:l}=this.get_parent_dir_and_entry_for_path(a,!0);if(s==null||o==null)return{ret:r,entry:null};if(l!=null)return{ret:20,entry:null};M_.log("create",a);let m;return e?m=new n(new Map):m=new Ce(new ArrayBuffer(0)),s.contents.set(o,m),l=m,{ret:0,entry:l}}constructor(_){super(),this.parent=null,_ instanceof Array?this.contents=new Map(_):this.contents=_;for(let e of this.contents.values())e instanceof n&&(e.parent=this)}};function Zu(n){let _=n.replace(/\\/g,"/"),e=_.startsWith("/")?_:`/${_}`,t=[];for(let a of e.split("/"))if(!(!a||a===".")){if(a==="..")throw new Error(`wasm-clang does not allow guest path traversal: ${n}`);t.push(a)}return`/${t.join("/")}`}function oo(n){return typeof n=="string"?new TextEncoder().encode(n):n instanceof Uint8Array?new Uint8Array(n):new Uint8Array(n)}var gi=class extends bn{ino=tn.issue_ino();decoder=new TextDecoder("utf-8",{ignoreBOM:!0});chunks=[];output;constructor(_){super(),this.output=_}fd_filestat_get(){return{ret:f_.ERRNO_SUCCESS,filestat:new f_.Filestat(this.ino,f_.FILETYPE_CHARACTER_DEVICE,0n)}}fd_fdstat_get(){let _=new f_.Fdstat(f_.FILETYPE_CHARACTER_DEVICE,0);return _.fs_rights_base=BigInt(f_.RIGHTS_FD_WRITE),{ret:f_.ERRNO_SUCCESS,fdstat:_}}fd_write(_){let e=this.decoder.decode(_,{stream:!0});return this.chunks.push(e),this.output?.(e),{ret:f_.ERRNO_SUCCESS,nwritten:_.byteLength}}getText(){let _=this.decoder.decode();return _&&(this.chunks.push(_),this.output?.(_)),this.chunks.join("")}},Ma=class{currentChunk=new Uint8Array(0);currentOffset=0;readInput;constructor(_){this.readInput=_}read(_){if(_===0)return new Uint8Array(0);for(;this.currentOffset>=this.currentChunk.length;){let t=this.readInput?.();if(t==null)return new Uint8Array(0);this.currentChunk=oo(t),this.currentOffset=0,this.currentChunk.byteLength}let e=this.currentChunk.slice(this.currentOffset,this.currentOffset+_);return this.currentOffset+=e.byteLength,e}},Pa=class extends bn{ino=tn.issue_ino();source;constructor(_){super(),this.source=_}fd_filestat_get(){return{ret:f_.ERRNO_SUCCESS,filestat:new f_.Filestat(this.ino,f_.FILETYPE_CHARACTER_DEVICE,0n)}}fd_fdstat_get(){let _=new f_.Fdstat(f_.FILETYPE_CHARACTER_DEVICE,0);return _.fs_rights_base=BigInt(f_.RIGHTS_FD_READ),{ret:f_.ERRNO_SUCCESS,fdstat:_}}fd_read(_){return{ret:f_.ERRNO_SUCCESS,data:this.source.read(_)}}},Da=class n extends Map{owner;constructor(_){super(),this.owner=_}set(_,e){if(e instanceof vn&&(e.parent_ino=()=>this.owner.ino,!(e.contents instanceof n))){let t=new n(e);for(let[a,r]of e.contents)t.set(a,r);e.contents=t}return super.set(_,e)}};function wi(n={}){let _=(n.files||[]).map(d=>({...d,path:Zu(d.path)})),e=new Set;for(let d of _){if(d.path==="/")throw new Ln("invalid-path","A guest file cannot replace the root directory");if(d.path==="/tmp")throw new Ln("path-prefix-collision","Guest file /tmp conflicts with the preopened temporary directory",{path:d.path});if(e.has(d.path))throw new Ln("duplicate-path",`Duplicate guest file path: ${d.path}`,{path:d.path});e.add(d.path)}for(let d of _){let c=d.path.slice(1).split("/");for(let f=1;f<c.length;f++){let u=`/${c.slice(0,f).join("/")}`;if(e.has(u))throw new Ln("path-prefix-collision",`Guest file ${u} conflicts with descendant ${d.path}`,{path:d.path})}}let t=new Le("/",new Map),a=t.dir;a.contents=new Da(a);let r=new Le("/tmp",new Map);a.contents.set("tmp",r.dir);for(let d of _){let c=d.path.slice(1).split("/"),f=a;for(let u of c.slice(0,-1)){let w=f.contents.get(u);if(w instanceof vn){f=w;continue}let p=new vn(new Map);f.contents.set(u,p),f=p}f.contents.set(c.at(-1),new Ce(oo(d.contents)))}let s=new Ma(n.stdin),o=new gi(n.stdout),l=new gi(n.stderr),m=new Map([["PWD","/"]]);for(let[d,c]of Object.entries(n.env||{}))m.set(d,c);return{args:[n.programName||"main.wasm",...n.args||[]],envEntries:Array.from(m.entries()).map(([d,c])=>`${d}=${c}`),rootDirectory:a,stdout:o,stderr:l,fds:[new Pa(s),o,l,r,t]}}async function ut(n,_={}){if(n.target!=="wasm32-wasi"||n.format!=="wasi-core-wasm")throw new Error("wasm-clang currently executes only wasm32-wasi preview1 core wasm artifacts.");let e=wi({..._,programName:_.programName||n.fileName}),t=new dt(e.args,e.envEntries,e.fds,{debug:!1}),a=new TextEncoder;t.wasiImport.args_sizes_get=(f,u)=>{let w=new DataView(t.inst.exports.memory.buffer);return w.setUint32(f,e.args.length,!0),w.setUint32(u,e.args.reduce((p,b)=>p+a.encode(b).length+1,0),!0),f_.ERRNO_SUCCESS};let r=n.bytes instanceof Uint8Array?new Uint8Array(n.bytes):new Uint8Array(n.bytes),s=ye(_.maxWasmMemoryBytes);s!==void 0&&Xs(r,s);let o=s===void 0&&n.wasm?n.wasm:await WebAssembly.compile(r);if(s!==void 0&&WebAssembly.Module.imports(o).some(f=>f.kind==="memory"))throw new V_("Clang memory limits do not support imported memory");let l={current:null},m=typeof _.extraImports=="function"?await _.extraImports({host:e,module:o,instance:l}):_.extraImports||{},d=await WebAssembly.instantiate(o,{...m,wasi_unstable:t.wasiImport,wasi_snapshot_preview1:t.wasiImport});return l.current=d,{exitCode:t.start(d),stdout:e.stdout.getText(),stderr:e.stderr.getText()}}var lo=Object.freeze({"runtime-manifest.v1.json":Object.freeze({bytes:876,sha256:"1420808d0391ff2d8a2fdf2a9f6bbce8f728e06b1ed1651029ed80b226101444"}),"bin/memfs.wasm.gz":Object.freeze({bytes:38702,sha256:"cbca9e27ceafbca840603a39fc71e4f83bfb085237c8eab84fd0401ac76806c7"}),"bin/clang.wasm.gz":Object.freeze({bytes:15721977,sha256:"b1174438d9a67b7ff11e623541b9a0572c024a9e798084b9b021dd9da2da0874"}),"bin/lld.wasm.gz":Object.freeze({bytes:7837837,sha256:"f842a9b5df3c6d326f0260bfd313c11c2e22bc8b8ae0387deede9a4af55779cd"}),"bin/sysroot.tar.gz":Object.freeze({bytes:5401380,sha256:"195e8083bace1baf86014f134a210db354cd77825988eaac7d262161cf496c4f"}),"objective-c/libobjc.a":Object.freeze({bytes:190272,sha256:"1dde20d4ce78eed271ab725062ef25f1923b20d51384943c9b8f7177eb1fc2d9"}),"objective-c/headers.json":Object.freeze({bytes:83231,sha256:"64bf5a09feffa612e6f82cfc52f3d6a9c5e4fc3064c3824c24aeea59cb544d8e"})});var Ti="https://clang-wasm-assets.invalid/";function xi(n,_){if(n.baseUrl!=null&&n.baseUrl!=="")return _f(n);if(!_)throw new Error("baseUrl is required here. The assets that ship in this package can only be read where there is a filesystem, and a browser cannot reach a file inside an npm package - copy them somewhere your page can fetch with `npx --package @live-codes/clang-wasm clang-wasm-copy-assets <dir>` and pass that directory as baseUrl.");return nf(_)}function _f(n){let _;try{_=xe(n.baseUrl)}catch(t){throw new Error(`baseUrl must be an absolute http(s) URL, or relative to the page in a browser: ${t.message}`,{cause:t})}let e=n.objectiveCBaseUrl?xe(n.objectiveCBaseUrl):new URL("objective-c/",_).href;return{kind:"hosted",key:`${_}\0${e}`,baseUrl:_,objectiveCBaseUrl:e,description:_,async loadManifest(){return Sa(Ia(_))},readAsset:t=>tf(new URL(t,_),t),installFetch(){}}}function nf(n){let _={kind:"packaged",key:`packaged\0${n.root.href}`,baseUrl:Ti,objectiveCBaseUrl:new URL("objective-c/",Ti).href,description:`the assets packaged with this library (${n.root.href})`,readAsset:e=>af(n,e),async loadManifest(){let e=await _.readAsset("runtime-manifest.v1.json");return li(JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e)))},installFetch:()=>ef(_)};return _}var mo=null;function ef(n){if(mo===n)return;let _=globalThis.fetch;globalThis.fetch=(e,t)=>{let a=typeof e=="string"?e:e instanceof URL?e.href:e?.url??"";return a.startsWith(Ti)?n.readAsset(a.slice(Ti.length)).then(r=>new Response(r)):_.call(globalThis,e,t)},mo=n}async function tf(n,_){let e=await fetch(n);if(!e.ok){let a=await fetch(`${n}.gz`);if(!a.ok)throw new Error(`Failed to load the runtime asset ${n}: ${e.status}`);e=a}let t=new Uint8Array(await e.arrayBuffer());return co(_,rf(t)?await sf(t,_):t)}async function af(n,_){let e;try{e=await n.readFile(_)}catch(t){throw new Error(`Failed to read the packaged asset ${_} from ${n.root.href}: ${t.message}`,{cause:t})}return co(_,e)}async function co(n,_){let e=lo[n];if(!e)throw new Error(`No pinned receipt for the runtime asset ${n}`);if(_.byteLength!==e.bytes)throw new Error(`The runtime asset ${n} is ${_.byteLength} bytes, expected ${e.bytes}`);let t=await of(_);if(t!==e.sha256)throw new Error(`The runtime asset ${n} failed SHA-256 verification: expected ${e.sha256}, got ${t}`);return _}var rf=n=>n.byteLength>2&&n[0]===31&&n[1]===139;async function sf(n,_){if(typeof DecompressionStream!="function")throw new Error(`Inflating the runtime asset ${_} needs DecompressionStream`);let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}async function of(n){let _=globalThis.crypto?.subtle;if(!_)throw new Error("Verifying the runtime assets needs crypto.subtle: a secure context in the browser, or Node 20 and later.");let e=await _.digest("SHA-256",n);return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}var lf=128*1024*1024,yi=new Map;async function Ai(n,_={}){let e=yi.get(n.key);e||(e=df(n,_).catch(a=>{throw yi.delete(n.key),a}),yi.set(n.key,e));let t=await e;return t.references+=1,_.onProgress&&t.progressSinks.add(_.onProgress),t}function Ei(n,_){_&&n.progressSinks.delete(_),n.references-=1,n.references<=0&&yi.delete(n.key)}async function Si(n,_){let e=n.queue,t;n.queue=new Promise(a=>{t=a}),await e;try{return await _()}finally{t()}}async function ft(n,_){let{runtime:e}=n,t=e.log,a=n.compilerOutput,r=[];e.log=!0,n.compilerOutput=l=>r.push(l);let s,o=null;try{s=await _()}catch(l){o=l}finally{n.compilerOutput=a,e.log=t}return{result:s,raw:r.join(""),error:o}}function mf(){typeof globalThis.SharedArrayBuffer>"u"&&(globalThis.SharedArrayBuffer=class{})}async function df(n,_){mf();let e={key:n.key,source:n,references:0,queue:Promise.resolve(),progressSinks:new Set,runtime:null,objectiveCRuntime:{pending:null,builds:0},compilerOutput:()=>{}},t;try{t=await n.loadManifest()}catch(r){throw new Error(`Failed to load the runtime manifest from ${n.description}: ${r.message}`,{cause:r})}n.installFetch();let a=new Ee({runtimeBaseUrl:n.baseUrl,manifest:t,stdin:()=>"",stdout:r=>e.compilerOutput(r),progress:r=>{for(let s of e.progressSinks)s(r)},maxAssetBytes:_.maxAssetBytes??lf});return await a.ready,e.runtime=a,e}async function uo(n){return n.objectiveCRuntime.pending||(n.objectiveCRuntime.pending=cf(n).catch(_=>{throw n.objectiveCRuntime.pending=null,_})),n.objectiveCRuntime.pending}async function cf(n){let[_,e]=await Promise.all([n.source.readAsset("objective-c/libobjc.a"),n.source.readAsset("objective-c/headers.json")]);for(let[t,a]of uf(e))Me(n.runtime,t,a);n.runtime.memfs.addFile("libobjc.a",_)}function uf(n){let _;try{_=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(n))}catch(t){throw new Error("The Objective-C headers asset is not valid UTF-8 JSON",{cause:t})}if(!_||typeof _!="object"||Array.isArray(_))throw new Error("The Objective-C headers asset is not an object");let e=[];for(let[t,a]of Object.entries(_)){if(typeof a!="string")throw new Error(`The Objective-C headers asset has a non-string source for ${t}`);if(!ff(t))throw new Error(`The Objective-C headers asset has an unsafe path: ${t}`);e.push([t,a])}return e}var ff=n=>n.length>0&&!n.startsWith("/")&&!n.includes("\\")&&!/^[A-Za-z]:/.test(n)&&n.split("/").every(_=>_&&_!=="."&&_!==".."),Me=(n,_,e)=>{let t=_.split("/").slice(0,-1),a="";for(let r of t){a=a?`${a}/${r}`:r;try{n.memfs.addDirectory(a)}catch{}}n.memfs.addFile(_,e)};async function fo(n,_={}){let e=[],t=[],a=wi({args:_.args??[],env:_.env??{},files:_.files??[],programName:_.programName,stdin:_.stdin,stdout:l=>e.push(l),stderr:l=>t.push(l)}),r=new dt(a.args,a.envEntries,a.fds,{debug:!1}),s=await WebAssembly.instantiate(n,{wasi_snapshot_preview1:r.wasiImport,wasi_unstable:r.wasiImport});return{exitCode:r.start(s),stdout:e.join(""),stderr:t.join(""),readFile:l=>pf(a,l)}}function pf(n,_){let e=String(_).replaceAll("\\","/").split("/").filter(r=>r&&r!=="."&&r!==".."),t=n.rootDirectory;for(let r of e)if(t=t?.contents?.get(r),!t)return null;let a=t?.data;return a instanceof Uint8Array?new Uint8Array(a):a instanceof ArrayBuffer?new Uint8Array(a):null}function po({packaged:n}){async function _(e={}){let t=xi(e,n),a=await Ai(t,e),r=!1;return{runtime:a.runtime,assetSource:t.description,addFile:(s,o)=>Me(a.runtime,s,o),lock:s=>Si(a,s),captureCompilerOutput:s=>ft(a,s),runCommand:(s,o)=>fo(s,o),execute:(s,o)=>ut(s,o),dispose(){r||(r=!0,Ei(a,e.onProgress))}}}return{createToolchain:_}}var hf=/\u001b\[[0-9;]*[A-Za-z]/g,ho=n=>String(n??"").replace(hf,""),bf=/^\s*>|^\s*done\.?\s*$/,pt=n=>ho(n).split(/\r?\n/).map(_=>_.replace(/\s+$/,"")).filter(_=>_&&!bf.test(_)),Ii=n=>ho(n),bo=n=>{if(n==null||n.length===0)return()=>null;let _=!1;return()=>_?null:(_=!0,n)};var Pe=Object.freeze(["-fgnuc-version=4.2.1"]);var{createToolchain:vo}=po({packaged:null});var vf=0;async function go(n,_,e,t,a=0,r=""){let s=[],o=Object.keys(_);if(!o.length||o.length>20||o.some(y=>!/^[A-Za-z_][A-Za-z0-9_-]{0,47}\.(cpp|hpp)$/.test(y)||typeof _[y]!="string"||_[y].length>32e3))throw Error("Use up to 20 .cpp and .hpp files with simple names, each under 32,001 characters.");let l=o.filter(y=>y.endsWith(".cpp"));if(!l.length)throw Error("Create a .cpp file with an int main() function.");let m=Object.values(_).some(y=>/#\s*include\s*[<"](thread|mutex)[>"]|\bstd::thread\b/.test(y));if(m&&!t)throw Error("Thread projects need the scheduler. Turn on Trace calls.");let d=m?ir(t.parser,_):null;function c(y){let S=_[y];if(!t)return S;try{if(d)return St(t.parser,S,t.token,a,d[y]);let h=yt(t.parser,S,t.token,s.length,y.endsWith(".hpp"));return s.push(...h.points.map(A=>({...A,file:y}))),h.code.replace('#line 1 "main.cpp"','#line 1 "'+y+'"')}catch(h){throw Error(y+" \xB7 "+h.message)}}let f=await vo({baseUrl:n}),{runtime:u}=f,w="lesson"+ ++vf+"/",p=[],b={},T="header";try{return await f.lock(async()=>{let y=await f.captureCompilerOutput(async()=>{for(let x of o.filter(I=>I.endsWith(".hpp")))f.addFile(w+x,c(x));for(let x of l){T=x,e("Compiling "+x+"\u2026");let I=x.slice(0,-4),R=w+I+".o",C=c(x);await u.compile({input:w+T,code:C,obj:R,language:"CPP",opt:"0",compileArgs:[...Pe,"-std=gnu++20","-I"+w]}),p.push(R),b[I+".o"]=u.memfs.getFileContents(R).length}T="link",e("Linking object files\u2026"),await u.link(p,w+"service.wasm")});if(y.error)throw Error(T+" \xB7 "+(pt(y.raw).join(`
`)||y.error.message).slice(0,1800));T="run",e("Executing service.wasm\u2026");let S=Uint8Array.from(u.memfs.getFileContents(w+"service.wasm"));b["service.wasm"]=S.length;let h="",A=x=>{h.length<(t?3e6:4096)&&(h+=x)},E=await f.execute({bytes:S,target:"wasm32-wasi",format:"wasi-core-wasm",fileName:"service.wasm"},{args:[],stdout:A,stderr:A,stdin:()=>{let x=r;return r=null,x||null}}),g=d?It(h,t.token,o):t?ie(h,t.token,s):{output:h};if(d)for(let x of g.events)x.functionName=d[x.file]?.functions.find(I=>I.first<=x.line&&x.line<=I.last)?.name;return{project:!0,sizes:b,...g,exit:E.exitCode}})}finally{f.dispose()}}var gf=`extern void __wasm_idle_objc_load(void) __asm__(".objcv2_load_function") __attribute__((weak));

__attribute__((constructor))
static void __wasm_idle_objc_ctor(void)
{
    if (__wasm_idle_objc_load) __wasm_idle_objc_load();
}
`,wf=/@\s*(?:interface|implementation|protocol)\b/;async function To(n,_){let{runtime:e}=n,{code:t,fileName:a,compileArgs:r,args:s,input:o,language:l}=_,m=performance.now(),d=await ft(n,()=>e.compileArtifact(t,{language:l.compilerLanguage,fileName:a,compileArgs:[...Pe,...r]})),c=Math.round(performance.now()-m);return d.error?Ao(d.raw,d.error,c):{...await yo(d.result,_),errors:[],compileMs:c}}async function xo(n,_){let{runtime:e}=n,{code:t,fileName:a,compileArgs:r,std:s,language:o}=_;await uo(n);let l=`objc_${++n.objectiveCRuntime.builds}`,m=`${l}/${a}`;Me(e,m,t);let d=[];if(wf.test(t)){let y=`${l}/objc_ctor.c`;Me(e,y,gf),d.push(`${l}/objc_ctor.o`)}let c=`${l}/main.o`,f=`${l}/main.wasm`,u=performance.now(),w=await ft(n,async()=>{d.length&&await wo(e,{language:"c",input:`${l}/objc_ctor.c`,objectPath:d[0],std:null,compileArgs:[]}),await wo(e,{language:o.compilerLanguage,input:m,objectPath:c,std:s,compileArgs:r}),await Tf(e,{objects:[...d,c],wasmPath:f})}),p=Math.round(performance.now()-u);if(w.error)return Ao(w.raw,w.error,p);let b=Uint8Array.from(e.memfs.getFileContents(f));return{...await yo({bytes:b,target:"wasm32-wasi",format:"wasi-core-wasm",fileName:f},_),errors:[],compileMs:p}}async function yo(n,{args:_,input:e}){let t=[],a=[],r=[],s=performance.now(),o=await ut(n,{args:_,stdin:bo(e),stdout:m=>{t.push(m),a.push(m)},stderr:m=>{t.push(m),r.push(m)}}),l=Math.round(performance.now()-s);return{stdout:Ii(a.join("")),stderr:Ii(r.join("")),output:Ii(t.join("")),exitCode:o.exitCode,runMs:l}}function Ao(n,_,e){let t=pt(n);return t.length||t.push(String(_?.message??_)),{stdout:"",stderr:"",output:"",errors:t,exitCode:null,compileMs:e,runMs:null}}async function wo(n,{language:_,input:e,objectPath:t,std:a,compileArgs:r}){let s=n.compilerConfig?.resourceDir||"/lib/clang/8.0.1",o=Kt(_==="objective-c++"?"OBJCXX":_==="c"?"C":"OBJC","",s),l=await n.getModule(n.assetUrls.clang);await n.run(l,!0,"clang","-cc1","-triple","wasm32-wasi","-emit-obj","-disable-free",...Pe,"-isysroot","/","-resource-dir",s,...o.flatMap(m=>["-internal-isystem",m]),"-I.","-ferror-limit","20","-O2","-o",t,...a?[`-std=${a}`]:[],"-x",_,..._==="c"?[]:Yt,e,...r)}async function Tf(n,{objects:_,wasmPath:e}){let t="lib/wasm32-wasi",a=n.compilerConfig?.compilerRuntimeLibDir||"lib/clang/8.0.1/lib/wasi",r=await n.getModule(n.assetUrls.lld);await n.run(r,n.log,"wasm-ld","--export-dynamic","--gc-sections","-z","stack-size=1048576",`-L${t}/noeh`,`-L${t}`,`${t}/crt1.o`,..._,"libobjc.a","-lwasi-emulated-mman","-lc","-lc++","-lc++abi","-lm",`-L${a}`,"-lclang_rt.builtins-wasm32","-o",e)}var Eo=Object.freeze(["gnu11","gnu17","gnu23"]),So=Object.freeze(["gnu++11","gnu++14","gnu++17","gnu++20","gnu++23"]),Io={c:{fileName:"main.c",compilerLanguage:"C",objectiveC:!1,standards:Eo,defaultStandard:"gnu23"},cpp:{fileName:"main.cpp",compilerLanguage:"CPP",objectiveC:!1,standards:So,defaultStandard:"gnu++23"},objc:{fileName:"main.m",compilerLanguage:"objective-c",objectiveC:!0,standards:Eo,defaultStandard:"gnu23"},objcpp:{fileName:"main.mm",compilerLanguage:"objective-c++",objectiveC:!0,standards:So,defaultStandard:"gnu++23"}},xf=new Map([["c","c"],["cpp","cpp"],["c++","cpp"],["cc","cpp"],["cxx","cpp"],["objc","objc"],["objective-c","objc"],["objectivec","objc"],["objcpp","objcpp"],["objc++","objcpp"],["objective-c++","objcpp"],["objectivec++","objcpp"]]),Fa=Object.freeze(Object.keys(Io));function Oa(n){let _=xf.get(String(n??"").trim().toLowerCase());if(!_)throw new Error(`Unknown language ${JSON.stringify(n)}. Expected one of: ${Fa.join(", ")}.`);return Object.freeze({id:_,...Io[_]})}var No=n=>[...Oa(n).standards];function Ua(n,_){if(_==null)return null;if(!n.standards.includes(_))throw new Error(`std must be null or one of ${n.standards.join(", ")} for ${n.id} (got ${JSON.stringify(_)}). Pass a different -std= through compileArgs if you need one.`);return _}function Ro({packaged:n}){async function _(e,t={}){let a=Oa(e),r=Ua(a,"std"in t?t.std:a.defaultStandard),s=xi(t,n),o=await Ai(s,t),l={compileArgs:t.compileArgs??[],args:t.args??[],fileName:t.fileName??a.fileName},m=!1;return{language:a.id,std:r,standards:[...a.standards],async run(d,c,f={}){if(m)throw new Error("This compiler has been disposed.");if(typeof d!="string")throw new Error("run() needs the program source as its first argument.");let u=Ua(a,"std"in f?f.std:r),w={code:d,input:c??"",language:a,fileName:f.fileName??l.fileName,args:f.args??l.args,std:u,compileArgs:[...u?[`-std=${u}`]:[],...l.compileArgs,...f.compileArgs??[]]};return Si(o,()=>a.objectiveC?xo(o,w):To(o,w))},dispose(){m||(m=!0,Ei(o,t.onProgress))}}}return{createCompiler:_,LANGUAGE_IDS:Fa,standardsFor:No}}var Lo=Ro({packaged:null}),Co=Lo.createCompiler,{LANGUAGE_IDS:Mh,standardsFor:Ph}=Lo;var yf=Object.defineProperty,N=(n,_)=>yf(n,"name",{value:_,configurable:!0}),Hh=class{static{N(this,"Edit")}startPosition;oldEndPosition;newEndPosition;startIndex;oldEndIndex;newEndIndex;constructor({startIndex:n,oldEndIndex:_,newEndIndex:e,startPosition:t,oldEndPosition:a,newEndPosition:r}){this.startIndex=n>>>0,this.oldEndIndex=_>>>0,this.newEndIndex=e>>>0,this.startPosition=t,this.oldEndPosition=a,this.newEndPosition=r}editPoint(n,_){let e=_,t={...n};if(_>=this.oldEndIndex){e=this.newEndIndex+(_-this.oldEndIndex);let a=n.row;t.row=this.newEndPosition.row+(n.row-this.oldEndPosition.row),t.column=a===this.oldEndPosition.row?this.newEndPosition.column+(n.column-this.oldEndPosition.column):n.column}else _>this.startIndex&&(e=this.newEndIndex,t.row=this.newEndPosition.row,t.column=this.newEndPosition.column);return{point:t,index:e}}editRange(n){let _={startIndex:n.startIndex,startPosition:{...n.startPosition},endIndex:n.endIndex,endPosition:{...n.endPosition}};return n.endIndex>=this.oldEndIndex?n.endIndex!==Number.MAX_SAFE_INTEGER&&(_.endIndex=this.newEndIndex+(n.endIndex-this.oldEndIndex),_.endPosition={row:this.newEndPosition.row+(n.endPosition.row-this.oldEndPosition.row),column:n.endPosition.row===this.oldEndPosition.row?this.newEndPosition.column+(n.endPosition.column-this.oldEndPosition.column):n.endPosition.column},_.endIndex<this.newEndIndex&&(_.endIndex=Number.MAX_SAFE_INTEGER,_.endPosition={row:Number.MAX_SAFE_INTEGER,column:Number.MAX_SAFE_INTEGER})):n.endIndex>this.startIndex&&(_.endIndex=this.startIndex,_.endPosition={...this.startPosition}),n.startIndex>=this.oldEndIndex?(_.startIndex=this.newEndIndex+(n.startIndex-this.oldEndIndex),_.startPosition={row:this.newEndPosition.row+(n.startPosition.row-this.oldEndPosition.row),column:n.startPosition.row===this.oldEndPosition.row?this.newEndPosition.column+(n.startPosition.column-this.oldEndPosition.column):n.startPosition.column},_.startIndex<this.newEndIndex&&(_.startIndex=Number.MAX_SAFE_INTEGER,_.startPosition={row:Number.MAX_SAFE_INTEGER,column:Number.MAX_SAFE_INTEGER})):n.startIndex>this.startIndex&&(_.startIndex=this.startIndex,_.startPosition={...this.startPosition}),_}},Do=2,G=4,ka=4*G,j_=5*G,gn=2*G,vt=2*G+2*gn,X_={row:0,column:0},Un=Symbol("INTERNAL");function De(n){if(n!==Un)throw new Error("Illegal constructor")}N(De,"assertInternal");function bt(n){return!!n&&typeof n.row=="number"&&typeof n.column=="number"}N(bt,"isPoint");function Bo(n){v=n}N(Bo,"setModule");var v;function Fe(n){try{return new FinalizationRegistry(n)}catch(_){console.error("Unsupported FinalizationRegistry:",_);return}}N(Fe,"newFinalizer");var Fo=Fe(n=>{v._ts_lookahead_iterator_delete(n)}),Af=class{static{N(this,"LookaheadIterator")}0=0;language;positioned=!1;constructor(n,_,e){De(n),this[0]=_,this.language=e,Fo?.register(this,_,this)}get currentTypeId(){return this.positioned?v._ts_lookahead_iterator_current_symbol(this[0]):null}get currentType(){let n=this.currentTypeId;return n===null?null:this.language.types[n]??v.UTF8ToString(v._ts_language_symbol_name(this.language[0],n))}delete(){Fo?.unregister(this),v._ts_lookahead_iterator_delete(this[0]),this[0]=0}reset(n,_){return v._ts_lookahead_iterator_reset(this[0],n[0],_)?(this.language=n,this.positioned=!1,!0):!1}resetState(n){return v._ts_lookahead_iterator_reset_state(this[0],n)?(this.positioned=!1,!0):!1}[Symbol.iterator](){return{next:N(()=>{this.positioned=!!v._ts_lookahead_iterator_next(this[0]);let n=this.currentType;return n===null?{done:!0,value:""}:{done:!1,value:n}},"next")}}};function Va(n,_,e,t){let a=e-_,r=n.textCallback(_,t);if(r){for(_+=r.length;_<e;){let s=n.textCallback(_,t);if(s&&s.length>0)_+=s.length,r+=s;else break}_>e&&(r=r.slice(0,a))}return r??""}N(Va,"getText");var Oo=Fe(n=>{v._ts_tree_delete(n)}),Ef=class Ba{static{N(this,"Tree")}0=0;textCallback;language;constructor(_,e,t,a){De(_),this[0]=e,this.language=t,this.textCallback=a,Oo?.register(this,e,this)}copy(){let _=v._ts_tree_copy(this[0]);return new Ba(Un,_,this.language,this.textCallback)}delete(){Oo?.unregister(this),v._ts_tree_delete(this[0]),this[0]=0}get rootNode(){return v._ts_tree_root_node_wasm(this[0]),p_(this)}rootNodeWithOffset(_,e){let t=k+j_;return v.setValue(t,_,"i32"),rn(t+G,e),v._ts_tree_root_node_with_offset_wasm(this[0]),p_(this)}edit(_){Vo(_),v._ts_tree_edit_wasm(this[0])}walk(){return this.rootNode.walk()}getChangedRanges(_){if(!(_ instanceof Ba))throw new TypeError("Argument must be a Tree");v._ts_tree_get_changed_ranges_wasm(this[0],_[0]);let e=v.getValue(k,"i32"),t=v.getValue(k+G,"i32"),a=new Array(e);if(e>0){let r=t;for(let s=0;s<e;s++)a[s]=Ri(r),r+=vt;v._free(t)}return a}getIncludedRanges(){v._ts_tree_included_ranges_wasm(this[0]);let _=v.getValue(k,"i32"),e=v.getValue(k+G,"i32"),t=new Array(_);if(_>0){let a=e;for(let r=0;r<_;r++)t[r]=Ri(a),a+=vt;v._free(e)}return t}},Uo=Fe(n=>{l_({handles:n}),v._ts_tree_cursor_delete_wasm(0)}),Sf=class Wo{static{N(this,"TreeCursor")}handles=[0,0,0,0];tree;constructor(_,e){De(_),this.tree=e,an(this),Uo?.register(this,this.handles,this)}copy(){return l_(this),v._ts_tree_cursor_copy_wasm(this.tree[0]),new Wo(Un,this.tree)}delete(){Uo?.unregister(this),l_(this),v._ts_tree_cursor_delete_wasm(this.tree[0]),this.handles.fill(0)}get currentNode(){return l_(this),v._ts_tree_cursor_current_node_wasm(this.tree[0]),p_(this.tree)}get currentFieldId(){return l_(this),v._ts_tree_cursor_current_field_id_wasm(this.tree[0])}get currentFieldName(){return this.tree.language.fields[this.currentFieldId]}get currentDepth(){return l_(this),v._ts_tree_cursor_current_depth_wasm(this.tree[0])}get currentDescendantIndex(){return l_(this),v._ts_tree_cursor_current_descendant_index_wasm(this.tree[0])}get nodeType(){return this.tree.language.types[this.nodeTypeId]||"ERROR"}get nodeTypeId(){return l_(this),v._ts_tree_cursor_current_node_type_id_wasm(this.tree[0])}get nodeStateId(){return l_(this),v._ts_tree_cursor_current_node_state_id_wasm(this.tree[0])}get nodeId(){return l_(this),v._ts_tree_cursor_current_node_id_wasm(this.tree[0])}get nodeIsNamed(){return l_(this),v._ts_tree_cursor_current_node_is_named_wasm(this.tree[0])===1}get nodeIsMissing(){return l_(this),v._ts_tree_cursor_current_node_is_missing_wasm(this.tree[0])===1}get nodeText(){l_(this);let _=v._ts_tree_cursor_start_index_wasm(this.tree[0]),e=v._ts_tree_cursor_end_index_wasm(this.tree[0]);v._ts_tree_cursor_start_position_wasm(this.tree[0]);let t=_e(k);return Va(this.tree,_,e,t)}get startPosition(){return l_(this),v._ts_tree_cursor_start_position_wasm(this.tree[0]),_e(k)}get endPosition(){return l_(this),v._ts_tree_cursor_end_position_wasm(this.tree[0]),_e(k)}get startIndex(){return l_(this),v._ts_tree_cursor_start_index_wasm(this.tree[0])}get endIndex(){return l_(this),v._ts_tree_cursor_end_index_wasm(this.tree[0])}gotoFirstChild(){l_(this);let _=v._ts_tree_cursor_goto_first_child_wasm(this.tree[0]);return an(this),_===1}gotoLastChild(){l_(this);let _=v._ts_tree_cursor_goto_last_child_wasm(this.tree[0]);return an(this),_===1}gotoParent(){l_(this);let _=v._ts_tree_cursor_goto_parent_wasm(this.tree[0]);return an(this),_===1}gotoNextSibling(){l_(this);let _=v._ts_tree_cursor_goto_next_sibling_wasm(this.tree[0]);return an(this),_===1}gotoPreviousSibling(){l_(this);let _=v._ts_tree_cursor_goto_previous_sibling_wasm(this.tree[0]);return an(this),_===1}gotoDescendant(_){l_(this),v._ts_tree_cursor_goto_descendant_wasm(this.tree[0],_),an(this)}gotoFirstChildForIndex(_){l_(this),v.setValue(k+ka,_,"i32");let e=v._ts_tree_cursor_goto_first_child_for_index_wasm(this.tree[0]);return an(this),e===1}gotoFirstChildForPosition(_){l_(this),rn(k+ka,_);let e=v._ts_tree_cursor_goto_first_child_for_position_wasm(this.tree[0]);return an(this),e===1}reset(_){q(_),l_(this,k+j_),v._ts_tree_cursor_reset_wasm(_.tree[0]),an(this),this.tree=_.tree}resetTo(_){l_(this,k),l_(_,k+ka),v._ts_tree_cursor_reset_to_wasm(this.tree[0],_.tree[0]),an(this),this.tree=_.tree}},If=class{static{N(this,"Node")}0=0;_children;_namedChildren;constructor(n,{id:_,tree:e,startIndex:t,startPosition:a,other:r}){De(n),this[0]=r,this.id=_,this.tree=e,this.startIndex=t,this.startPosition=a}id;startIndex;startPosition;tree;get typeId(){return q(this),v._ts_node_symbol_wasm(this.tree[0])}get grammarId(){return q(this),v._ts_node_grammar_symbol_wasm(this.tree[0])}get type(){return this.tree.language.types[this.typeId]||"ERROR"}get grammarType(){return this.tree.language.types[this.grammarId]||"ERROR"}get isNamed(){return q(this),v._ts_node_is_named_wasm(this.tree[0])===1}get isExtra(){return q(this),v._ts_node_is_extra_wasm(this.tree[0])===1}get isError(){return q(this),v._ts_node_is_error_wasm(this.tree[0])===1}get isMissing(){return q(this),v._ts_node_is_missing_wasm(this.tree[0])===1}get hasChanges(){return q(this),v._ts_node_has_changes_wasm(this.tree[0])===1}get hasError(){return q(this),v._ts_node_has_error_wasm(this.tree[0])===1}get endIndex(){return q(this),v._ts_node_end_index_wasm(this.tree[0])}get endPosition(){return q(this),v._ts_node_end_point_wasm(this.tree[0]),_e(k)}get text(){return Va(this.tree,this.startIndex,this.endIndex,this.startPosition)}get parseState(){return q(this),v._ts_node_parse_state_wasm(this.tree[0])}get nextParseState(){return q(this),v._ts_node_next_parse_state_wasm(this.tree[0])}equals(n){return this.tree===n.tree&&this.id===n.id}child(n){return q(this),v._ts_node_child_wasm(this.tree[0],n),p_(this.tree)}namedChild(n){return q(this),v._ts_node_named_child_wasm(this.tree[0],n),p_(this.tree)}childForFieldId(n){return q(this),v._ts_node_child_by_field_id_wasm(this.tree[0],n),p_(this.tree)}childForFieldName(n){let _=this.tree.language.fields.indexOf(n);return _!==-1?this.childForFieldId(_):null}fieldNameForChild(n){q(this);let _=v._ts_node_field_name_for_child_wasm(this.tree[0],n);return _?v.AsciiToString(_):null}fieldNameForNamedChild(n){q(this);let _=v._ts_node_field_name_for_named_child_wasm(this.tree[0],n);return _?v.AsciiToString(_):null}childrenForFieldName(n){let _=this.tree.language.fields.indexOf(n);return _!==-1&&_!==0?this.childrenForFieldId(_):[]}childrenForFieldId(n){q(this),v._ts_node_children_by_field_id_wasm(this.tree[0],n);let _=v.getValue(k,"i32"),e=v.getValue(k+G,"i32"),t=new Array(_);if(_>0){let a=e;for(let r=0;r<_;r++)t[r]=p_(this.tree,a),a+=j_;v._free(e)}return t}firstChildForIndex(n){q(this);let _=k+j_;return v.setValue(_,n,"i32"),v._ts_node_first_child_for_byte_wasm(this.tree[0]),p_(this.tree)}firstNamedChildForIndex(n){q(this);let _=k+j_;return v.setValue(_,n,"i32"),v._ts_node_first_named_child_for_byte_wasm(this.tree[0]),p_(this.tree)}get childCount(){return q(this),v._ts_node_child_count_wasm(this.tree[0])}get namedChildCount(){return q(this),v._ts_node_named_child_count_wasm(this.tree[0])}get firstChild(){return this.child(0)}get firstNamedChild(){return this.namedChild(0)}get lastChild(){return this.child(this.childCount-1)}get lastNamedChild(){return this.namedChild(this.namedChildCount-1)}get children(){if(!this._children){q(this),v._ts_node_children_wasm(this.tree[0]);let n=v.getValue(k,"i32"),_=v.getValue(k+G,"i32");if(this._children=new Array(n),n>0){let e=_;for(let t=0;t<n;t++)this._children[t]=p_(this.tree,e),e+=j_;v._free(_)}}return this._children}get namedChildren(){if(!this._namedChildren){q(this),v._ts_node_named_children_wasm(this.tree[0]);let n=v.getValue(k,"i32"),_=v.getValue(k+G,"i32");if(this._namedChildren=new Array(n),n>0){let e=_;for(let t=0;t<n;t++)this._namedChildren[t]=p_(this.tree,e),e+=j_;v._free(_)}}return this._namedChildren}descendantsOfType(n,_=X_,e=X_){Array.isArray(n)||(n=[n]);let t=[],a=this.tree.language.types;for(let m=0,d=a.length;m<d;m++)n.includes(a[m])&&t.push(m);n.includes("ERROR")&&t.push(65535);let r=v._malloc(G*t.length);for(let m=0,d=t.length;m<d;m++)v.setValue(r+m*G,t[m],"i32");q(this),v._ts_node_descendants_of_type_wasm(this.tree[0],r,t.length,_.row,_.column,e.row,e.column);let s=v.getValue(k,"i32"),o=v.getValue(k+G,"i32"),l=new Array(s);if(s>0){let m=o;for(let d=0;d<s;d++)l[d]=p_(this.tree,m),m+=j_}return v._free(o),v._free(r),l}get nextSibling(){return q(this),v._ts_node_next_sibling_wasm(this.tree[0]),p_(this.tree)}get previousSibling(){return q(this),v._ts_node_prev_sibling_wasm(this.tree[0]),p_(this.tree)}get nextNamedSibling(){return q(this),v._ts_node_next_named_sibling_wasm(this.tree[0]),p_(this.tree)}get previousNamedSibling(){return q(this),v._ts_node_prev_named_sibling_wasm(this.tree[0]),p_(this.tree)}get descendantCount(){return q(this),v._ts_node_descendant_count_wasm(this.tree[0])}get parent(){return q(this),v._ts_node_parent_wasm(this.tree[0]),p_(this.tree)}childWithDescendant(n){return q(this),q(n,1),v._ts_node_child_with_descendant_wasm(this.tree[0]),p_(this.tree)}descendantForIndex(n,_=n){if(typeof n!="number"||typeof _!="number")throw new Error("Arguments must be numbers");q(this);let e=k+j_;return v.setValue(e,n,"i32"),v.setValue(e+G,_,"i32"),v._ts_node_descendant_for_index_wasm(this.tree[0]),p_(this.tree)}namedDescendantForIndex(n,_=n){if(typeof n!="number"||typeof _!="number")throw new Error("Arguments must be numbers");q(this);let e=k+j_;return v.setValue(e,n,"i32"),v.setValue(e+G,_,"i32"),v._ts_node_named_descendant_for_index_wasm(this.tree[0]),p_(this.tree)}descendantForPosition(n,_=n){if(!bt(n)||!bt(_))throw new Error("Arguments must be {row, column} objects");q(this);let e=k+j_;return rn(e,n),rn(e+gn,_),v._ts_node_descendant_for_position_wasm(this.tree[0]),p_(this.tree)}namedDescendantForPosition(n,_=n){if(!bt(n)||!bt(_))throw new Error("Arguments must be {row, column} objects");q(this);let e=k+j_;return rn(e,n),rn(e+gn,_),v._ts_node_named_descendant_for_position_wasm(this.tree[0]),p_(this.tree)}walk(){return q(this),v._ts_tree_cursor_new_wasm(this.tree[0]),new Sf(Un,this.tree)}edit(n){let{point:_,index:e}=n.editPoint(this.startPosition,this.startIndex);this.startPosition=_,this.startIndex=e}toString(){q(this);let n=v._ts_node_to_string_wasm(this.tree[0]),_=v.AsciiToString(n);return v._free(n),_}};function Wa(n,_,e,t,a){for(let r=0,s=a.length;r<s;r++){let o=v.getValue(e,"i32");e+=G;let l=p_(_,e);e+=j_,a[r]={patternIndex:t,name:n.captureNames[o],node:l}}return e}N(Wa,"unmarshalCaptures");function q(n,_=0){let e=k+_*j_;v.setValue(e,n.id,"i32"),e+=G,v.setValue(e,n.startIndex,"i32"),e+=G,v.setValue(e,n.startPosition.row,"i32"),e+=G,v.setValue(e,n.startPosition.column,"i32"),e+=G,v.setValue(e,n[0],"i32")}N(q,"marshalNode");function p_(n,_=k){let e=v.getValue(_,"i32");if(_+=G,e===0)return null;let t=v.getValue(_,"i32");_+=G;let a=v.getValue(_,"i32");_+=G;let r=v.getValue(_,"i32");_+=G;let s=v.getValue(_,"i32");return new If(Un,{id:e,tree:n,startIndex:t,startPosition:{row:a,column:r},other:s})}N(p_,"unmarshalNode");function l_({handles:n},_=k){v.setValue(_+0*G,n[0],"i32"),v.setValue(_+1*G,n[1],"i32"),v.setValue(_+2*G,n[2],"i32"),v.setValue(_+3*G,n[3],"i32")}N(l_,"marshalTreeCursor");function an({handles:n}){n[0]=v.getValue(k+0*G,"i32"),n[1]=v.getValue(k+1*G,"i32"),n[2]=v.getValue(k+2*G,"i32"),n[3]=v.getValue(k+3*G,"i32")}N(an,"unmarshalTreeCursor");function rn(n,_){v.setValue(n,_.row,"i32"),v.setValue(n+G,_.column,"i32")}N(rn,"marshalPoint");function _e(n){return{row:v.getValue(n,"i32")>>>0,column:v.getValue(n+G,"i32")>>>0}}N(_e,"unmarshalPoint");function zo(n,_){rn(n,_.startPosition),n+=gn,rn(n,_.endPosition),n+=gn,v.setValue(n,_.startIndex,"i32"),n+=G,v.setValue(n,_.endIndex,"i32"),n+=G}N(zo,"marshalRange");function Ri(n){let _={};return _.startPosition=_e(n),n+=gn,_.endPosition=_e(n),n+=gn,_.startIndex=v.getValue(n,"i32")>>>0,n+=G,_.endIndex=v.getValue(n,"i32")>>>0,_}N(Ri,"unmarshalRange");function Vo(n,_=k){rn(_,n.startPosition),_+=gn,rn(_,n.oldEndPosition),_+=gn,rn(_,n.newEndPosition),_+=gn,v.setValue(_,n.startIndex,"i32"),_+=G,v.setValue(_,n.oldEndIndex,"i32"),_+=G,v.setValue(_,n.newEndIndex,"i32"),_+=G}N(Vo,"marshalEdit");function $o(n){let _=v.getValue(n,"i32"),e=v.getValue(n+=G,"i32"),t=v.getValue(n+=G,"i32");return{major_version:_,minor_version:e,patch_version:t}}N($o,"unmarshalLanguageMetadata");var Nf=/^tree_sitter_\w+$/,$a=class Ni{static{N(this,"Language")}0=0;types;fields;constructor(_,e){De(_),this[0]=e,this.types=new Array(v._ts_language_symbol_count(this[0]));for(let t=0,a=this.types.length;t<a;t++)v._ts_language_symbol_type(this[0],t)<2&&(this.types[t]=v.UTF8ToString(v._ts_language_symbol_name(this[0],t)));this.fields=new Array(v._ts_language_field_count(this[0])+1);for(let t=0,a=this.fields.length;t<a;t++){let r=v._ts_language_field_name_for_id(this[0],t);r!==0?this.fields[t]=v.UTF8ToString(r):this.fields[t]=null}}get name(){let _=v._ts_language_name(this[0]);return _===0?null:v.UTF8ToString(_)}get abiVersion(){return v._ts_language_abi_version(this[0])}get metadata(){return v._ts_language_metadata_wasm(this[0]),v.getValue(k,"i32")===0?null:$o(k+G)}get fieldCount(){return this.fields.length-1}get stateCount(){return v._ts_language_state_count(this[0])}fieldIdForName(_){let e=this.fields.indexOf(_);return e!==-1?e:null}fieldNameForId(_){return this.fields[_]??null}idForNodeType(_,e){let t=v.lengthBytesUTF8(_),a=v._malloc(t+1);v.stringToUTF8(_,a,t+1);let r=v._ts_language_symbol_for_name(this[0],a,t,e?1:0);return v._free(a),r||null}get nodeTypeCount(){return v._ts_language_symbol_count(this[0])}nodeTypeForId(_){let e=v._ts_language_symbol_name(this[0],_);return e?v.UTF8ToString(e):null}nodeTypeIsNamed(_){return!!v._ts_language_type_is_named_wasm(this[0],_)}nodeTypeIsVisible(_){return!!v._ts_language_type_is_visible_wasm(this[0],_)}get supertypes(){v._ts_language_supertypes_wasm(this[0]);let _=v.getValue(k,"i32"),e=v.getValue(k+G,"i32"),t=new Array(_);if(_>0){let a=e;for(let r=0;r<_;r++)t[r]=v.getValue(a,"i16"),a+=Do}return t}subtypes(_){v._ts_language_subtypes_wasm(this[0],_);let e=v.getValue(k,"i32"),t=v.getValue(k+G,"i32"),a=new Array(e);if(e>0){let r=t;for(let s=0;s<e;s++)a[s]=v.getValue(r,"i16"),r+=Do}return a}nextState(_,e){return v._ts_language_next_state(this[0],_,e)}lookaheadIterator(_){let e=v._ts_lookahead_iterator_new(this[0],_);return e?new Af(Un,e,this):null}static async load(_){let e;if(_ instanceof Uint8Array)e=_;else if(globalThis.process?.versions.node)e=await(await Promise.resolve().then(()=>Za(Mo(),1))).readFile(_);else{let a=await fetch(_);if(!a.ok){let s=await a.text();throw new Error(`Language.load failed with status ${a.status}.

${s}`)}let r=a.clone();try{e=await WebAssembly.compileStreaming(a)}catch(s){console.error("wasm streaming compile failed:",s),console.error("falling back to ArrayBuffer instantiation"),e=new Uint8Array(await r.arrayBuffer())}}let t=await v.loadWebAssemblyModule(e,{loadAsync:!0});return Ni.loadFromWasmExports(t,{sync:!1})}static loadFromWasmExports(_,{sync:e}){let t=Object.keys(_),a=t.find(s=>Nf.test(s)&&!s.includes("external_scanner_"));if(!a)throw console.log(`Couldn't find language function in Wasm file. Symbols:
${JSON.stringify(t,null,2)}`),new Error(`Language.${e?"loadSync":"load"} failed: no language function found in Wasm file`);let r=_[a]();return new Ni(Un,r)}static loadSync(_){let e=v.loadWebAssemblyModule(_,{loadAsync:!1});return Ni.loadFromWasmExports(e,{sync:!0})}};async function Xo(moduleArg={}){var moduleRtn,Module=moduleArg,ENVIRONMENT_IS_WEB=typeof window=="object",ENVIRONMENT_IS_WORKER=typeof WorkerGlobalScope<"u",ENVIRONMENT_IS_NODE=typeof process=="object"&&process.versions?.node&&process.type!="renderer";if(ENVIRONMENT_IS_NODE){let{createRequire:n}=await Promise.resolve().then(()=>Za(Po(),1));var require=n(import.meta.url)}Module.currentQueryProgressCallback=null,Module.currentProgressCallback=null,Module.currentLogCallback=null,Module.currentParseCallback=null;var arguments_=[],thisProgram="./this.program",quit_=N((n,_)=>{throw _},"quit_"),_scriptName=import.meta.url,scriptDirectory="";function locateFile(n){return Module.locateFile?Module.locateFile(n,scriptDirectory):scriptDirectory+n}N(locateFile,"locateFile");var readAsync,readBinary;if(ENVIRONMENT_IS_NODE){var fs=require("fs");_scriptName.startsWith("file:")&&(scriptDirectory=require("path").dirname(require("url").fileURLToPath(_scriptName))+"/"),readBinary=N(n=>{n=isFileURI(n)?new URL(n):n;var _=fs.readFileSync(n);return _},"readBinary"),readAsync=N(async(n,_=!0)=>{n=isFileURI(n)?new URL(n):n;var e=fs.readFileSync(n,_?void 0:"utf8");return e},"readAsync"),process.argv.length>1&&(thisProgram=process.argv[1].replace(/\\/g,"/")),arguments_=process.argv.slice(2),quit_=N((n,_)=>{throw process.exitCode=n,_},"quit_")}else if(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER){try{scriptDirectory=new URL(".",_scriptName).href}catch{}ENVIRONMENT_IS_WORKER&&(readBinary=N(n=>{var _=new XMLHttpRequest;return _.open("GET",n,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)},"readBinary")),readAsync=N(async n=>{if(isFileURI(n))return new Promise((e,t)=>{var a=new XMLHttpRequest;a.open("GET",n,!0),a.responseType="arraybuffer",a.onload=()=>{if(a.status==200||a.status==0&&a.response){e(a.response);return}t(a.status)},a.onerror=t,a.send(null)});var _=await fetch(n,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)},"readAsync")}var out=console.log.bind(console),err=console.error.bind(console),dynamicLibraries=[],wasmBinary,ABORT=!1,EXITSTATUS,isFileURI=N(n=>n.startsWith("file://"),"isFileURI"),readyPromiseResolve,readyPromiseReject,wasmMemory,HEAP8,HEAPU8,HEAP16,HEAPU16,HEAP32,HEAPU32,HEAPF32,HEAPF64,HEAP64,HEAPU64,HEAP_DATA_VIEW,runtimeInitialized=!1;function updateMemoryViews(){var n=wasmMemory.buffer;Module.HEAP8=HEAP8=new Int8Array(n),Module.HEAP16=HEAP16=new Int16Array(n),Module.HEAPU8=HEAPU8=new Uint8Array(n),Module.HEAPU16=HEAPU16=new Uint16Array(n),Module.HEAP32=HEAP32=new Int32Array(n),Module.HEAPU32=HEAPU32=new Uint32Array(n),Module.HEAPF32=HEAPF32=new Float32Array(n),Module.HEAPF64=HEAPF64=new Float64Array(n),Module.HEAP64=HEAP64=new BigInt64Array(n),Module.HEAPU64=HEAPU64=new BigUint64Array(n),Module.HEAP_DATA_VIEW=HEAP_DATA_VIEW=new DataView(n),LE_HEAP_UPDATE()}N(updateMemoryViews,"updateMemoryViews");function initMemory(){if(Module.wasmMemory)wasmMemory=Module.wasmMemory;else{var n=Module.INITIAL_MEMORY||33554432;wasmMemory=new WebAssembly.Memory({initial:n/65536,maximum:32768})}updateMemoryViews()}N(initMemory,"initMemory");var __RELOC_FUNCS__=[];function preRun(){if(Module.preRun)for(typeof Module.preRun=="function"&&(Module.preRun=[Module.preRun]);Module.preRun.length;)addOnPreRun(Module.preRun.shift());callRuntimeCallbacks(onPreRuns)}N(preRun,"preRun");function initRuntime(){runtimeInitialized=!0,callRuntimeCallbacks(__RELOC_FUNCS__),wasmExports.__wasm_call_ctors(),callRuntimeCallbacks(onPostCtors)}N(initRuntime,"initRuntime");function preMain(){}N(preMain,"preMain");function postRun(){if(Module.postRun)for(typeof Module.postRun=="function"&&(Module.postRun=[Module.postRun]);Module.postRun.length;)addOnPostRun(Module.postRun.shift());callRuntimeCallbacks(onPostRuns)}N(postRun,"postRun");function abort(n){Module.onAbort?.(n),n="Aborted("+n+")",err(n),ABORT=!0,n+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(n);throw readyPromiseReject?.(_),_}N(abort,"abort");var wasmBinaryFile;function findWasmBinary(){return Module.locateFile?locateFile("web-tree-sitter.wasm"):new URL("web-tree-sitter.wasm",import.meta.url).href}N(findWasmBinary,"findWasmBinary");function getBinarySync(n){if(n==wasmBinaryFile&&wasmBinary)return new Uint8Array(wasmBinary);if(readBinary)return readBinary(n);throw"both async and sync fetching of the wasm failed"}N(getBinarySync,"getBinarySync");async function getWasmBinary(n){if(!wasmBinary)try{var _=await readAsync(n);return new Uint8Array(_)}catch{}return getBinarySync(n)}N(getWasmBinary,"getWasmBinary");async function instantiateArrayBuffer(n,_){try{var e=await getWasmBinary(n),t=await WebAssembly.instantiate(e,_);return t}catch(a){err(`failed to asynchronously prepare wasm: ${a}`),abort(a)}}N(instantiateArrayBuffer,"instantiateArrayBuffer");async function instantiateAsync(n,_,e){if(!n&&!isFileURI(_)&&!ENVIRONMENT_IS_NODE)try{var t=fetch(_,{credentials:"same-origin"}),a=await WebAssembly.instantiateStreaming(t,e);return a}catch(r){err(`wasm streaming compile failed: ${r}`),err("falling back to ArrayBuffer instantiation")}return instantiateArrayBuffer(_,e)}N(instantiateAsync,"instantiateAsync");function getWasmImports(){return{env:wasmImports,wasi_snapshot_preview1:wasmImports,"GOT.mem":new Proxy(wasmImports,GOTHandler),"GOT.func":new Proxy(wasmImports,GOTHandler)}}N(getWasmImports,"getWasmImports");async function createWasm(){function n(r,s){wasmExports=r.exports,wasmExports=relocateExports(wasmExports,1024);var o=getDylinkMetadata(s);return o.neededDynlibs&&(dynamicLibraries=o.neededDynlibs.concat(dynamicLibraries)),mergeLibSymbols(wasmExports,"main"),LDSO.init(),loadDylibs(),__RELOC_FUNCS__.push(wasmExports.__wasm_apply_data_relocs),assignWasmExports(wasmExports),wasmExports}N(n,"receiveInstance");function _(r){return n(r.instance,r.module)}N(_,"receiveInstantiationResult");var e=getWasmImports();if(Module.instantiateWasm)return new Promise((r,s)=>{Module.instantiateWasm(e,(o,l)=>{r(n(o,l))})});wasmBinaryFile??=findWasmBinary();var t=await instantiateAsync(wasmBinary,wasmBinaryFile,e),a=_(t);return a}N(createWasm,"createWasm");class ExitStatus{static{N(this,"ExitStatus")}name="ExitStatus";constructor(_){this.message=`Program terminated with exit(${_})`,this.status=_}}var GOT={},currentModuleWeakSymbols=new Set([]),GOTHandler={get(n,_){var e=GOT[_];return e||(e=GOT[_]=new WebAssembly.Global({value:"i32",mutable:!0})),currentModuleWeakSymbols.has(_)||(e.required=!0),e}},LE_ATOMICS_NATIVE_BYTE_ORDER=[],LE_HEAP_LOAD_F32=N(n=>HEAP_DATA_VIEW.getFloat32(n,!0),"LE_HEAP_LOAD_F32"),LE_HEAP_LOAD_F64=N(n=>HEAP_DATA_VIEW.getFloat64(n,!0),"LE_HEAP_LOAD_F64"),LE_HEAP_LOAD_I16=N(n=>HEAP_DATA_VIEW.getInt16(n,!0),"LE_HEAP_LOAD_I16"),LE_HEAP_LOAD_I32=N(n=>HEAP_DATA_VIEW.getInt32(n,!0),"LE_HEAP_LOAD_I32"),LE_HEAP_LOAD_I64=N(n=>HEAP_DATA_VIEW.getBigInt64(n,!0),"LE_HEAP_LOAD_I64"),LE_HEAP_LOAD_U32=N(n=>HEAP_DATA_VIEW.getUint32(n,!0),"LE_HEAP_LOAD_U32"),LE_HEAP_STORE_F32=N((n,_)=>HEAP_DATA_VIEW.setFloat32(n,_,!0),"LE_HEAP_STORE_F32"),LE_HEAP_STORE_F64=N((n,_)=>HEAP_DATA_VIEW.setFloat64(n,_,!0),"LE_HEAP_STORE_F64"),LE_HEAP_STORE_I16=N((n,_)=>HEAP_DATA_VIEW.setInt16(n,_,!0),"LE_HEAP_STORE_I16"),LE_HEAP_STORE_I32=N((n,_)=>HEAP_DATA_VIEW.setInt32(n,_,!0),"LE_HEAP_STORE_I32"),LE_HEAP_STORE_I64=N((n,_)=>HEAP_DATA_VIEW.setBigInt64(n,_,!0),"LE_HEAP_STORE_I64"),LE_HEAP_STORE_U32=N((n,_)=>HEAP_DATA_VIEW.setUint32(n,_,!0),"LE_HEAP_STORE_U32"),callRuntimeCallbacks=N(n=>{for(;n.length>0;)n.shift()(Module)},"callRuntimeCallbacks"),onPostRuns=[],addOnPostRun=N(n=>onPostRuns.push(n),"addOnPostRun"),onPreRuns=[],addOnPreRun=N(n=>onPreRuns.push(n),"addOnPreRun"),UTF8Decoder=typeof TextDecoder<"u"?new TextDecoder:void 0,findStringEnd=N((n,_,e,t)=>{var a=_+e;if(t)return a;for(;n[_]&&!(_>=a);)++_;return _},"findStringEnd"),UTF8ArrayToString=N((n,_=0,e,t)=>{var a=findStringEnd(n,_,e,t);if(a-_>16&&n.buffer&&UTF8Decoder)return UTF8Decoder.decode(n.subarray(_,a));for(var r="";_<a;){var s=n[_++];if(!(s&128)){r+=String.fromCharCode(s);continue}var o=n[_++]&63;if((s&224)==192){r+=String.fromCharCode((s&31)<<6|o);continue}var l=n[_++]&63;if((s&240)==224?s=(s&15)<<12|o<<6|l:s=(s&7)<<18|o<<12|l<<6|n[_++]&63,s<65536)r+=String.fromCharCode(s);else{var m=s-65536;r+=String.fromCharCode(55296|m>>10,56320|m&1023)}}return r},"UTF8ArrayToString"),getDylinkMetadata=N(n=>{var _=0,e=0;function t(){return n[_++]}N(t,"getU8");function a(){for(var F=0,O=1;;){var M=n[_++];if(F+=(M&127)*O,O*=128,!(M&128))break}return F}N(a,"getLEB");function r(){var F=a();return _+=F,UTF8ArrayToString(n,_-F,F)}N(r,"getString");function s(){for(var F=a(),O=[];F--;)O.push(r());return O}N(s,"getStringList");function o(F,O){if(F)throw new Error(O)}if(N(o,"failIf"),n instanceof WebAssembly.Module){var l=WebAssembly.Module.customSections(n,"dylink.0");o(l.length===0,"need dylink section"),n=new Uint8Array(l[0]),e=n.length}else{var m=new Uint32Array(new Uint8Array(n.subarray(0,24)).buffer),d=m[0]==1836278016||m[0]==6386541;o(!d,"need to see wasm magic number"),o(n[8]!==0,"need the dylink section to be first"),_=9;var c=a();e=_+c;var f=r();o(f!=="dylink.0")}for(var u={neededDynlibs:[],tlsExports:new Set,weakImports:new Set,runtimePaths:[]},w=1,p=2,b=3,T=4,y=5,S=256,h=3,A=1;_<e;){var E=t(),g=a();if(E===w)u.memorySize=a(),u.memoryAlign=a(),u.tableSize=a(),u.tableAlign=a();else if(E===p)u.neededDynlibs=s();else if(E===b)for(var x=a();x--;){var I=r(),R=a();R&S&&u.tlsExports.add(I)}else if(E===T)for(var x=a();x--;){var C=r(),I=r(),R=a();(R&h)==A&&u.weakImports.add(I)}else E===y?u.runtimePaths=s():_+=g}return u},"getDylinkMetadata");function getValue(n,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return HEAP8[n];case"i8":return HEAP8[n];case"i16":return LE_HEAP_LOAD_I16((n>>1)*2);case"i32":return LE_HEAP_LOAD_I32((n>>2)*4);case"i64":return LE_HEAP_LOAD_I64((n>>3)*8);case"float":return LE_HEAP_LOAD_F32((n>>2)*4);case"double":return LE_HEAP_LOAD_F64((n>>3)*8);case"*":return LE_HEAP_LOAD_U32((n>>2)*4);default:abort(`invalid type for getValue: ${_}`)}}N(getValue,"getValue");var newDSO=N((n,_,e)=>{var t={refcount:1/0,name:n,exports:e,global:!0};return LDSO.loadedLibsByName[n]=t,_!=null&&(LDSO.loadedLibsByHandle[_]=t),t},"newDSO"),LDSO={loadedLibsByName:{},loadedLibsByHandle:{},init(){newDSO("__main__",0,wasmImports)}},___heap_base=82320,alignMemory=N((n,_)=>Math.ceil(n/_)*_,"alignMemory"),getMemory=N(n=>{if(runtimeInitialized)return _calloc(n,1);var _=___heap_base,e=_+alignMemory(n,16);return ___heap_base=e,GOT.__heap_base.value=e,_},"getMemory"),isInternalSym=N(n=>["__cpp_exception","__c_longjmp","__wasm_apply_data_relocs","__dso_handle","__tls_size","__tls_align","__set_stack_limits","_emscripten_tls_init","__wasm_init_tls","__wasm_call_ctors","__start_em_asm","__stop_em_asm","__start_em_js","__stop_em_js"].includes(n)||n.startsWith("__em_js__"),"isInternalSym"),uleb128EncodeWithLen=N(n=>{let _=n.length;return[_%128|128,_>>7,...n]},"uleb128EncodeWithLen"),wasmTypeCodes={i:127,p:127,j:126,f:125,d:124,e:111},generateTypePack=N(n=>uleb128EncodeWithLen(Array.from(n,_=>{var e=wasmTypeCodes[_];return e})),"generateTypePack"),convertJsFunctionToWasm=N((n,_)=>{var e=Uint8Array.of(0,97,115,109,1,0,0,0,1,...uleb128EncodeWithLen([1,96,...generateTypePack(_.slice(1)),...generateTypePack(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),t=new WebAssembly.Module(e),a=new WebAssembly.Instance(t,{e:{f:n}}),r=a.exports.f;return r},"convertJsFunctionToWasm"),wasmTableMirror=[],wasmTable=new WebAssembly.Table({initial:31,element:"anyfunc"}),getWasmTableEntry=N(n=>{var _=wasmTableMirror[n];return _||(wasmTableMirror[n]=_=wasmTable.get(n)),_},"getWasmTableEntry"),updateTableMap=N((n,_)=>{if(functionsInTableMap)for(var e=n;e<n+_;e++){var t=getWasmTableEntry(e);t&&functionsInTableMap.set(t,e)}},"updateTableMap"),functionsInTableMap,getFunctionAddress=N(n=>(functionsInTableMap||(functionsInTableMap=new WeakMap,updateTableMap(0,wasmTable.length)),functionsInTableMap.get(n)||0),"getFunctionAddress"),freeTableIndexes=[],getEmptyTableSlot=N(()=>freeTableIndexes.length?freeTableIndexes.pop():wasmTable.grow(1),"getEmptyTableSlot"),setWasmTableEntry=N((n,_)=>{wasmTable.set(n,_),wasmTableMirror[n]=wasmTable.get(n)},"setWasmTableEntry"),addFunction=N((n,_)=>{var e=getFunctionAddress(n);if(e)return e;var t=getEmptyTableSlot();try{setWasmTableEntry(t,n)}catch(r){if(!(r instanceof TypeError))throw r;var a=convertJsFunctionToWasm(n,_);setWasmTableEntry(t,a)}return functionsInTableMap.set(n,t),t},"addFunction"),updateGOT=N((n,_)=>{for(var e in n)if(!isInternalSym(e)){var t=n[e];GOT[e]||=new WebAssembly.Global({value:"i32",mutable:!0}),(_||GOT[e].value==0)&&(typeof t=="function"?GOT[e].value=addFunction(t):typeof t=="number"?GOT[e].value=t:err(`unhandled export type for '${e}': ${typeof t}`))}},"updateGOT"),relocateExports=N((n,_,e)=>{var t={};for(var a in n){var r=n[a];typeof r=="object"&&(r=r.value),typeof r=="number"&&(r+=_),t[a]=r}return updateGOT(t,e),t},"relocateExports"),isSymbolDefined=N(n=>{var _=wasmImports[n];return!(!_||_.stub)},"isSymbolDefined"),dynCall=N((n,_,e=[],t=!1)=>{var a=getWasmTableEntry(_),r=a(...e);function s(o){return o}return N(s,"convert"),r},"dynCall"),stackSave=N(()=>_emscripten_stack_get_current(),"stackSave"),stackRestore=N(n=>__emscripten_stack_restore(n),"stackRestore"),createInvokeFunction=N(n=>(_,...e)=>{var t=stackSave();try{return dynCall(n,_,e)}catch(a){if(stackRestore(t),a!==a+0)throw a;if(_setThrew(1,0),n[0]=="j")return 0n}},"createInvokeFunction"),resolveGlobalSymbol=N((n,_=!1)=>{var e;return isSymbolDefined(n)?e=wasmImports[n]:n.startsWith("invoke_")&&(e=wasmImports[n]=createInvokeFunction(n.split("_")[1])),{sym:e,name:n}},"resolveGlobalSymbol"),onPostCtors=[],addOnPostCtor=N(n=>onPostCtors.push(n),"addOnPostCtor"),UTF8ToString=N((n,_,e)=>n?UTF8ArrayToString(HEAPU8,n,_,e):"","UTF8ToString"),loadWebAssemblyModule=N((binary,flags,libName,localScope,handle)=>{var metadata=getDylinkMetadata(binary);function loadModule(){var memAlign=Math.pow(2,metadata.memoryAlign),memoryBase=metadata.memorySize?alignMemory(getMemory(metadata.memorySize+memAlign),memAlign):0,tableBase=metadata.tableSize?wasmTable.length:0;handle&&(HEAP8[handle+8]=1,LE_HEAP_STORE_U32((handle+12>>2)*4,memoryBase),LE_HEAP_STORE_I32((handle+16>>2)*4,metadata.memorySize),LE_HEAP_STORE_U32((handle+20>>2)*4,tableBase),LE_HEAP_STORE_I32((handle+24>>2)*4,metadata.tableSize)),metadata.tableSize&&wasmTable.grow(metadata.tableSize);var moduleExports;function resolveSymbol(n){var _=resolveGlobalSymbol(n).sym;return!_&&localScope&&(_=localScope[n]),_||(_=moduleExports[n]),_}N(resolveSymbol,"resolveSymbol");var proxyHandler={get(n,_){switch(_){case"__memory_base":return memoryBase;case"__table_base":return tableBase}if(_ in wasmImports&&!wasmImports[_].stub){var e=wasmImports[_];return e}if(!(_ in n)){var t;n[_]=(...a)=>(t||=resolveSymbol(_),t(...a))}return n[_]}},proxy=new Proxy({},proxyHandler);currentModuleWeakSymbols=metadata.weakImports;var info={"GOT.mem":new Proxy({},GOTHandler),"GOT.func":new Proxy({},GOTHandler),env:proxy,wasi_snapshot_preview1:proxy};function postInstantiation(module,instance){updateTableMap(tableBase,metadata.tableSize),moduleExports=relocateExports(instance.exports,memoryBase),flags.allowUndefined||reportUndefinedSymbols();function addEmAsm(addr,body){for(var args=[],arity=0;arity<16&&body.indexOf("$"+arity)!=-1;arity++)args.push("$"+arity);args=args.join(",");var func=`(${args}) => { ${body} };`;ASM_CONSTS[start]=eval(func)}if(N(addEmAsm,"addEmAsm"),"__start_em_asm"in moduleExports)for(var start=moduleExports.__start_em_asm,stop=moduleExports.__stop_em_asm;start<stop;){var jsString=UTF8ToString(start);addEmAsm(start,jsString),start=HEAPU8.indexOf(0,start)+1}function addEmJs(name,cSig,body){var jsArgs=[];if(cSig=cSig.slice(1,-1),cSig!="void"){cSig=cSig.split(",");for(var i in cSig){var jsArg=cSig[i].split(" ").pop();jsArgs.push(jsArg.replace("*",""))}}var func=`(${jsArgs}) => ${body};`;moduleExports[name]=eval(func)}N(addEmJs,"addEmJs");for(var name in moduleExports)if(name.startsWith("__em_js__")){var start=moduleExports[name],jsString=UTF8ToString(start),parts=jsString.split("<::>");addEmJs(name.replace("__em_js__",""),parts[0],parts[1]),delete moduleExports[name]}var applyRelocs=moduleExports.__wasm_apply_data_relocs;applyRelocs&&(runtimeInitialized?applyRelocs():__RELOC_FUNCS__.push(applyRelocs));var init=moduleExports.__wasm_call_ctors;return init&&(runtimeInitialized?init():addOnPostCtor(init)),moduleExports}if(N(postInstantiation,"postInstantiation"),flags.loadAsync)return(async()=>{var n;return binary instanceof WebAssembly.Module?n=new WebAssembly.Instance(binary,info):{module:binary,instance:n}=await WebAssembly.instantiate(binary,info),postInstantiation(binary,n)})();var module=binary instanceof WebAssembly.Module?binary:new WebAssembly.Module(binary),instance=new WebAssembly.Instance(module,info);return postInstantiation(module,instance)}return N(loadModule,"loadModule"),flags={...flags,rpath:{parentLibPath:libName,paths:metadata.runtimePaths}},flags.loadAsync?metadata.neededDynlibs.reduce((n,_)=>n.then(()=>loadDynamicLibrary(_,flags,localScope)),Promise.resolve()).then(loadModule):(metadata.neededDynlibs.forEach(n=>loadDynamicLibrary(n,flags,localScope)),loadModule())},"loadWebAssemblyModule"),mergeLibSymbols=N((n,_)=>{for(var[e,t]of Object.entries(n)){let a=N(s=>{isSymbolDefined(s)||(wasmImports[s]=t)},"setImport");a(e);let r="__main_argc_argv";e=="main"&&a(r),e==r&&a("main")}},"mergeLibSymbols"),asyncLoad=N(async n=>{var _=await readAsync(n);return new Uint8Array(_)},"asyncLoad");function loadDynamicLibrary(n,_={global:!0,nodelete:!0},e,t){var a=LDSO.loadedLibsByName[n];if(a)return _.global?a.global||(a.global=!0,mergeLibSymbols(a.exports,n)):e&&Object.assign(e,a.exports),_.nodelete&&a.refcount!==1/0&&(a.refcount=1/0),a.refcount++,t&&(LDSO.loadedLibsByHandle[t]=a),_.loadAsync?Promise.resolve(!0):!0;a=newDSO(n,t,"loading"),a.refcount=_.nodelete?1/0:1,a.global=_.global;function r(){if(t){var l=LE_HEAP_LOAD_U32((t+28>>2)*4),m=LE_HEAP_LOAD_U32((t+32>>2)*4);if(l&&m){var d=HEAP8.slice(l,l+m);return _.loadAsync?Promise.resolve(d):d}}var c=locateFile(n);if(_.loadAsync)return asyncLoad(c);if(!readBinary)throw new Error(`${c}: file not found, and synchronous loading of external files is not available`);return readBinary(c)}N(r,"loadLibData");function s(){return _.loadAsync?r().then(l=>loadWebAssemblyModule(l,_,n,e,t)):loadWebAssemblyModule(r(),_,n,e,t)}N(s,"getExports");function o(l){a.global?mergeLibSymbols(l,n):e&&Object.assign(e,l),a.exports=l}return N(o,"moduleLoaded"),_.loadAsync?s().then(l=>(o(l),!0)):(o(s()),!0)}N(loadDynamicLibrary,"loadDynamicLibrary");var reportUndefinedSymbols=N(()=>{for(var[n,_]of Object.entries(GOT))if(_.value==0){var e=resolveGlobalSymbol(n,!0).sym;if(!e&&!_.required)continue;if(typeof e=="function")_.value=addFunction(e,e.sig);else if(typeof e=="number")_.value=e;else throw new Error(`bad export type for '${n}': ${typeof e}`)}},"reportUndefinedSymbols"),runDependencies=0,dependenciesFulfilled=null,removeRunDependency=N(n=>{if(runDependencies--,Module.monitorRunDependencies?.(runDependencies),runDependencies==0&&dependenciesFulfilled){var _=dependenciesFulfilled;dependenciesFulfilled=null,_()}},"removeRunDependency"),addRunDependency=N(n=>{runDependencies++,Module.monitorRunDependencies?.(runDependencies)},"addRunDependency"),loadDylibs=N(async()=>{if(!dynamicLibraries.length){reportUndefinedSymbols();return}addRunDependency("loadDylibs");for(var n of dynamicLibraries)await loadDynamicLibrary(n,{loadAsync:!0,global:!0,nodelete:!0,allowUndefined:!0});reportUndefinedSymbols(),removeRunDependency("loadDylibs")},"loadDylibs"),noExitRuntime=!0;function setValue(n,_,e="i8"){switch(e.endsWith("*")&&(e="*"),e){case"i1":HEAP8[n]=_;break;case"i8":HEAP8[n]=_;break;case"i16":LE_HEAP_STORE_I16((n>>1)*2,_);break;case"i32":LE_HEAP_STORE_I32((n>>2)*4,_);break;case"i64":LE_HEAP_STORE_I64((n>>3)*8,BigInt(_));break;case"float":LE_HEAP_STORE_F32((n>>2)*4,_);break;case"double":LE_HEAP_STORE_F64((n>>3)*8,_);break;case"*":LE_HEAP_STORE_U32((n>>2)*4,_);break;default:abort(`invalid type for setValue: ${e}`)}}N(setValue,"setValue");var ___memory_base=new WebAssembly.Global({value:"i32",mutable:!1},1024),___stack_high=82320,___stack_low=16784,___stack_pointer=new WebAssembly.Global({value:"i32",mutable:!0},82320),___table_base=new WebAssembly.Global({value:"i32",mutable:!1},1),__abort_js=N(()=>abort(""),"__abort_js");__abort_js.sig="v";var getHeapMax=N(()=>2147483648,"getHeapMax"),growMemory=N(n=>{var _=wasmMemory.buffer.byteLength,e=(n-_+65535)/65536|0;try{return wasmMemory.grow(e),updateMemoryViews(),1}catch{}},"growMemory"),_emscripten_resize_heap=N(n=>{var _=HEAPU8.length;n>>>=0;var e=getHeapMax();if(n>e)return!1;for(var t=1;t<=4;t*=2){var a=_*(1+.2/t);a=Math.min(a,n+100663296);var r=Math.min(e,alignMemory(Math.max(n,a),65536)),s=growMemory(r);if(s)return!0}return!1},"_emscripten_resize_heap");_emscripten_resize_heap.sig="ip";var _fd_close=N(n=>52,"_fd_close");_fd_close.sig="ii";var INT53_MAX=9007199254740992,INT53_MIN=-9007199254740992,bigintToI53Checked=N(n=>n<INT53_MIN||n>INT53_MAX?NaN:Number(n),"bigintToI53Checked");function _fd_seek(n,_,e,t){return _=bigintToI53Checked(_),70}N(_fd_seek,"_fd_seek"),_fd_seek.sig="iijip";var printCharBuffers=[null,[],[]],printChar=N((n,_)=>{var e=printCharBuffers[n];_===0||_===10?((n===1?out:err)(UTF8ArrayToString(e)),e.length=0):e.push(_)},"printChar"),_fd_write=N((n,_,e,t)=>{for(var a=0,r=0;r<e;r++){var s=LE_HEAP_LOAD_U32((_>>2)*4),o=LE_HEAP_LOAD_U32((_+4>>2)*4);_+=8;for(var l=0;l<o;l++)printChar(n,HEAPU8[s+l]);a+=o}return LE_HEAP_STORE_U32((t>>2)*4,a),0},"_fd_write");_fd_write.sig="iippp";function _tree_sitter_log_callback(n,_){if(Module.currentLogCallback){let e=UTF8ToString(_);Module.currentLogCallback(e,n!==0)}}N(_tree_sitter_log_callback,"_tree_sitter_log_callback");function _tree_sitter_parse_callback(n,_,e,t,a){let s=Module.currentParseCallback(_,{row:e,column:t});typeof s=="string"?(setValue(a,s.length,"i32"),stringToUTF16(s,n,10240)):setValue(a,0,"i32")}N(_tree_sitter_parse_callback,"_tree_sitter_parse_callback");function _tree_sitter_progress_callback(n,_){return Module.currentProgressCallback?Module.currentProgressCallback({currentOffset:n,hasError:_}):!1}N(_tree_sitter_progress_callback,"_tree_sitter_progress_callback");function _tree_sitter_query_progress_callback(n){return Module.currentQueryProgressCallback?Module.currentQueryProgressCallback({currentOffset:n}):!1}N(_tree_sitter_query_progress_callback,"_tree_sitter_query_progress_callback");var runtimeKeepaliveCounter=0,keepRuntimeAlive=N(()=>noExitRuntime||runtimeKeepaliveCounter>0,"keepRuntimeAlive"),_proc_exit=N(n=>{EXITSTATUS=n,keepRuntimeAlive()||(Module.onExit?.(n),ABORT=!0),quit_(n,new ExitStatus(n))},"_proc_exit");_proc_exit.sig="vi";var exitJS=N((n,_)=>{EXITSTATUS=n,_proc_exit(n)},"exitJS"),handleException=N(n=>{if(n instanceof ExitStatus||n=="unwind")return EXITSTATUS;quit_(1,n)},"handleException"),lengthBytesUTF8=N(n=>{for(var _=0,e=0;e<n.length;++e){var t=n.charCodeAt(e);t<=127?_++:t<=2047?_+=2:t>=55296&&t<=57343?(_+=4,++e):_+=3}return _},"lengthBytesUTF8"),stringToUTF8Array=N((n,_,e,t)=>{if(!(t>0))return 0;for(var a=e,r=e+t-1,s=0;s<n.length;++s){var o=n.codePointAt(s);if(o<=127){if(e>=r)break;_[e++]=o}else if(o<=2047){if(e+1>=r)break;_[e++]=192|o>>6,_[e++]=128|o&63}else if(o<=65535){if(e+2>=r)break;_[e++]=224|o>>12,_[e++]=128|o>>6&63,_[e++]=128|o&63}else{if(e+3>=r)break;_[e++]=240|o>>18,_[e++]=128|o>>12&63,_[e++]=128|o>>6&63,_[e++]=128|o&63,s++}}return _[e]=0,e-a},"stringToUTF8Array"),stringToUTF8=N((n,_,e)=>stringToUTF8Array(n,HEAPU8,_,e),"stringToUTF8"),stackAlloc=N(n=>__emscripten_stack_alloc(n),"stackAlloc"),stringToUTF8OnStack=N(n=>{var _=lengthBytesUTF8(n)+1,e=stackAlloc(_);return stringToUTF8(n,e,_),e},"stringToUTF8OnStack"),AsciiToString=N(n=>{for(var _="";;){var e=HEAPU8[n++];if(!e)return _;_+=String.fromCharCode(e)}},"AsciiToString"),stringToUTF16=N((n,_,e)=>{if(e??=2147483647,e<2)return 0;e-=2;for(var t=_,a=e<n.length*2?e/2:n.length,r=0;r<a;++r){var s=n.charCodeAt(r);LE_HEAP_STORE_I16((_>>1)*2,s),_+=2}return LE_HEAP_STORE_I16((_>>1)*2,0),_-t},"stringToUTF16");LE_ATOMICS_NATIVE_BYTE_ORDER=new Int8Array(new Int16Array([1]).buffer)[0]===1?[(n=>n),(n=>n),void 0,(n=>n)]:[(n=>n),(n=>((n&65280)<<8|(n&255)<<24)>>16),void 0,(n=>n>>24&255|n>>8&65280|(n&65280)<<8|(n&255)<<24)];function LE_HEAP_UPDATE(){HEAPU16.unsigned=(n=>n&65535),HEAPU32.unsigned=(n=>n>>>0)}if(N(LE_HEAP_UPDATE,"LE_HEAP_UPDATE"),initMemory(),Module.noExitRuntime&&(noExitRuntime=Module.noExitRuntime),Module.print&&(out=Module.print),Module.printErr&&(err=Module.printErr),Module.dynamicLibraries&&(dynamicLibraries=Module.dynamicLibraries),Module.wasmBinary&&(wasmBinary=Module.wasmBinary),Module.arguments&&(arguments_=Module.arguments),Module.thisProgram&&(thisProgram=Module.thisProgram),Module.preInit)for(typeof Module.preInit=="function"&&(Module.preInit=[Module.preInit]);Module.preInit.length>0;)Module.preInit.shift()();Module.setValue=setValue,Module.getValue=getValue,Module.UTF8ToString=UTF8ToString,Module.stringToUTF8=stringToUTF8,Module.lengthBytesUTF8=lengthBytesUTF8,Module.AsciiToString=AsciiToString,Module.stringToUTF16=stringToUTF16,Module.loadWebAssemblyModule=loadWebAssemblyModule,Module.LE_HEAP_STORE_I64=LE_HEAP_STORE_I64;var ASM_CONSTS={},_malloc,_calloc,_realloc,_free,_ts_range_edit,_memcmp,_ts_language_symbol_count,_ts_language_state_count,_ts_language_abi_version,_ts_language_name,_ts_language_field_count,_ts_language_next_state,_ts_language_symbol_name,_ts_language_symbol_for_name,_strncmp,_strlen,_ts_language_symbol_type,_ts_language_field_name_for_id,_ts_lookahead_iterator_new,_ts_lookahead_iterator_delete,_ts_lookahead_iterator_reset_state,_ts_lookahead_iterator_reset,_ts_lookahead_iterator_next,_ts_lookahead_iterator_current_symbol,_ts_point_edit,_ts_parser_delete,_ts_parser_reset,_ts_parser_set_language,_ts_parser_set_included_ranges,_ts_query_new,_ts_query_delete,_iswspace,_iswalnum,_ts_query_copy,_ts_query_pattern_count,_ts_query_capture_count,_ts_query_string_count,_ts_query_capture_name_for_id,_ts_query_capture_quantifier_for_id,_ts_query_string_value_for_id,_ts_query_predicates_for_pattern,_ts_query_start_byte_for_pattern,_ts_query_end_byte_for_pattern,_ts_query_is_pattern_rooted,_ts_query_is_pattern_non_local,_ts_query_is_pattern_guaranteed_at_step,_ts_query_disable_capture,_ts_query_disable_pattern,_ts_tree_copy,_ts_tree_delete,_ts_init,_ts_parser_new_wasm,_ts_parser_enable_logger_wasm,_ts_parser_parse_wasm,_ts_parser_included_ranges_wasm,_ts_language_type_is_named_wasm,_ts_language_type_is_visible_wasm,_ts_language_metadata_wasm,_ts_language_supertypes_wasm,_ts_language_subtypes_wasm,_ts_tree_root_node_wasm,_ts_tree_root_node_with_offset_wasm,_ts_tree_edit_wasm,_ts_tree_included_ranges_wasm,_ts_tree_get_changed_ranges_wasm,_ts_tree_cursor_new_wasm,_ts_tree_cursor_copy_wasm,_ts_tree_cursor_delete_wasm,_ts_tree_cursor_reset_wasm,_ts_tree_cursor_reset_to_wasm,_ts_tree_cursor_goto_first_child_wasm,_ts_tree_cursor_goto_last_child_wasm,_ts_tree_cursor_goto_first_child_for_index_wasm,_ts_tree_cursor_goto_first_child_for_position_wasm,_ts_tree_cursor_goto_next_sibling_wasm,_ts_tree_cursor_goto_previous_sibling_wasm,_ts_tree_cursor_goto_descendant_wasm,_ts_tree_cursor_goto_parent_wasm,_ts_tree_cursor_current_node_type_id_wasm,_ts_tree_cursor_current_node_state_id_wasm,_ts_tree_cursor_current_node_is_named_wasm,_ts_tree_cursor_current_node_is_missing_wasm,_ts_tree_cursor_current_node_id_wasm,_ts_tree_cursor_start_position_wasm,_ts_tree_cursor_end_position_wasm,_ts_tree_cursor_start_index_wasm,_ts_tree_cursor_end_index_wasm,_ts_tree_cursor_current_field_id_wasm,_ts_tree_cursor_current_depth_wasm,_ts_tree_cursor_current_descendant_index_wasm,_ts_tree_cursor_current_node_wasm,_ts_node_symbol_wasm,_ts_node_field_name_for_child_wasm,_ts_node_field_name_for_named_child_wasm,_ts_node_children_by_field_id_wasm,_ts_node_first_child_for_byte_wasm,_ts_node_first_named_child_for_byte_wasm,_ts_node_grammar_symbol_wasm,_ts_node_child_count_wasm,_ts_node_named_child_count_wasm,_ts_node_child_wasm,_ts_node_named_child_wasm,_ts_node_child_by_field_id_wasm,_ts_node_next_sibling_wasm,_ts_node_prev_sibling_wasm,_ts_node_next_named_sibling_wasm,_ts_node_prev_named_sibling_wasm,_ts_node_descendant_count_wasm,_ts_node_parent_wasm,_ts_node_child_with_descendant_wasm,_ts_node_descendant_for_index_wasm,_ts_node_named_descendant_for_index_wasm,_ts_node_descendant_for_position_wasm,_ts_node_named_descendant_for_position_wasm,_ts_node_start_point_wasm,_ts_node_end_point_wasm,_ts_node_start_index_wasm,_ts_node_end_index_wasm,_ts_node_to_string_wasm,_ts_node_children_wasm,_ts_node_named_children_wasm,_ts_node_descendants_of_type_wasm,_ts_node_is_named_wasm,_ts_node_has_changes_wasm,_ts_node_has_error_wasm,_ts_node_is_error_wasm,_ts_node_is_missing_wasm,_ts_node_is_extra_wasm,_ts_node_parse_state_wasm,_ts_node_next_parse_state_wasm,_ts_query_matches_wasm,_ts_query_captures_wasm,_memset,_memcpy,_memmove,_iswalpha,_iswblank,_iswdigit,_iswlower,_iswpunct,_iswupper,_iswxdigit,_memchr,_strcmp,_strncat,_strncpy,_towlower,_towupper,_setThrew,__emscripten_stack_restore,__emscripten_stack_alloc,_emscripten_stack_get_current,___wasm_apply_data_relocs;function assignWasmExports(n){Module._malloc=_malloc=n.malloc,Module._calloc=_calloc=n.calloc,Module._realloc=_realloc=n.realloc,Module._free=_free=n.free,Module._ts_range_edit=_ts_range_edit=n.ts_range_edit,Module._memcmp=_memcmp=n.memcmp,Module._ts_language_symbol_count=_ts_language_symbol_count=n.ts_language_symbol_count,Module._ts_language_state_count=_ts_language_state_count=n.ts_language_state_count,Module._ts_language_abi_version=_ts_language_abi_version=n.ts_language_abi_version,Module._ts_language_name=_ts_language_name=n.ts_language_name,Module._ts_language_field_count=_ts_language_field_count=n.ts_language_field_count,Module._ts_language_next_state=_ts_language_next_state=n.ts_language_next_state,Module._ts_language_symbol_name=_ts_language_symbol_name=n.ts_language_symbol_name,Module._ts_language_symbol_for_name=_ts_language_symbol_for_name=n.ts_language_symbol_for_name,Module._strncmp=_strncmp=n.strncmp,Module._strlen=_strlen=n.strlen,Module._ts_language_symbol_type=_ts_language_symbol_type=n.ts_language_symbol_type,Module._ts_language_field_name_for_id=_ts_language_field_name_for_id=n.ts_language_field_name_for_id,Module._ts_lookahead_iterator_new=_ts_lookahead_iterator_new=n.ts_lookahead_iterator_new,Module._ts_lookahead_iterator_delete=_ts_lookahead_iterator_delete=n.ts_lookahead_iterator_delete,Module._ts_lookahead_iterator_reset_state=_ts_lookahead_iterator_reset_state=n.ts_lookahead_iterator_reset_state,Module._ts_lookahead_iterator_reset=_ts_lookahead_iterator_reset=n.ts_lookahead_iterator_reset,Module._ts_lookahead_iterator_next=_ts_lookahead_iterator_next=n.ts_lookahead_iterator_next,Module._ts_lookahead_iterator_current_symbol=_ts_lookahead_iterator_current_symbol=n.ts_lookahead_iterator_current_symbol,Module._ts_point_edit=_ts_point_edit=n.ts_point_edit,Module._ts_parser_delete=_ts_parser_delete=n.ts_parser_delete,Module._ts_parser_reset=_ts_parser_reset=n.ts_parser_reset,Module._ts_parser_set_language=_ts_parser_set_language=n.ts_parser_set_language,Module._ts_parser_set_included_ranges=_ts_parser_set_included_ranges=n.ts_parser_set_included_ranges,Module._ts_query_new=_ts_query_new=n.ts_query_new,Module._ts_query_delete=_ts_query_delete=n.ts_query_delete,Module._iswspace=_iswspace=n.iswspace,Module._iswalnum=_iswalnum=n.iswalnum,Module._ts_query_copy=_ts_query_copy=n.ts_query_copy,Module._ts_query_pattern_count=_ts_query_pattern_count=n.ts_query_pattern_count,Module._ts_query_capture_count=_ts_query_capture_count=n.ts_query_capture_count,Module._ts_query_string_count=_ts_query_string_count=n.ts_query_string_count,Module._ts_query_capture_name_for_id=_ts_query_capture_name_for_id=n.ts_query_capture_name_for_id,Module._ts_query_capture_quantifier_for_id=_ts_query_capture_quantifier_for_id=n.ts_query_capture_quantifier_for_id,Module._ts_query_string_value_for_id=_ts_query_string_value_for_id=n.ts_query_string_value_for_id,Module._ts_query_predicates_for_pattern=_ts_query_predicates_for_pattern=n.ts_query_predicates_for_pattern,Module._ts_query_start_byte_for_pattern=_ts_query_start_byte_for_pattern=n.ts_query_start_byte_for_pattern,Module._ts_query_end_byte_for_pattern=_ts_query_end_byte_for_pattern=n.ts_query_end_byte_for_pattern,Module._ts_query_is_pattern_rooted=_ts_query_is_pattern_rooted=n.ts_query_is_pattern_rooted,Module._ts_query_is_pattern_non_local=_ts_query_is_pattern_non_local=n.ts_query_is_pattern_non_local,Module._ts_query_is_pattern_guaranteed_at_step=_ts_query_is_pattern_guaranteed_at_step=n.ts_query_is_pattern_guaranteed_at_step,Module._ts_query_disable_capture=_ts_query_disable_capture=n.ts_query_disable_capture,Module._ts_query_disable_pattern=_ts_query_disable_pattern=n.ts_query_disable_pattern,Module._ts_tree_copy=_ts_tree_copy=n.ts_tree_copy,Module._ts_tree_delete=_ts_tree_delete=n.ts_tree_delete,Module._ts_init=_ts_init=n.ts_init,Module._ts_parser_new_wasm=_ts_parser_new_wasm=n.ts_parser_new_wasm,Module._ts_parser_enable_logger_wasm=_ts_parser_enable_logger_wasm=n.ts_parser_enable_logger_wasm,Module._ts_parser_parse_wasm=_ts_parser_parse_wasm=n.ts_parser_parse_wasm,Module._ts_parser_included_ranges_wasm=_ts_parser_included_ranges_wasm=n.ts_parser_included_ranges_wasm,Module._ts_language_type_is_named_wasm=_ts_language_type_is_named_wasm=n.ts_language_type_is_named_wasm,Module._ts_language_type_is_visible_wasm=_ts_language_type_is_visible_wasm=n.ts_language_type_is_visible_wasm,Module._ts_language_metadata_wasm=_ts_language_metadata_wasm=n.ts_language_metadata_wasm,Module._ts_language_supertypes_wasm=_ts_language_supertypes_wasm=n.ts_language_supertypes_wasm,Module._ts_language_subtypes_wasm=_ts_language_subtypes_wasm=n.ts_language_subtypes_wasm,Module._ts_tree_root_node_wasm=_ts_tree_root_node_wasm=n.ts_tree_root_node_wasm,Module._ts_tree_root_node_with_offset_wasm=_ts_tree_root_node_with_offset_wasm=n.ts_tree_root_node_with_offset_wasm,Module._ts_tree_edit_wasm=_ts_tree_edit_wasm=n.ts_tree_edit_wasm,Module._ts_tree_included_ranges_wasm=_ts_tree_included_ranges_wasm=n.ts_tree_included_ranges_wasm,Module._ts_tree_get_changed_ranges_wasm=_ts_tree_get_changed_ranges_wasm=n.ts_tree_get_changed_ranges_wasm,Module._ts_tree_cursor_new_wasm=_ts_tree_cursor_new_wasm=n.ts_tree_cursor_new_wasm,Module._ts_tree_cursor_copy_wasm=_ts_tree_cursor_copy_wasm=n.ts_tree_cursor_copy_wasm,Module._ts_tree_cursor_delete_wasm=_ts_tree_cursor_delete_wasm=n.ts_tree_cursor_delete_wasm,Module._ts_tree_cursor_reset_wasm=_ts_tree_cursor_reset_wasm=n.ts_tree_cursor_reset_wasm,Module._ts_tree_cursor_reset_to_wasm=_ts_tree_cursor_reset_to_wasm=n.ts_tree_cursor_reset_to_wasm,Module._ts_tree_cursor_goto_first_child_wasm=_ts_tree_cursor_goto_first_child_wasm=n.ts_tree_cursor_goto_first_child_wasm,Module._ts_tree_cursor_goto_last_child_wasm=_ts_tree_cursor_goto_last_child_wasm=n.ts_tree_cursor_goto_last_child_wasm,Module._ts_tree_cursor_goto_first_child_for_index_wasm=_ts_tree_cursor_goto_first_child_for_index_wasm=n.ts_tree_cursor_goto_first_child_for_index_wasm,Module._ts_tree_cursor_goto_first_child_for_position_wasm=_ts_tree_cursor_goto_first_child_for_position_wasm=n.ts_tree_cursor_goto_first_child_for_position_wasm,Module._ts_tree_cursor_goto_next_sibling_wasm=_ts_tree_cursor_goto_next_sibling_wasm=n.ts_tree_cursor_goto_next_sibling_wasm,Module._ts_tree_cursor_goto_previous_sibling_wasm=_ts_tree_cursor_goto_previous_sibling_wasm=n.ts_tree_cursor_goto_previous_sibling_wasm,Module._ts_tree_cursor_goto_descendant_wasm=_ts_tree_cursor_goto_descendant_wasm=n.ts_tree_cursor_goto_descendant_wasm,Module._ts_tree_cursor_goto_parent_wasm=_ts_tree_cursor_goto_parent_wasm=n.ts_tree_cursor_goto_parent_wasm,Module._ts_tree_cursor_current_node_type_id_wasm=_ts_tree_cursor_current_node_type_id_wasm=n.ts_tree_cursor_current_node_type_id_wasm,Module._ts_tree_cursor_current_node_state_id_wasm=_ts_tree_cursor_current_node_state_id_wasm=n.ts_tree_cursor_current_node_state_id_wasm,Module._ts_tree_cursor_current_node_is_named_wasm=_ts_tree_cursor_current_node_is_named_wasm=n.ts_tree_cursor_current_node_is_named_wasm,Module._ts_tree_cursor_current_node_is_missing_wasm=_ts_tree_cursor_current_node_is_missing_wasm=n.ts_tree_cursor_current_node_is_missing_wasm,Module._ts_tree_cursor_current_node_id_wasm=_ts_tree_cursor_current_node_id_wasm=n.ts_tree_cursor_current_node_id_wasm,Module._ts_tree_cursor_start_position_wasm=_ts_tree_cursor_start_position_wasm=n.ts_tree_cursor_start_position_wasm,Module._ts_tree_cursor_end_position_wasm=_ts_tree_cursor_end_position_wasm=n.ts_tree_cursor_end_position_wasm,Module._ts_tree_cursor_start_index_wasm=_ts_tree_cursor_start_index_wasm=n.ts_tree_cursor_start_index_wasm,Module._ts_tree_cursor_end_index_wasm=_ts_tree_cursor_end_index_wasm=n.ts_tree_cursor_end_index_wasm,Module._ts_tree_cursor_current_field_id_wasm=_ts_tree_cursor_current_field_id_wasm=n.ts_tree_cursor_current_field_id_wasm,Module._ts_tree_cursor_current_depth_wasm=_ts_tree_cursor_current_depth_wasm=n.ts_tree_cursor_current_depth_wasm,Module._ts_tree_cursor_current_descendant_index_wasm=_ts_tree_cursor_current_descendant_index_wasm=n.ts_tree_cursor_current_descendant_index_wasm,Module._ts_tree_cursor_current_node_wasm=_ts_tree_cursor_current_node_wasm=n.ts_tree_cursor_current_node_wasm,Module._ts_node_symbol_wasm=_ts_node_symbol_wasm=n.ts_node_symbol_wasm,Module._ts_node_field_name_for_child_wasm=_ts_node_field_name_for_child_wasm=n.ts_node_field_name_for_child_wasm,Module._ts_node_field_name_for_named_child_wasm=_ts_node_field_name_for_named_child_wasm=n.ts_node_field_name_for_named_child_wasm,Module._ts_node_children_by_field_id_wasm=_ts_node_children_by_field_id_wasm=n.ts_node_children_by_field_id_wasm,Module._ts_node_first_child_for_byte_wasm=_ts_node_first_child_for_byte_wasm=n.ts_node_first_child_for_byte_wasm,Module._ts_node_first_named_child_for_byte_wasm=_ts_node_first_named_child_for_byte_wasm=n.ts_node_first_named_child_for_byte_wasm,Module._ts_node_grammar_symbol_wasm=_ts_node_grammar_symbol_wasm=n.ts_node_grammar_symbol_wasm,Module._ts_node_child_count_wasm=_ts_node_child_count_wasm=n.ts_node_child_count_wasm,Module._ts_node_named_child_count_wasm=_ts_node_named_child_count_wasm=n.ts_node_named_child_count_wasm,Module._ts_node_child_wasm=_ts_node_child_wasm=n.ts_node_child_wasm,Module._ts_node_named_child_wasm=_ts_node_named_child_wasm=n.ts_node_named_child_wasm,Module._ts_node_child_by_field_id_wasm=_ts_node_child_by_field_id_wasm=n.ts_node_child_by_field_id_wasm,Module._ts_node_next_sibling_wasm=_ts_node_next_sibling_wasm=n.ts_node_next_sibling_wasm,Module._ts_node_prev_sibling_wasm=_ts_node_prev_sibling_wasm=n.ts_node_prev_sibling_wasm,Module._ts_node_next_named_sibling_wasm=_ts_node_next_named_sibling_wasm=n.ts_node_next_named_sibling_wasm,Module._ts_node_prev_named_sibling_wasm=_ts_node_prev_named_sibling_wasm=n.ts_node_prev_named_sibling_wasm,Module._ts_node_descendant_count_wasm=_ts_node_descendant_count_wasm=n.ts_node_descendant_count_wasm,Module._ts_node_parent_wasm=_ts_node_parent_wasm=n.ts_node_parent_wasm,Module._ts_node_child_with_descendant_wasm=_ts_node_child_with_descendant_wasm=n.ts_node_child_with_descendant_wasm,Module._ts_node_descendant_for_index_wasm=_ts_node_descendant_for_index_wasm=n.ts_node_descendant_for_index_wasm,Module._ts_node_named_descendant_for_index_wasm=_ts_node_named_descendant_for_index_wasm=n.ts_node_named_descendant_for_index_wasm,Module._ts_node_descendant_for_position_wasm=_ts_node_descendant_for_position_wasm=n.ts_node_descendant_for_position_wasm,Module._ts_node_named_descendant_for_position_wasm=_ts_node_named_descendant_for_position_wasm=n.ts_node_named_descendant_for_position_wasm,Module._ts_node_start_point_wasm=_ts_node_start_point_wasm=n.ts_node_start_point_wasm,Module._ts_node_end_point_wasm=_ts_node_end_point_wasm=n.ts_node_end_point_wasm,Module._ts_node_start_index_wasm=_ts_node_start_index_wasm=n.ts_node_start_index_wasm,Module._ts_node_end_index_wasm=_ts_node_end_index_wasm=n.ts_node_end_index_wasm,Module._ts_node_to_string_wasm=_ts_node_to_string_wasm=n.ts_node_to_string_wasm,Module._ts_node_children_wasm=_ts_node_children_wasm=n.ts_node_children_wasm,Module._ts_node_named_children_wasm=_ts_node_named_children_wasm=n.ts_node_named_children_wasm,Module._ts_node_descendants_of_type_wasm=_ts_node_descendants_of_type_wasm=n.ts_node_descendants_of_type_wasm,Module._ts_node_is_named_wasm=_ts_node_is_named_wasm=n.ts_node_is_named_wasm,Module._ts_node_has_changes_wasm=_ts_node_has_changes_wasm=n.ts_node_has_changes_wasm,Module._ts_node_has_error_wasm=_ts_node_has_error_wasm=n.ts_node_has_error_wasm,Module._ts_node_is_error_wasm=_ts_node_is_error_wasm=n.ts_node_is_error_wasm,Module._ts_node_is_missing_wasm=_ts_node_is_missing_wasm=n.ts_node_is_missing_wasm,Module._ts_node_is_extra_wasm=_ts_node_is_extra_wasm=n.ts_node_is_extra_wasm,Module._ts_node_parse_state_wasm=_ts_node_parse_state_wasm=n.ts_node_parse_state_wasm,Module._ts_node_next_parse_state_wasm=_ts_node_next_parse_state_wasm=n.ts_node_next_parse_state_wasm,Module._ts_query_matches_wasm=_ts_query_matches_wasm=n.ts_query_matches_wasm,Module._ts_query_captures_wasm=_ts_query_captures_wasm=n.ts_query_captures_wasm,Module._memset=_memset=n.memset,Module._memcpy=_memcpy=n.memcpy,Module._memmove=_memmove=n.memmove,Module._iswalpha=_iswalpha=n.iswalpha,Module._iswblank=_iswblank=n.iswblank,Module._iswdigit=_iswdigit=n.iswdigit,Module._iswlower=_iswlower=n.iswlower,Module._iswpunct=_iswpunct=n.iswpunct,Module._iswupper=_iswupper=n.iswupper,Module._iswxdigit=_iswxdigit=n.iswxdigit,Module._memchr=_memchr=n.memchr,Module._strcmp=_strcmp=n.strcmp,Module._strncat=_strncat=n.strncat,Module._strncpy=_strncpy=n.strncpy,Module._towlower=_towlower=n.towlower,Module._towupper=_towupper=n.towupper,_setThrew=n.setThrew,__emscripten_stack_restore=n._emscripten_stack_restore,__emscripten_stack_alloc=n._emscripten_stack_alloc,_emscripten_stack_get_current=n.emscripten_stack_get_current,___wasm_apply_data_relocs=n.__wasm_apply_data_relocs}N(assignWasmExports,"assignWasmExports");var wasmImports={__heap_base:___heap_base,__indirect_function_table:wasmTable,__memory_base:___memory_base,__stack_high:___stack_high,__stack_low:___stack_low,__stack_pointer:___stack_pointer,__table_base:___table_base,_abort_js:__abort_js,emscripten_resize_heap:_emscripten_resize_heap,fd_close:_fd_close,fd_seek:_fd_seek,fd_write:_fd_write,memory:wasmMemory,tree_sitter_log_callback:_tree_sitter_log_callback,tree_sitter_parse_callback:_tree_sitter_parse_callback,tree_sitter_progress_callback:_tree_sitter_progress_callback,tree_sitter_query_progress_callback:_tree_sitter_query_progress_callback};function callMain(n=[]){var _=resolveGlobalSymbol("main").sym;if(_){n.unshift(thisProgram);var e=n.length,t=stackAlloc((e+1)*4),a=t;n.forEach(s=>{LE_HEAP_STORE_U32((a>>2)*4,stringToUTF8OnStack(s)),a+=4}),LE_HEAP_STORE_U32((a>>2)*4,0);try{var r=_(e,t);return exitJS(r,!0),r}catch(s){return handleException(s)}}}N(callMain,"callMain");function run(n=arguments_){if(runDependencies>0){dependenciesFulfilled=run;return}if(preRun(),runDependencies>0){dependenciesFulfilled=run;return}function _(){if(Module.calledRun=!0,!ABORT){initRuntime(),readyPromiseResolve?.(Module),Module.onRuntimeInitialized?.();var e=Module.noInitialRun||!1;e||callMain(n),postRun()}}N(_,"doRun"),Module.setStatus?(Module.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>Module.setStatus(""),1),_()},1)):_()}N(run,"run");var wasmExports;return wasmExports=await createWasm(),run(),runtimeInitialized?moduleRtn=Module:moduleRtn=new Promise((n,_)=>{readyPromiseResolve=n,readyPromiseReject=_}),moduleRtn}N(Xo,"Module");var Rf=Xo,jo=null;async function qo(n){return jo??=await Rf(n)}N(qo,"initializeBinding");function Yo(){return!!jo}N(Yo,"checkModule");var k,Ha,Ga,ko=Fe(n=>{v._ts_parser_delete(n[0]),v._free(n[1])}),Xa=class{static{N(this,"Parser")}0=0;1=0;logCallback=null;language=null;static async init(n){Bo(await qo(n)),k=v._ts_init(),Ha=v.getValue(k,"i32"),Ga=v.getValue(k+G,"i32")}constructor(){this.initialize(),ko?.register(this,[this[0],this[1]],this)}initialize(){if(!Yo())throw new Error("cannot construct a Parser before calling `init()`");v._ts_parser_new_wasm(),this[0]=v.getValue(k,"i32"),this[1]=v.getValue(k+G,"i32")}delete(){ko?.unregister(this),v._ts_parser_delete(this[0]),v._free(this[1]),this[0]=0,this[1]=0}setLanguage(n){let _;if(!n)_=0,this.language=null;else if(n.constructor===$a){_=n[0];let e=v._ts_language_abi_version(_);if(e<Ga||Ha<e)throw new Error(`Incompatible language version ${e}. Compatibility range ${Ga} through ${Ha}.`);this.language=n}else throw new Error("Argument must be a Language");return v._ts_parser_set_language(this[0],_),this}parse(n,_,e){if(typeof n=="string")v.currentParseCallback=o=>n.slice(o);else if(typeof n=="function")v.currentParseCallback=n;else throw new Error("Argument must be a string or a function");e?.progressCallback?v.currentProgressCallback=e.progressCallback:v.currentProgressCallback=null,this.logCallback?(v.currentLogCallback=this.logCallback,v._ts_parser_enable_logger_wasm(this[0],1)):(v.currentLogCallback=null,v._ts_parser_enable_logger_wasm(this[0],0));let t=0,a=0;if(e?.includedRanges){t=e.includedRanges.length,a=v._calloc(t,vt);let o=a;for(let l=0;l<t;l++)zo(o,e.includedRanges[l]),o+=vt}let r=v._ts_parser_parse_wasm(this[0],this[1],_?_[0]:0,a,t);if(!r)return v.currentParseCallback=null,v.currentLogCallback=null,v.currentProgressCallback=null,null;if(!this.language)throw new Error("Parser must have a language to parse");let s=new Ef(Un,r,this.language,v.currentParseCallback);return v.currentParseCallback=null,v.currentLogCallback=null,v.currentProgressCallback=null,s}reset(){v._ts_parser_reset(this[0])}getIncludedRanges(){v._ts_parser_included_ranges_wasm(this[0]);let n=v.getValue(k,"i32"),_=v.getValue(k+G,"i32"),e=new Array(n);if(n>0){let t=_;for(let a=0;a<n;a++)e[a]=Ri(t),t+=vt;v._free(_)}return e}setLogger(n){if(!n)this.logCallback=null;else{if(typeof n!="function")throw new Error("Logger callback must be a function");this.logCallback=n}return this}getLogger(){return this.logCallback}},Lf=1,Cf=2,Mf=/[\w-]+/g,Gh={Zero:0,ZeroOrOne:1,ZeroOrMore:2,One:3,OneOrMore:4},Ho=N(n=>n.type==="capture","isCaptureStep"),ja=N(n=>n.type==="string","isStringStep"),mn={Syntax:1,NodeName:2,FieldName:3,CaptureName:4,PatternStructure:5},ht=class Qo extends Error{constructor(_,e,t,a){super(Qo.formatMessage(_,e)),this.kind=_,this.info=e,this.index=t,this.length=a,this.name="QueryError"}kind;info;index;length;static{N(this,"QueryError")}static formatMessage(_,e){switch(_){case mn.NodeName:return`Bad node name '${e.word}'`;case mn.FieldName:return`Bad field name '${e.word}'`;case mn.CaptureName:return`Bad capture name @${e.word}`;case mn.PatternStructure:return`Bad pattern structure at offset ${e.suffix}`;case mn.Syntax:return`Bad syntax at offset ${e.suffix}`}}};function Ko(n,_,e,t){if(n.length!==3)throw new Error(`Wrong number of arguments to \`#${e}\` predicate. Expected 2, got ${n.length-1}`);if(!Ho(n[1]))throw new Error(`First argument of \`#${e}\` predicate must be a capture. Got "${n[1].value}"`);let a=e==="eq?"||e==="any-eq?",r=!e.startsWith("any-");if(Ho(n[2])){let s=n[1].name,o=n[2].name;t[_].push(l=>{let m=[],d=[];for(let f of l)f.name===s&&m.push(f.node),f.name===o&&d.push(f.node);let c=N((f,u,w)=>w?f.text===u.text:f.text!==u.text,"compare");return r?m.every(f=>d.some(u=>c(f,u,a))):m.some(f=>d.some(u=>c(f,u,a)))})}else{let s=n[1].name,o=n[2].value,l=N(d=>d.text===o,"matches"),m=N(d=>d.text!==o,"doesNotMatch");t[_].push(d=>{let c=[];for(let u of d)u.name===s&&c.push(u.node);let f=a?l:m;return r?c.every(f):c.some(f)})}}N(Ko,"parseAnyPredicate");function Jo(n,_,e,t){if(n.length!==3)throw new Error(`Wrong number of arguments to \`#${e}\` predicate. Expected 2, got ${n.length-1}.`);if(n[1].type!=="capture")throw new Error(`First argument of \`#${e}\` predicate must be a capture. Got "${n[1].value}".`);if(n[2].type!=="string")throw new Error(`Second argument of \`#${e}\` predicate must be a string. Got @${n[2].name}.`);let a=e==="match?"||e==="any-match?",r=!e.startsWith("any-"),s=n[1].name,o=new RegExp(n[2].value);t[_].push(l=>{let m=[];for(let c of l)c.name===s&&m.push(c.node.text);let d=N((c,f)=>f?o.test(c):!o.test(c),"test");return m.length===0?!a:r?m.every(c=>d(c,a)):m.some(c=>d(c,a))})}N(Jo,"parseMatchPredicate");function Zo(n,_,e,t){if(n.length<2)throw new Error(`Wrong number of arguments to \`#${e}\` predicate. Expected at least 1. Got ${n.length-1}.`);if(n[1].type!=="capture")throw new Error(`First argument of \`#${e}\` predicate must be a capture. Got "${n[1].value}".`);let a=e==="any-of?",r=n[1].name,s=n.slice(2);if(!s.every(ja))throw new Error(`Arguments to \`#${e}\` predicate must be strings.".`);let o=s.map(l=>l.value);t[_].push(l=>{let m=[];for(let d of l)d.name===r&&m.push(d.node.text);return m.length===0?!a:m.every(d=>o.includes(d)===a)})}N(Zo,"parseAnyOfPredicate");function _l(n,_,e,t,a){if(n.length<2||n.length>3)throw new Error(`Wrong number of arguments to \`#${e}\` predicate. Expected 1 or 2. Got ${n.length-1}.`);if(!n.every(ja))throw new Error(`Arguments to \`#${e}\` predicate must be strings.".`);let r=e==="is?"?t:a;r[_]||(r[_]={}),r[_][n[1].value]=n[2]?.value??null}N(_l,"parseIsPredicate");function nl(n,_,e){if(n.length<2||n.length>3)throw new Error(`Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${n.length-1}.`);if(!n.every(ja))throw new Error('Arguments to `#set!` predicate must be strings.".');e[_]||(e[_]={}),e[_][n[1].value]=n[2]?.value??null}N(nl,"parseSetDirective");function el(n,_,e,t,a,r,s,o,l,m,d){if(_===Lf){let c=t[e];r.push({type:"capture",name:c})}else if(_===Cf)r.push({type:"string",value:a[e]});else if(r.length>0){if(r[0].type!=="string")throw new Error("Predicates must begin with a literal value");let c=r[0].value;switch(c){case"any-not-eq?":case"not-eq?":case"any-eq?":case"eq?":Ko(r,n,c,s);break;case"any-not-match?":case"not-match?":case"any-match?":case"match?":Jo(r,n,c,s);break;case"not-any-of?":case"any-of?":Zo(r,n,c,s);break;case"is?":case"is-not?":_l(r,n,c,m,d);break;case"set!":nl(r,n,l);break;default:o[n].push({operator:c,operands:r.slice(1)})}r.length=0}}N(el,"parsePattern");function za(n,_){return new TextEncoder().encodeInto(n,new Uint8Array(_)).read}N(za,"indexForByteOffset");var Go=Fe(n=>{v._ts_query_delete(n)}),Bh=class{static{N(this,"Query")}0=0;exceededMatchLimit;textPredicates;source;captureNames;captureQuantifiers;predicates;setProperties;assertedProperties;refutedProperties;matchLimit;constructor(n,_){let e=v.lengthBytesUTF8(_),t=v._malloc(e+1);v.stringToUTF8(_,t,e+1);let a=v._ts_query_new(n[0],t,e,k,k+G);if(!a){let b=v.getValue(k+G,"i32"),T=v.getValue(k,"i32"),y=v.UTF8ToString(t,T).length,S=_.slice(y,y+100).split(`
`)[0],h=S.match(Mf)?.[0]??"";switch(v._free(t),b){case mn.Syntax:throw new ht(mn.Syntax,{suffix:`${y}: '${S}'...`},y,0);case mn.NodeName:throw new ht(b,{word:h},y,h.length);case mn.FieldName:throw new ht(b,{word:h},y,h.length);case mn.CaptureName:throw new ht(b,{word:h},y,h.length);case mn.PatternStructure:throw new ht(b,{suffix:`${y}: '${S}'...`},y,0)}}let r=v._ts_query_string_count(a),s=v._ts_query_capture_count(a),o=v._ts_query_pattern_count(a),l=new Array(s),m=new Array(o),d=new Array(r);for(let b=0;b<s;b++){let T=v._ts_query_capture_name_for_id(a,b,k),y=v.getValue(k,"i32");l[b]=v.UTF8ToString(T,y)}for(let b=0;b<o;b++){let T=new Array(s);for(let y=0;y<s;y++){let S=v._ts_query_capture_quantifier_for_id(a,b,y);T[y]=S}m[b]=T}for(let b=0;b<r;b++){let T=v._ts_query_string_value_for_id(a,b,k),y=v.getValue(k,"i32");d[b]=v.UTF8ToString(T,y)}let c=new Array(o),f=new Array(o),u=new Array(o),w=new Array(o),p=new Array(o);for(let b=0;b<o;b++){let T=v._ts_query_predicates_for_pattern(a,b,k),y=v.getValue(k,"i32");w[b]=[],p[b]=[];let S=new Array,h=T;for(let A=0;A<y;A++){let E=v.getValue(h,"i32");h+=G;let g=v.getValue(h,"i32");h+=G,el(b,E,g,l,d,S,p,w,c,f,u)}Object.freeze(p[b]),Object.freeze(w[b]),Object.freeze(c[b]),Object.freeze(f[b]),Object.freeze(u[b])}v._free(t),this[0]=a,this.captureNames=l,this.captureQuantifiers=m,this.textPredicates=p,this.source=_,this.predicates=w,this.setProperties=c,this.assertedProperties=f,this.refutedProperties=u,this.exceededMatchLimit=!1,Go?.register(this,a,this)}delete(){Go?.unregister(this),v._ts_query_delete(this[0]),this[0]=0}matches(n,_={}){let e=_.startPosition??X_,t=_.endPosition??X_,a=_.startIndex??0,r=_.endIndex??0,s=_.startContainingPosition??X_,o=_.endContainingPosition??X_,l=_.startContainingIndex??0,m=_.endContainingIndex??0,d=_.matchLimit??4294967295,c=_.maxStartDepth??4294967295,f=_.progressCallback;if(typeof d!="number")throw new Error("Arguments must be numbers");if(this.matchLimit=d,r!==0&&a>r)throw new Error("`startIndex` cannot be greater than `endIndex`");if(t!==X_&&(e.row>t.row||e.row===t.row&&e.column>t.column))throw new Error("`startPosition` cannot be greater than `endPosition`");if(m!==0&&l>m)throw new Error("`startContainingIndex` cannot be greater than `endContainingIndex`");if(o!==X_&&(s.row>o.row||s.row===o.row&&s.column>o.column))throw new Error("`startContainingPosition` cannot be greater than `endContainingPosition`");f&&(v.currentQueryProgressCallback=f),q(n),v._ts_query_matches_wasm(this[0],n.tree[0],e.row,e.column,t.row,t.column,a,r,s.row,s.column,o.row,o.column,l,m,d,c);let u=v.getValue(k,"i32"),w=v.getValue(k+G,"i32"),p=v.getValue(k+2*G,"i32"),b=new Array(u);this.exceededMatchLimit=!!p;let T=0,y=w;for(let S=0;S<u;S++){let h=v.getValue(y,"i32");y+=G;let A=v.getValue(y,"i32");y+=G;let E=new Array(A);if(y=Wa(this,n.tree,y,h,E),this.textPredicates[h].every(g=>g(E))){b[T]={patternIndex:h,captures:E};let g=this.setProperties[h];b[T].setProperties=g;let x=this.assertedProperties[h];b[T].assertedProperties=x;let I=this.refutedProperties[h];b[T].refutedProperties=I,T++}}return b.length=T,v._free(w),v.currentQueryProgressCallback=null,b}captures(n,_={}){let e=_.startPosition??X_,t=_.endPosition??X_,a=_.startIndex??0,r=_.endIndex??0,s=_.startContainingPosition??X_,o=_.endContainingPosition??X_,l=_.startContainingIndex??0,m=_.endContainingIndex??0,d=_.matchLimit??4294967295,c=_.maxStartDepth??4294967295,f=_.progressCallback;if(typeof d!="number")throw new Error("Arguments must be numbers");if(this.matchLimit=d,r!==0&&a>r)throw new Error("`startIndex` cannot be greater than `endIndex`");if(t!==X_&&(e.row>t.row||e.row===t.row&&e.column>t.column))throw new Error("`startPosition` cannot be greater than `endPosition`");if(m!==0&&l>m)throw new Error("`startContainingIndex` cannot be greater than `endContainingIndex`");if(o!==X_&&(s.row>o.row||s.row===o.row&&s.column>o.column))throw new Error("`startContainingPosition` cannot be greater than `endContainingPosition`");f&&(v.currentQueryProgressCallback=f),q(n),v._ts_query_captures_wasm(this[0],n.tree[0],e.row,e.column,t.row,t.column,a,r,s.row,s.column,o.row,o.column,l,m,d,c);let u=v.getValue(k,"i32"),w=v.getValue(k+G,"i32"),p=v.getValue(k+2*G,"i32"),b=new Array;this.exceededMatchLimit=!!p;let T=new Array,y=w;for(let S=0;S<u;S++){let h=v.getValue(y,"i32");y+=G;let A=v.getValue(y,"i32");y+=G;let E=v.getValue(y,"i32");if(y+=G,T.length=A,y=Wa(this,n.tree,y,h,T),this.textPredicates[h].every(g=>g(T))){let g=T[E],x=this.setProperties[h];g.setProperties=x;let I=this.assertedProperties[h];g.assertedProperties=I;let R=this.refutedProperties[h];g.refutedProperties=R,b.push(g)}}return v._free(w),v.currentQueryProgressCallback=null,b}predicatesForPattern(n){return this.predicates[n]}disableCapture(n){let _=v.lengthBytesUTF8(n),e=v._malloc(_+1);v.stringToUTF8(n,e,_+1),v._ts_query_disable_capture(this[0],e,_),v._free(e)}disablePattern(n){if(n>=this.predicates.length)throw new Error(`Pattern index is ${n} but the pattern count is ${this.predicates.length}`);v._ts_query_disable_pattern(this[0],n)}didExceedMatchLimit(){return this.exceededMatchLimit}startIndexForPattern(n){if(n>=this.predicates.length)throw new Error(`Pattern index is ${n} but the pattern count is ${this.predicates.length}`);let _=v._ts_query_start_byte_for_pattern(this[0],n);return za(this.source,_)}endIndexForPattern(n){if(n>=this.predicates.length)throw new Error(`Pattern index is ${n} but the pattern count is ${this.predicates.length}`);let _=v._ts_query_end_byte_for_pattern(this[0],n);return za(this.source,_)}patternCount(){return v._ts_query_pattern_count(this[0])}captureIndexForName(n){return this.captureNames.indexOf(n)}isPatternRooted(n){return v._ts_query_is_pattern_rooted(this[0],n)===1}isPatternNonLocal(n){return v._ts_query_is_pattern_non_local(this[0],n)===1}isPatternGuaranteedAtStep(n){let _=v.lengthBytesUTF8(this.source.slice(0,n));return v._ts_query_is_pattern_guaranteed_at_step(this[0],_)===1}};var Pf,gt=n=>postMessage({status:n});async function Df(){gt("Loading Clang \xB7 29 MB on first use\u2026");let n=new URL("./",self.corelabBase||self.location.href);await Xa.init({locateFile:t=>new URL(t,n).href});let _=new Xa;_.setLanguage(await $a.load(new URL("cpp.wasm",n).href));let e=await Co("cpp",{baseUrl:n.href,std:"gnu++20",onProgress:t=>gt("Loading Clang \xB7 "+Math.round(t*100)+"%")});return{parser:_,compiler:e,baseUrl:n.href}}self.onmessage=async({data:{source:n,input:_,schedule:e,files:t,follow:a}})=>{try{let{parser:r,compiler:s,baseUrl:o}=await(Pf??=Df());if(t){postMessage(await go(o,t,gt,a||Object.values(t).some(u=>/#\s*include\s*[<"](thread|mutex)[>"]|\bstd::thread\b/.test(u))?{parser:r,token:"@CL"+crypto.getRandomValues(new Uint32Array(1))[0]+"@"}:null,e,_));return}gt("Compiling main.cpp\u2026");let l="@CL"+crypto.getRandomValues(new Uint32Array(1))[0]+"@";if(/#\s*include\s*[<"](thread|mutex)[>"]|\bstd::thread\b/.test(n)){let u=St(r,n,l,e),w=await s.run(u,_);if(w.errors.length)throw Error("Thread model \xB7 "+w.errors.join(`
`).slice(0,2800));postMessage({...It(w.output,l),exit:w.exitCode});return}let{code:m,points:d}=yt(r,n,l),c=await s.run(m,_);if(c.errors.length&&(gt("Checking original source\u2026"),c=await s.run(n,_),c.errors.length))throw Error(c.errors.join(`
`).slice(0,3500));let f=ie(c.output,l,d);postMessage({...f,exit:c.exitCode})}catch(r){postMessage({error:String(r.message||r).slice(0,3500)})}};
