/* qrcode-generator 1.4.4 (MIT) - local QR rendering, secrets never leave the browser */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,(function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1}))},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}((function(){return qrcode}));
//# sourceMappingURL=/sm/26b4b0d0b1e283d6b3ec9857ac597d7a60c76ac17be1ef4c965f03086de426bb.map
    let searchQuery = "";
    let adminPassword = sessionStorage.getItem(STORAGE_KEYS.adminPwd) || "";

    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");
    const tabsEl = document.getElementById("categoryTabs");
    const cardsEl = document.getElementById("cardsGrid");
    const searchInput = document.getElementById("searchInput");
    const engineSelect = document.getElementById("engineSelect");
    const searchForm = document.getElementById("searchForm");
    const toggleProbe = document.getElementById("toggleProbe");
    const probePanel = document.getElementById("probePanel");
    const sortModeBtn = document.getElementById("sortModeBtn");
    const resetStatsBtn = document.getElementById("resetStatsBtn");

    const adminBtn = document.getElementById("adminBtn");
    const adminModal = document.getElementById("adminModal");
    const closeAdminBtn = document.getElementById("closeAdminBtn");
    const adminStatus = document.getElementById("adminStatus");
    const loginBox = document.getElementById("loginBox");
    const editorBox = document.getElementById("editorBox");
    const adminPwdInput = document.getElementById("adminPwdInput");
    const loginBtn = document.getElementById("loginBtn");
    const configEditor = document.getElementById("configEditor");

    window.skyToast = function (msg, ok = true, dur = 3500) {
      let toast = document.getElementById("skyToast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "skyToast";
        toast.style.cssText = "position:fixed;top:24px;left:50%;transform:translateX(-50%) translateY(-16px);z-index:9999;padding:14px 28px;border-radius:16px;border:2px solid rgba(87,199,155,.95);background:rgba(20,30,45,.82);backdrop-filter:blur(14px);color:#fff;font-size:17px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.35);opacity:0;transition:all .35s;pointer-events:none;max-width:88vw;text-align:center";
        document.body.appendChild(toast);
      }
      toast.textContent = (ok ? "✓ " : "⚠ ") + msg;
      toast.style.background = ok ? "rgba(16,60,44,.88)" : "rgba(80,26,26,.9)";
      requestAnimationFrame(() => { toast.style.opacity = "1"; toast.style.transform = "translateX(-50%) translateY(0)"; });
      clearTimeout(toast._t);
      toast._t = setTimeout(() => { toast.style.opacity = "0"; toast.style.transform = "translateX(-50%) translateY(-16px)"; }, dur);
    };
    function setAdminTip(msg, ok = true) {
      adminStatus.innerHTML = '<span class="' + (ok ? "status-ok" : "status-err") + '">' + escapeHtml(msg) + "</span>";
      let toast = document.getElementById("skyToast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "skyToast";
        toast.style.cssText = "position:fixed;top:24px;left:50%;transform:translateX(-50%) translateY(-16px);z-index:9999;padding:14px 28px;border-radius:16px;border:2px solid rgba(87,199,155,.95);background:rgba(20,30,45,.82);backdrop-filter:blur(14px);color:#fff;font-size:17px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.35);opacity:0;transition:all .35s;pointer-events:none;max-width:88vw;text-align:center";
        document.body.appendChild(toast);
      }
      toast.textContent = (ok ? "✓ " : "⚠ ") + msg;
      toast.style.background = ok ? "rgba(16,60,44,.88)" : "rgba(80,26,26,.9)";
      requestAnimationFrame(() => { toast.style.opacity = "1"; toast.style.transform = "translateX(-50%) translateY(0)"; });
      clearTimeout(toast._t);
      toast._t = setTimeout(() => { toast.style.opacity = "0"; toast.style.transform = "translateX(-50%) translateY(-16px)"; }, 3200);
    }

    const THEMES = [
      { id: "moonlight", name: "月白清晖", icon: "🌙", swatch: "linear-gradient(135deg,#eef3fa,#a8c3e8)" },
      { id: "nebula", name: "星云幻境", icon: "🔮", swatch: "linear-gradient(135deg,#8b5cf6,#22d3ee)" },
      { id: "quantum", name: "量子深蓝", icon: "⚛", swatch: "linear-gradient(135deg,#0ea5e9,#020617)" },
      { id: "aurora", name: "极光边境", icon: "🌌", swatch: "linear-gradient(135deg,#10b981,#2dd4bf)" },
      { id: "ink", name: "宣纸淡墨", icon: "🖌", swatch: "linear-gradient(135deg,#f7f3ea,#b3402e)" },
      { id: "monet", name: "莫奈花园", icon: "🪷", swatch: "linear-gradient(135deg,#c4b5e8,#a8d8b9)" },
      { id: "ukiyo", name: "浮世绘", icon: "🌊", swatch: "linear-gradient(135deg,#1d2c4e,#d64533)" },
      { id: "mist", name: "雾青山水", icon: "🌫", swatch: "linear-gradient(135deg,#dfece5,#6fa08f)" },
      { id: "plain", name: "晨雾米白", icon: "🕊", swatch: "linear-gradient(135deg,#f6f3ee,#cbbfa8)" },
      { id: "dusk", name: "夜幕灰蓝", icon: "🌆", swatch: "linear-gradient(135deg,#475569,#141a24)" },
      { id: "dataglass", name: "数据星图", icon: "📊", swatch: "linear-gradient(135deg,#1f8a6d,#c96a1e 38%,#2f6fd0 68%,#c44d82)" },
      { id: "auto", name: "跟随系统", icon: "◑", swatch: "linear-gradient(135deg,#f2f5f9 50%,#070512 50%)" },
    ];
    const themeMenu = document.getElementById("themeMenu");

    function resolveTheme(id) {
      if (id !== "auto") return id;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "nebula" : "moonlight";
    }
    function currentTheme() {
      const pref = htmlEl.getAttribute("data-theme-pref") || htmlEl.getAttribute("data-theme");
      return THEMES.find((t) => t.id === pref) || THEMES.find((t) => t.id === "dataglass") || THEMES[0];
    }

    function renderThemeMenu() {
      const cur = currentTheme().id;
      themeMenu.innerHTML = "";
      THEMES.forEach((t) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "theme-option" + (t.id === cur ? " active" : "");
        btn.setAttribute("role", "menuitem");
        btn.innerHTML =
          '<span class="theme-swatch" style="background:' + t.swatch + '"></span>' +
          "<span>" + t.icon + " " + escapeHtml(t.name) + "</span>" +
          (t.id === cur ? '<span class="theme-check">✓</span>' : "");
        btn.addEventListener("click", () => {
          htmlEl.setAttribute("data-theme", resolveTheme(t.id));
          htmlEl.setAttribute("data-theme-pref", t.id);
          try { localStorage.setItem(STORAGE_KEYS.theme, t.id); } catch (e) {}
          if (window.skyToast) window.skyToast("皮肤：" + t.name);
          syncThemeButton();
          closeThemeMenu();
        });
        themeMenu.appendChild(btn);
      });
    }

    function closeThemeMenu() {
      themeMenu.classList.remove("open");
      themeToggle.setAttribute("aria-expanded", "false");
    }

    function syncThemeButton() {
      const cur = currentTheme();
      if (themeIcon) themeIcon.textContent = cur.icon;
      themeLabel.textContent = cur.name;
      renderThemeMenu();
    }

    function syncSortButton() {
      sortModeBtn.textContent = smartSort ? "常用排序：开" : "默认顺序";
      sortModeBtn.classList.toggle("active", smartSort);
    }

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (htmlEl.getAttribute("data-theme-pref") === "auto") {
        htmlEl.setAttribute("data-theme", resolveTheme("auto"));
      }
    });
    themeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = themeMenu.classList.toggle("open");
      themeToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (!themeMenu.contains(e.target)) closeThemeMenu();
    });
    document.addEventListener("keydown", (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
        return;
      }
      if (e.key === "Escape") {
        closeThemeMenu();
        if (document.activeElement === searchInput) {
          searchInput.value = "";
          searchQuery = "";
          renderCards();
          searchInput.blur();
        }
        return;
      }
      if (typing) return;
      if (e.key === "/") {
        e.preventDefault();
        searchInput.focus();
        return;
      }
      const tabKeys = ["全部", FAV_TAB, ...CONFIG.categories.filter((c) => c !== "全部")];
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= tabKeys.length) {
        activeCategory = tabKeys[n - 1];
        renderTabs();
        renderCards();
      }
    });

    sortModeBtn.addEventListener("click", () => {
      smartSort = !smartSort;
      saveJSON(STORAGE_KEYS.sortMode, smartSort);
      syncSortButton();
      renderCards();
    });

    resetStatsBtn.addEventListener("click", () => {
      clickMap = {};
      saveJSON(STORAGE_KEYS.clicks, clickMap);
      saveJSON("sky_glob_dock", []);
      renderCards();
    });

    function openAdmin() {
      adminModal.classList.add("open");
      if (adminPassword) {
        loginBox.style.display = "none";
        editorBox.style.display = "block";
        configEditor.value = JSON.stringify(CONFIG, null, 2);
      } else {
        loginBox.style.display = "block";
        editorBox.style.display = "none";
      }
    }

    adminBtn.addEventListener("click", openAdmin);
    closeAdminBtn.addEventListener("click", () => adminModal.classList.remove("open"));
    adminModal.addEventListener("click", (e) => { if (e.target === adminModal) adminModal.classList.remove("open"); });

    loginBtn.addEventListener("click", async () => {
      const pwd = adminPwdInput.value.trim();
      if (!pwd) return setAdminTip("请输入管理密码", false);
      const totp = document.getElementById("adminTotpInput").value.trim();
      const res = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { Authorization: "Bearer " + pwd, "x-totp-code": totp },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return setAdminTip(data.error || "校验失败", false);
      adminPassword = pwd;
      sessionStorage.setItem(STORAGE_KEYS.adminPwd, pwd);
      loginBox.style.display = "none";
      editorBox.style.display = "block";
      configEditor.value = JSON.stringify(CONFIG, null, 2);
      setAdminTip("已解锁后台");
    });

    const doLogout = () => {
      adminPassword = "";
      sessionStorage.removeItem(STORAGE_KEYS.adminPwd);
      loginBox.style.display = "block";
      editorBox.style.display = "none";
      setAdminTip("已退出登录");
    };
    document.getElementById("logoutBtn").addEventListener("click", doLogout);
    const logoutBtnTop = document.getElementById("logoutBtnTop");
    if (logoutBtnTop) logoutBtnTop.addEventListener("click", doLogout);

    document.getElementById("pushStarsBtn").addEventListener("click", async () => {
      const res = await fetch("/api/sync/stars", {
        method: "POST",
        headers: { "content-type": "application/json", Authorization: "Bearer " + adminPassword },
        body: JSON.stringify({ stars: Array.from(starredSet), clicks: clickMap }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return setAdminTip(data.error || "同步失败", false);
      setAdminTip("已推送 " + data.starsCount + " 个星标到 KV");
    });

    document.getElementById("pullStarsBtn").addEventListener("click", async () => {
      const res = await fetch("/api/state");
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.kvEnabled) return setAdminTip("未绑定 KV 或读取失败", false);
      starredSet = new Set(Array.isArray(data.stars) ? data.stars : []);
      clickMap = data.clicks && typeof data.clicks === "object" ? data.clicks : {};
      saveJSON(STORAGE_KEYS.stars, Array.from(starredSet));
      saveJSON(STORAGE_KEYS.clicks, clickMap);
      renderTabs();
      renderCards();
      setAdminTip("已从 KV 拉取 " + starredSet.size + " 个星标");
    });


    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(CONFIG, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "sky-glob-config.json";
      a.click();
      URL.revokeObjectURL(a.href);
      setAdminTip("已导出配置 JSON");
    });

    const importFile = document.getElementById("importFile");
    document.getElementById("importBtn").addEventListener("click", () => importFile.click());
    function renderCatList() {
      const box = document.getElementById("catList");
      if (!box) return;
      let parsed;
      try { parsed = JSON.parse(configEditor.value); } catch (e) { box.innerHTML = ""; return; }
      box.innerHTML = "";
      (parsed.categories || []).forEach((cat) => {
        const n = parsed.links.filter((l) => l.category === cat).length;
        const row = document.createElement("div");
        row.className = "form-row";
        const input = document.createElement("input");
        input.className = "field"; input.value = cat; input.style.maxWidth = "220px";
        const langNow = document.body.getAttribute("data-lang");
        if (langNow && langNow !== "zh" && window.__SKY_DICT__) {
          const hit = window.__SKY_DICT__.find((p) => p[0] === cat);
          if (hit) { input.value = hit[1]; input.dataset.orig = cat; }
        }
        const count = document.createElement("span"); count.textContent = n + " 个";
        const renameBtn = document.createElement("button");
        renameBtn.className = "mini-btn"; renameBtn.type = "button"; renameBtn.textContent = "修改";
        renameBtn.addEventListener("click", () => {
          const name = (input.dataset.orig && input.value.trim() !== input.value ? input.value.trim() : input.value.trim());
          if (!name || name === cat) return;
          const p = JSON.parse(configEditor.value);
          p.categories = p.categories.map((c) => c === cat ? name : c);
          p.links.forEach((l) => { if (l.category === cat) l.category = name; });
          configEditor.value = JSON.stringify(p, null, 2);
          renderCatList();
          setAdminTip("分类已改名为「" + name + "」，点击「保存到 KV」生效");
        });
        const delBtn = document.createElement("button");
        delBtn.className = "mini-btn"; delBtn.type = "button"; delBtn.textContent = "删除";
        delBtn.addEventListener("click", () => {
          const p = JSON.parse(configEditor.value);
          p.categories = p.categories.filter((c) => c !== cat);
          p.links.forEach((l) => { if (l.category === cat) l.category = "星藏"; });
          if (!p.categories.includes("星藏")) p.categories.push("星藏");
          configEditor.value = JSON.stringify(p, null, 2);
          renderCatList();
          setAdminTip("分类「" + cat + "」已删除，站点移入星藏，点击「保存到 KV」生效");
        });
        row.append(input, renameBtn, delBtn, count);
        box.appendChild(row);
      });
    }
    const addCatBtn = document.getElementById("addCatBtn");
    if (addCatBtn) addCatBtn.addEventListener("click", () => {
      const name = document.getElementById("newCatInput").value.trim();
      if (!name) return;
      const p = JSON.parse(configEditor.value);
      if (!p.categories.includes(name)) p.categories.push(name);
      configEditor.value = JSON.stringify(p, null, 2);
      document.getElementById("newCatInput").value = "";
      renderCatList();
      setAdminTip("分类「" + name + "」已添加，点击「保存到 KV」生效");
    });
    configEditor.addEventListener("change", renderCatList);
    setInterval(() => { if (document.getElementById("catList") && !document.getElementById("catList").children.length) renderCatList(); }, 2000);
    const clearImportBtn = document.getElementById("clearImportBtn");
    if (clearImportBtn) clearImportBtn.addEventListener("click", () => {
      try {
        const parsed = JSON.parse(configEditor.value);
        const before = parsed.links.length;
        parsed.links = parsed.links.filter((l) => l.badge !== "IMP" && l.category !== "星藏" && l.category !== "导入书签" && l.category !== "我的收藏");
        configEditor.value = JSON.stringify(parsed, null, 2);
        setAdminTip("已删除 " + (before - parsed.links.length) + " 个导入书签，点击「保存到 KV」生效");
      } catch (e) { setAdminTip("删除失败：编辑器内容不是有效 JSON", false); }
    });
    function autoCategory(url, title) {
      const t = (url + " " + title).toLowerCase();
      const rules = [
        ["AI 与开发", /github|gitlab|stackoverflow|openai|chatgpt|claude|huggingface|kaggle|leetcode|juejin|csdn|v2ex|hacker|dev\.|api\.|docs\./],
        ["云与域名", /cloudflare|aws|amazon|azure|google cloud|gcp|vultr|digitalocean|linode|oracle|aliyun|tencent|域名|domain|namecheap|porkbun/],
        ["网络与代理", /vpn|proxy|机场|节点|vless|trojan|shadowsocks|clash|sing-box|nezha|探针|ping|ip\./],
        ["创作与灵感", /youtube|bilibili|twitter|x\.com|instagram|tiktok|douyin|小红书|知乎|weibo|figma|dribbble|behance|unsplash/],
        ["实用工具", /tool|工具|convert|json|regex|qr|password|translate|翻译|地图|map|weather|天气/],
      ];
      for (const [cat, re] of rules) if (re.test(t)) return cat;
      return "星藏";
    }
    importFile.addEventListener("change", async () => {
      const file = importFile.files[0];
      if (!file) return;
      const text = await file.text();
      try {
        const parsed = JSON.parse(configEditor.value);
        let added = 0;
        if (file.name.toLowerCase().endsWith(".json")) {
          const data = JSON.parse(text);
          const links = Array.isArray(data) ? data : data.links;
          if (!Array.isArray(links)) throw new Error("bad json");
          links.forEach((l) => {
            if (l && l.url && !parsed.links.some((x) => x.url === l.url)) {
              parsed.links.push({
                title: l.title || l.url, desc: l.desc || "导入的站点", url: l.url,
                category: l.category || "星藏", badge: (l.badge || "NEW").slice(0, 5).toUpperCase(),
                accent: l.accent || "#6366f1",
              });
              if (!parsed.categories.includes(l.category || "星藏")) parsed.categories.push(l.category || "星藏");
              added++;
            }
          });
        } else {
          // Chrome 书签 HTML：<A HREF="..." ...>标题</A>
          const re = /<A\s+[^>]*HREF="([^"]+)"[^>]*>([^<]*)<\/A>/gi;
          let m;
          while ((m = re.exec(text)) !== null) {
            const url = m[1];
            if (!/^https?:\/\//.test(url)) continue;
            if (parsed.links.some((x) => x.url === url)) continue;
            const title = (m[2] || url).trim().slice(0, 60);
            const cat = autoCategory(url, title);
            parsed.links.push({
              title, desc: "从浏览器书签导入", url,
              category: cat, badge: "IMP", accent: "#6366f1",
            });
            if (!parsed.categories.includes(cat)) parsed.categories.push(cat);
            added++;
          }

        }
        configEditor.value = JSON.stringify(parsed, null, 2);
        setAdminTip("已导入 " + added + " 个新站点到编辑器，点击「保存到 KV」生效");
      } catch (e) {
        setAdminTip("导入失败：文件格式不正确", false);
      }
      importFile.value = "";
    });

    document.getElementById("healthBtn").addEventListener("click", async () => {
      setAdminTip("正在巡检全部站点…");
      const res = await fetch("/api/admin/health-check", {
        method: "POST",
        headers: { Authorization: "Bearer " + adminPassword },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return setAdminTip(data.error || "巡检失败", false);
      setAdminTip("巡检完成：" + data.total + " 个站点，" + data.bad + " 个异常（刷新页面看红点）");
    });

    document.getElementById("restoreBackupBtn").addEventListener("click", async () => {
      const res = await fetch("/api/admin/restore-backup", {
        method: "POST",
        headers: { Authorization: "Bearer " + adminPassword },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return setAdminTip(data.error || "恢复失败", false);
      CONFIG = data.config;
      configEditor.value = JSON.stringify(CONFIG, null, 2);
      renderTabs();
      renderCards();
      setAdminTip("已恢复备份（备份于 " + data.savedAt + "）");
    });


    function showExtra(text, title) {
      var overlay = document.createElement("div");
      overlay.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(5,10,18,.66);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px";
      var box = document.createElement("div");
      box.style.cssText = "width:min(640px,94vw);max-height:86vh;overflow:auto;border-radius:22px;padding:26px;background:linear-gradient(160deg,#16233a,#0d1626);border:1px solid rgba(212,175,55,.35);color:#eef2f8;box-shadow:0 30px 80px rgba(0,0,0,.5);white-space:pre-wrap;word-break:break-all;line-height:1.8";
      box.textContent = text;
      var head = document.createElement("div");
      head.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;white-space:normal";
      head.innerHTML = '<h2 style="margin:0;font-size:20px">' + (title || "详情") + '</h2>';
      var close = document.createElement("button");
      close.textContent = "关闭 ✕";
      close.style.cssText = "border:0;background:rgba(255,255,255,.1);color:#fff;border-radius:10px;padding:6px 14px;cursor:pointer";
      close.addEventListener("click", () => overlay.remove());
      head.appendChild(close);
      box.prepend(head);
      overlay.appendChild(box);
      overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });
      document.body.appendChild(overlay);
    }
    async function saveSettings(extra) {
      const body = {
        tgToken: document.getElementById("tgTokenInput").value.trim(),
        tgChatId: document.getElementById("tgChatInput").value.trim(),
        ...(document.getElementById("sponsorTitleInput").dataset.loaded ? {
          sponsorTitle: document.getElementById("sponsorTitleInput").value.trim(),
          sponsorText: document.getElementById("sponsorTextInput").value.trim(),
          sponsorUrl: document.getElementById("sponsorUrlInput").value.trim(),
          affiliate: {
            vultr: document.getElementById("affVultrInput").value.trim(),
            racknerd: document.getElementById("affRacknerdInput").value.trim(),
            namecheap: document.getElementById("affNamecheapInput").value.trim(),
            bandwagon: document.getElementById("affBwgInput").value.trim(),
          },
        } : {}),
        ...extra,
      };
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "content-type": "application/json", Authorization: "Bearer " + adminPassword },
        body: JSON.stringify(body),
      });
      return { res, data: await res.json().catch(() => ({})) };
    }
    document.getElementById("saveSettingsBtn").addEventListener("click", async () => {
      const { res, data } = await saveSettings({});
      setAdminTip(res.ok && data.ok ? "设置已保存" : data.error || "保存失败", Boolean(res.ok && data.ok));
    });
    document.getElementById("testTgBtn").addEventListener("click", async () => {
      const { res, data } = await saveSettings({ testTelegram: true });
      setAdminTip(data.telegramSent ? "Telegram 测试消息已发送" : "发送失败，检查 Token / Chat ID", Boolean(data.telegramSent));
    });
    document.getElementById("genTotpBtn").addEventListener("click", () => {
      const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      let secret = "";
      bytes.forEach((b) => { secret += alphabet[b % 32]; });
      document.getElementById("totpSecretInput").value = secret;
      var uri = "otpauth://totp/SkyGlob%3Aadmin?secret=" + secret + "&issuer=SkyGlob&digits=6&period=30";
      var el = document.getElementById("adminExtra");
      el.style.display = "block";
      try {
        var qr = qrcode(0, "M");
        qr.addData(uri);
        qr.make();
        var n = qr.getModuleCount(), cell = 8, margin = 4, size = (n + margin * 2) * cell;
        var canvas = document.createElement("canvas");
        canvas.width = size; canvas.height = size;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = "#000000";
        for (var r = 0; r < n; r++) for (var c = 0; c < n; c++)
          if (qr.isDark(r, c)) ctx.fillRect((c + margin) * cell, (r + margin) * cell, cell, cell);
        el.innerHTML = "<img alt=\"TOTP QR\" style=\"width:264px;height:264px;border-radius:12px;image-rendering:pixelated;\" src=\"" + canvas.toDataURL("image/png") + "\">" +
          "<div style=\"margin-top:10px;\">用验证器 App（Google Authenticator / 1Password 等）扫码添加，然后输入 App 显示的 6 位验证码，点「启用二步验证」。<br>无法扫码时手动输入密钥：" + secret + "</div>";
      } catch (e) {
        showExtra("把密钥填入验证器 App，或手动添加账户：\n" + uri + "\n然后输入 App 显示的 6 位验证码，点「启用二步验证」。");
      }
    });
    document.getElementById("enableTotpBtn").addEventListener("click", async () => {
      const { res, data } = await saveSettings({
        totpSecret: document.getElementById("totpSecretInput").value.trim(),
        totpCode: document.getElementById("totpCodeInput").value.trim(),
      });
      setAdminTip(res.ok && data.ok ? "二步验证已启用，下次登录需填验证码" : data.error || "启用失败", Boolean(res.ok && data.ok));
    });
    document.getElementById("disableTotpBtn").addEventListener("click", async () => {
      const { res, data } = await saveSettings({ totpSecret: null });
      setAdminTip(res.ok && data.ok ? "二步验证已停用" : data.error || "停用失败", Boolean(res.ok && data.ok));
    });
    document.getElementById("versionsBtn").addEventListener("click", async () => {
      const res = await fetch("/api/admin/versions", { headers: { Authorization: "Bearer " + adminPassword } });
      const data = await res.json().catch(() => ({}));
      if (!data.ok) return setAdminTip(data.error || "读取失败", false);
      if (!data.versions.length) return showExtra("暂无历史版本（保存或重置配置后自动生成）");
      showExtra(data.versions.map((v) => "#" + v.index + "  " + v.savedAt + "  " + v.links + " 个站点").join("\n") +
        "\n\n恢复：在控制台执行 restoreVersion(编号)，或用「恢复上一份备份」恢复最近一份。");
      window.restoreVersion = async (index) => {
        const r = await fetch("/api/admin/versions/restore", {
          method: "POST",
          headers: { "content-type": "application/json", Authorization: "Bearer " + adminPassword },
          body: JSON.stringify({ index }),
        });
        const d = await r.json().catch(() => ({}));
        if (d.ok) { CONFIG = d.config; configEditor.value = JSON.stringify(CONFIG, null, 2); renderTabs(); renderCards(); }
        setAdminTip(d.ok ? "已恢复版本 #" + index : d.error || "恢复失败", Boolean(d.ok));
      };
    });
    document.getElementById("loginLogBtn").addEventListener("click", async () => {
      const res = await fetch("/api/admin/login-log", { headers: { Authorization: "Bearer " + adminPassword } });
      const data = await res.json().catch(() => ({}));
      if (!data.ok) return setAdminTip(data.error || "读取失败", false);
      showExtra(data.log.length
        ? data.log.map((x) => (x.ok ? "✅" : "❌") + " " + x.at + "  " + x.ip).join("\n")
        : "暂无登录记录");
    });
    document.getElementById("statsBtn").addEventListener("click", async () => {
      try {
        const res = await fetch("/api/admin/stats", { headers: { Authorization: "Bearer " + adminPassword } });
        const data = await res.json();
        if (!data.ok) return setAdminTip("读取失败", false);
        var uvMap = {};
        if (data.analytics) data.analytics.uv.forEach((r) => { uvMap[r.day] = r.n; });
        var maxPv = Math.max(1, ...data.days.map((d) => d.pv));
        var bar = (label, n, max) => '<div style="display:flex;align-items:center;gap:10px;margin:6px 0"><span style="width:130px;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + label + '</span><div style="flex:1;height:14px;border-radius:7px;background:rgba(255,255,255,.08)"><div style="height:100%;border-radius:7px;background:linear-gradient(90deg,#d4af37,#f0d98c);width:' + Math.round(n / max * 100) + '%"></div></div><b style="width:56px;text-align:right">' + n + '</b></div>';
        var sec = (title, rows, key) => {
          if (!rows || !rows.length) return "";
          var max = Math.max(1, ...rows.map((r) => r.n !== undefined ? r.n : r.pv));
          return '<h3 style="margin:20px 0 8px;color:#d4af37;font-size:15px">' + title + '</h3>' + rows.slice(0, 10).map((r) => bar(r[key], r.n !== undefined ? r.n : r.pv, max)).join("");
        };
        var today = data.days[data.days.length - 1] || { pv: 0, date: "" };
        var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0 6px">'
          + '<div style="padding:16px;border-radius:16px;background:linear-gradient(145deg,rgba(212,175,55,.18),rgba(255,255,255,.03));text-align:center"><div style="font-size:32px;font-weight:700;color:#d4af37">' + today.pv + '</div><div style="font-size:12px;opacity:.75">今日 PV</div></div>'
          + '<div style="padding:16px;border-radius:16px;background:linear-gradient(145deg,rgba(212,175,55,.18),rgba(255,255,255,.03));text-align:center"><div style="font-size:32px;font-weight:700;color:#d4af37">' + (uvMap[today.date] || 0) + '</div><div style="font-size:12px;opacity:.75">今日 UV</div></div></div>'
          + '<h3 style="margin:16px 0 8px;color:#d4af37;font-size:15px">最近 7 天 PV</h3>'
          + data.days.map((d) => bar(d.date.slice(5), d.pv, maxPv)).join("");
        if (data.analytics) {
          html += sec("来源（7天）", data.analytics.sources, "val")
            + sec("国家/地区（7天）", data.analytics.countries, "val")
            + sec("设备（7天）", data.analytics.devices, "val")
            + sec("热门页面（7天）", data.analytics.topPaths, "path")
            + sec("访客 IP（脱敏，7天）", data.analytics.ips, "val")
            + sec("客户端（7天）", data.analytics.clients, "val")
            + sec("访问时段（北京时间，7天）", data.analytics.hours, "val");
        }
        var overlay = document.createElement("div");
        overlay.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(5,10,18,.66);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px";
        overlay.innerHTML = '<div style="width:min(640px,94vw);max-height:86vh;overflow:auto;border-radius:22px;padding:26px;background:linear-gradient(160deg,#16233a,#0d1626);border:1px solid rgba(212,175,55,.35);color:#eef2f8;box-shadow:0 30px 80px rgba(0,0,0,.5)"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-size:20px">📊 使用统计</h2><button id="statsClose" style="border:0;background:rgba(255,255,255,.1);color:#fff;border-radius:10px;padding:6px 14px;cursor:pointer">关闭 ✕</button></div>' + html + '</div>';
        document.body.appendChild(overlay);
        overlay.addEventListener("click", (e) => { if (e.target === overlay || e.target.id === "statsClose") overlay.remove(); });
      } catch (e) { setAdminTip("读取失败", false); }
    });

    document.getElementById("addLinkBtn").addEventListener("click", () => {
      try {
        const parsed = JSON.parse(configEditor.value);
        const title = document.getElementById("newTitle").value.trim();
        const url = document.getElementById("newUrl").value.trim();
        const desc = document.getElementById("newDesc").value.trim() || "常用站点入口";
        const cat = document.getElementById("newCat").value.trim() || (parsed.categories[1] || "AI 与开发");
        const badge = document.getElementById("newBadge").value.trim() || "NEW";
        if (!title || !url) return setAdminTip("请填写站点名称和 URL", false);
        if (parsed.links.some((l) => l.url === url)) return setAdminTip("这个 URL 已经在列表里了", false);
        if (!parsed.categories.includes(cat)) parsed.categories.push(cat);
        parsed.links.unshift({ title, desc, url, category: cat, badge: badge.slice(0, 5).toUpperCase(), accent: "#6366f1" });
        configEditor.value = JSON.stringify(parsed, null, 2);
        setAdminTip("已插入编辑器顶部，点击「保存到 KV」生效");
      } catch (e) {
        setAdminTip("JSON 格式有误", false);
      }
    });

    document.getElementById("saveConfigBtn").addEventListener("click", async () => {
      let parsed;
      try { parsed = JSON.parse(configEditor.value); } catch (e) { return setAdminTip("JSON 解析失败", false); }
      const res = await fetch("/api/admin/config", {
        method: "POST",
        headers: { "content-type": "application/json", Authorization: "Bearer " + adminPassword },
        body: JSON.stringify(parsed),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return setAdminTip(data.error || "保存失败", false);
      CONFIG = parsed;
      renderTabs();
      renderCards();
      setAdminTip("已保存至 KV（" + data.updatedAt + "）");
    });

    document.getElementById("resetConfigBtn").addEventListener("click", async () => {
      const res = await fetch("/api/admin/reset", {
        method: "POST",
        headers: { Authorization: "Bearer " + adminPassword },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return setAdminTip(data.error || "重置失败", false);
      CONFIG = data.config;
      configEditor.value = JSON.stringify(CONFIG, null, 2);
      renderTabs();
      renderCards();
      setAdminTip("已恢复默认配置");
    });

    syncThemeButton();
    syncSortButton();
    engineSelect.value = (() => { try { return localStorage.getItem("sky_glob_engine") || "site"; } catch (e) { return "site"; } })();
    if (engineSelect.value === "site") searchInput.placeholder = sitePlaceholder();

    function syncStats() {
      const linksEl = document.getElementById("statLinks");
      const catsEl = document.getElementById("statCats");
      if (linksEl) linksEl.textContent = CONFIG.links.length;
      if (catsEl) catsEl.textContent = CONFIG.categories.filter((c) => c !== "全部").length;
    }

    function renderTabs() {
      syncStats();
      tabsEl.innerHTML = "";
      const allCats = ["全部", FAV_TAB, ...CONFIG.categories.filter((c) => c !== "全部")];
      allCats.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab" + (cat === activeCategory ? " active" : "");
        const count = cat === "全部"
          ? CONFIG.links.length
          : cat === FAV_TAB
            ? starredSet.size
            : CONFIG.links.filter((l) => l.category === cat).length;
        const label = cat === FAV_TAB ? "★ 收藏" : cat;
        btn.innerHTML = "<span>" + escapeHtml(label) + '</span><span class="tab-count">' + count + "</span>";
        btn.addEventListener("click", () => {
          activeCategory = cat;
          document.body.classList.toggle("cat-focus", cat !== "全部");
          renderTabs();
          renderCards();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        tabsEl.appendChild(btn);
      });
    }

    function toggleStar(url, e) {
      e.preventDefault();
      e.stopPropagation();
      if (starredSet.has(url)) starredSet.delete(url);
      else starredSet.add(url);
      saveJSON(STORAGE_KEYS.stars, Array.from(starredSet));
      renderTabs();
      renderCards();
      if (adminPassword && CLOUD.kvEnabled) {
        fetch("/api/sync/stars", {
          method: "POST",
          headers: { "content-type": "application/json", Authorization: "Bearer " + adminPassword },
          body: JSON.stringify({ stars: Array.from(starredSet), clicks: clickMap }),
        }).catch(() => {});
      }
    }


    let syncTimer = null;
    function scheduleAutoSync() {
      if (!adminPassword) return;
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => {
        fetch("/api/sync/stars", {
          method: "POST",
          headers: { "content-type": "application/json", Authorization: "Bearer " + adminPassword },
          body: JSON.stringify({
            stars: Array.from(starredSet), clicks: clickMap,
            recent: loadJSON(STORAGE_KEYS.recent, []),
            order: CONFIG.links.map((l) => l.url),
          }),
        }).catch(() => {});
      }, 1500);
    }
    async function pullAutoSync() {
      if (!adminPassword) return;
      try {
        const res = await fetch("/api/state");
        const data = await res.json();
        if (!data.kvEnabled) return;
        (data.stars || []).forEach((u) => starredSet.add(u));
        Object.entries(data.clicks || {}).forEach(([u, n]) => {
          clickMap[u] = Math.max(clickMap[u] || 0, n || 0);
        });
        const recent = loadJSON(STORAGE_KEYS.recent, []);
        (data.syncRecent || []).forEach((u) => { if (!recent.includes(u)) recent.push(u); });
        saveJSON(STORAGE_KEYS.recent, recent.slice(0, 8));
        saveJSON(STORAGE_KEYS.stars, Array.from(starredSet));
        saveJSON(STORAGE_KEYS.clicks, clickMap);
        renderTabs();
        renderCards();
      } catch (e) {}
    }

    function recordClick(url) {
      clickMap[url] = (clickMap[url] || 0) + 1;
      saveJSON(STORAGE_KEYS.clicks, clickMap);
      // 常用直达队列：用得多的自动追加到队尾，最多 6 个，满了覆盖最前面的
      if (clickMap[url] >= 10) {
        let dock = loadJSON("sky_glob_dock", []);
        if (!Array.isArray(dock)) dock = [];
        dock = dock.filter((u) => u !== url);
        dock.push(url);
        while (dock.length > 6) dock.shift();
        saveJSON("sky_glob_dock", dock);
      }
      const recent = loadJSON(STORAGE_KEYS.recent, []).filter((u) => u !== url);
      recent.unshift(url);
      saveJSON(STORAGE_KEYS.recent, recent.slice(0, 8));
      scheduleAutoSync();
    }

    function buildCard(item, order) {
      const isStarred = starredSet.has(item.url);
      const a = document.createElement("a");
      a.className = "card" + (isStarred ? " is-starred" : "");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.setProperty("--accent", escapeAttr(item.accent || "#6366f1"));
      a.style.setProperty("--d", Math.min(order, 14) * 35 + "ms");
      a.addEventListener("click", () => {
        recordClick(item.url);
        if (smartSort) setTimeout(renderCards, 120);
      });
      let domain = item.url;
      try { domain = new URL(item.url).hostname; } catch (e) {}
      const health = CLOUD.health && CLOUD.health.results ? CLOUD.health.results[item.url] : null;
      const unhealthy = health && !health.ok;
      const healthMs = !health ? "" : unhealthy
        ? '<span class="card-ms bad" title="巡检异常">异常</span>'
        : (health.ms != null ? '<span class="card-ms" title="巡检响应耗时">⚡' + health.ms + 'ms</span>' : "");
      if (unhealthy) a.title = "巡检异常（状态 " + health.status + "，检查于 " + (CLOUD.health.checkedAt || "") + "）";
      a.draggable = true;
      a.addEventListener("dragstart", (e) => {
        a.classList.add("dragging");
        e.dataTransfer.setData("text/plain", item.url);
        e.dataTransfer.effectAllowed = "move";
      });
      a.addEventListener("dragend", () => a.classList.remove("dragging"));
      a.addEventListener("dragover", (e) => { e.preventDefault(); a.classList.add("drag-over"); });
      a.addEventListener("dragleave", () => a.classList.remove("drag-over"));
      a.addEventListener("drop", (e) => {
        e.preventDefault();
        a.classList.remove("drag-over");
        const fromUrl = e.dataTransfer.getData("text/plain");
        if (!fromUrl || fromUrl === item.url) return;
        const fromIdx = CONFIG.links.findIndex((l) => l.url === fromUrl);
        const toIdx = CONFIG.links.findIndex((l) => l.url === item.url);
        if (fromIdx < 0 || toIdx < 0) return;
        const moved = CONFIG.links.splice(fromIdx, 1)[0];
        CONFIG.links.splice(toIdx, 0, moved);
        saveJSON(STORAGE_KEYS.order, CONFIG.links.map((l) => l.url));
        renderCards();
      });
      a.innerHTML =
        '<div class="card-top">' +
          '<span class="card-icon" style="background:' + escapeAttr(item.accent || "#6366f1") + '">' + escapeHtml(item.badge || "LINK") +
            '<img class="card-favicon" loading="lazy" alt="" src="https://icons.duckduckgo.com/ip3/' + escapeAttr(domain) + '.ico" onerror="this.remove()" />' +
          "</span>" +
          '<div class="card-top-right">' +
            (unhealthy ? '<span class="health-dot" title="巡检异常"></span>' : "") +
            '<span class="card-cat">' + escapeHtml(item.category) + "</span>" +
            '<button class="star-btn ' + (isStarred ? "active" : "") + '" type="button" title="' + (isStarred ? "取消收藏" : "星标置顶") + '" aria-label="' + (isStarred ? "取消收藏" : "星标置顶") + '">' + (isStarred ? "★" : "☆") + "</button>" +
          "</div>" +
        "</div>" +
        '<div class="card-title">' + escapeHtml(item.title) + "</div>" +
        '<p class="card-desc">' + escapeHtml(item.desc) + "</p>" +
        '<div class="card-foot"><span class="card-domain">' + escapeHtml(domain) + '</span>' + healthMs + '<span class="card-arrow" aria-hidden="true">↗</span></div>';
      a.querySelector(".star-btn").addEventListener("click", (e) => toggleStar(item.url, e));
      return a;
    }


    const PINYIN = {"净":"j","原":"y","口":"k","名":"m","图":"t","域":"y","床":"c","度":"d","建":"j","换":"h","探":"t","板":"b","查":"c","检":"j","端":"d","纯":"c","自":"z","订":"d","转":"z","针":"z","阅":"y","面":"m","云":"y","服":"f","务":"w","器":"q","网":"w","站":"z","导":"d","航":"h","工":"g","具":"j","开":"k","发":"f","创":"c","作":"z","灵":"l","感":"g","实":"s","用":"y","类":"l","别":"b","收":"s","藏":"c","最":"z","近":"j","访":"f","问":"w","管":"g","理":"l","设":"s","置":"z","安":"a","全":"q","监":"j","控":"k","节":"j","点":"d","代":"d","理":"l","邮":"y","箱":"x","文":"w","件":"j","图":"t","片":"p","视":"s","频":"p","音":"y","乐":"l","新":"x","闻":"w","天":"t","气":"q","地":"d","图":"t","购":"g","物":"w","银":"y","行":"h","支":"z","付":"f","学":"x","习":"x","翻":"f","译":"y","搜":"s","索":"s","浏":"l","览":"l","下":"x","载":"z","上":"s","传":"c","分":"f","享":"x","备":"b","份":"f","数":"s","据":"j","库":"k","码":"m","编":"b","辑":"j","测":"c","试":"s","部":"b","署":"s","维":"w","护":"h"};
    function pinyinInitials(text) {
      return Array.from(text).map((ch) => PINYIN[ch] || ch.toLowerCase()).join("");
    }
    function fuzzyMatch(q, text) {
      let i = 0;
      for (const ch of text) { if (ch === q[i]) i++; if (i === q.length) return true; }
      return i === q.length;
    }
    function matchItem(item, q) {
      if (!q) return true;
      const hay = (item.title + " " + item.desc + " " + item.category + " " + item.url).toLowerCase();
      if (hay.includes(q)) return true;
      if (/^[a-z0-9]+$/.test(q)) {
        if (pinyinInitials(item.title).includes(q)) return true;
        if (q.length >= 3 && fuzzyMatch(q, item.title.toLowerCase().replace(/[^a-z0-9]/g, ""))) return true;
      }
      return false;
    }

    function isSiteSearch() { return engineSelect && engineSelect.value === "site"; }
    function sitePlaceholder() {
      let lang = "zh";
      try { lang = localStorage.getItem("sky_glob_lang") || "en"; } catch (e) {}
      const zh = "搜索站内 " + CONFIG.links.length + " 个站点（名称 / 描述 / 拼音首字母）";
      searchInput.setAttribute("data-i18n-ph", zh);
      return lang === "zh" ? zh : "Search " + CONFIG.links.length + " sites here (name / description / pinyin initials)";
    }

    function renderCards() {
      const q = searchQuery.trim().toLowerCase();
      const indexed = CONFIG.links.map((item, idx) => ({ item, idx }));
      const filtered = indexed.filter(({ item }) => {
        const isStarred = starredSet.has(item.url);
        const matchCat = (isSiteSearch() && q) || activeCategory === "全部" || (activeCategory === FAV_TAB ? isStarred : item.category === activeCategory);
        const matchText = matchItem(item, q);
        return matchCat && matchText;
      });

      filtered.sort((a, b) => {
        const starA = starredSet.has(a.item.url) ? 1 : 0;
        const starB = starredSet.has(b.item.url) ? 1 : 0;
        if (starA !== starB) return starB - starA;
        if (smartSort) {
          const clickA = clickMap[a.item.url] || 0;
          const clickB = clickMap[b.item.url] || 0;
          if (clickA !== clickB) return clickB - clickA;
        }
        return a.idx - b.idx;
      });

      cardsEl.innerHTML = "";
      if (!filtered.length) {
        const msg = isSiteSearch() && q ? "站内没有匹配的站点，换个关键词，或切到 Google 搜网页。" : activeCategory === FAV_TAB ? "还没有星标收藏站点，点击卡片右上角 ☆ 即可置顶。" : "没有匹配的书签，按 Enter 可直接搜索网页。";
        cardsEl.innerHTML = '<div class="empty-state">' + msg + "</div>";
        return;
      }

      const grouped = activeCategory === "全部" && !q;
      const groups = grouped
        ? CONFIG.categories.filter((c) => c !== "全部")
            .map((cat) => ({ title: cat, items: filtered.filter(({ item }) => item.category === cat) }))
            .filter((g) => g.items.length)
        : [{
            title: q ? "搜索结果" : activeCategory === FAV_TAB ? "★ 我的收藏" : activeCategory,
            items: filtered,
          }];

      if (grouped) {
        const recentUrls = loadJSON(STORAGE_KEYS.recent, []);
        const recentItems = recentUrls
          .map((u) => CONFIG.links.find((l) => l.url === u))
          .filter(Boolean)
          .slice(0, 8);
        if (recentItems.length) {
          const head = document.createElement("div");
          head.className = "group-head";
          head.innerHTML =
            '<span class="group-title">🕘 最近访问</span>' +
            '<span class="group-count">' + recentItems.length + " 个站点</span>" +
            '<span class="group-line"></span>';
          cardsEl.appendChild(head);
          const row = document.createElement("div");
          row.className = "recent-row";
          recentItems.forEach((item) => {
            let domain = item.url;
            try { domain = new URL(item.url).hostname; } catch (e) {}
            const chip = document.createElement("a");
            chip.className = "recent-chip";
            chip.href = item.url;
            chip.target = "_blank";
            chip.rel = "noopener noreferrer";
            chip.innerHTML =
              '<img loading="lazy" alt="" src="https://icons.duckduckgo.com/ip3/' + escapeAttr(domain) + '.ico" onerror="this.remove()" />' +
              "<span>" + escapeHtml(item.title) + "</span>";
            chip.addEventListener("click", () => recordClick(item.url));
            row.appendChild(chip);
          });
          cardsEl.appendChild(row);
        }
      }

      let order = 0;
      groups.forEach((group) => {
        const head = document.createElement("div");
        head.className = "group-head";
        head.innerHTML =
          '<span class="group-title">' + escapeHtml(group.title) + "</span>" +
          '<span class="group-count">' + group.items.length + " 个站点</span>" +
          '<span class="group-line"></span>';
        cardsEl.appendChild(head);
        const grid = document.createElement("div");
        grid.className = "cards";
        group.items.forEach(({ item }) => grid.appendChild(buildCard(item, order++)));
        cardsEl.appendChild(grid);
      });
    }

    searchInput.addEventListener("input", (e) => { searchQuery = e.target.value; renderCards(); });
    if (engineSelect) engineSelect.addEventListener("change", () => {
      try { localStorage.setItem("sky_glob_engine", engineSelect.value); } catch (e) {}
      searchInput.placeholder = isSiteSearch()
        ? sitePlaceholder()
        : "搜索站点（支持拼音首字母、!gh 命令），Enter 打开首个结果";
      renderCards();
      if (isSiteSearch()) searchInput.focus();
    });
    const BANGS = {
      gh: "https://github.com/search?q=", g: "https://www.google.com/search?q=",
      b: "https://www.bing.com/search?q=", yt: "https://www.youtube.com/results?search_query=",
      w: "https://zh.wikipedia.org/wiki/Special:Search?search=",
      bd: "https://www.baidu.com/s?wd=", ddg: "https://duckduckgo.com/?q=",
    };
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = searchInput.value.trim();
      if (!raw) return;
      const history = loadJSON("sky_glob_search_history", []).filter((x) => x !== raw);
      history.unshift(raw);
      saveJSON("sky_glob_search_history", history.slice(0, 20));
      const bang = raw.match(/^!(\w+)\s+(.+)$/);
      if (bang && BANGS[bang[1].toLowerCase()]) {
        window.open(BANGS[bang[1].toLowerCase()] + encodeURIComponent(bang[2]), "_blank", "noopener,noreferrer");
        return;
      }
      const q = raw.toLowerCase();
      if (isSiteSearch()) {
        searchQuery = raw;
        renderCards();
        cardsEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const first = CONFIG.links.find((item) => matchItem(item, q));
      if (first && !e.altKey) {
        recordClick(first.url);
        window.open(first.url, "_blank", "noopener,noreferrer");
        return;
      }
      const engine = CONFIG.searchEngines[engineSelect.value] || CONFIG.searchEngines.google;
      window.open(engine.url + encodeURIComponent(raw), "_blank", "noopener,noreferrer");
    });

    if (toggleProbe) toggleProbe.addEventListener("click", () => probePanel.classList.toggle("open"));
    function updateClock() {
      if (document.hidden) return;
      const now = new Date().toTimeString().split(" ")[0];
      document.getElementById("clock").textContent = now;
      const heroClock = document.getElementById("heroClock");
      if (heroClock) heroClock.textContent = now;
    }
    updateClock();
    setInterval(updateClock, 1000);

    const canvas = document.getElementById("particles");
    const pctx = canvas.getContext("2d");
    let width = 0, height = 0;
    const dots = [];
    function resize() { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; canvas.style.width = "100%"; canvas.style.height = "100%"; }
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });
    resize();
    for (let i = 0; i < 18; i++) {
      dots.push({
        x: Math.random() * width, y: Math.random() * height,
        r: Math.random() * 2 + 0.8,
        vx: (Math.random() - 0.5) * 0.24, vy: (Math.random() - 0.5) * 0.24,
        alpha: Math.random() * 0.38 + 0.14,
      });
    }
    // 粒子颜色只在换皮肤时读一次，不再每帧 getComputedStyle
    let particleRgb = getComputedStyle(htmlEl).getPropertyValue("--particle-rgb").trim() || "99, 102, 241";
    new MutationObserver(() => {
      particleRgb = getComputedStyle(htmlEl).getPropertyValue("--particle-rgb").trim() || particleRgb;
    }).observe(htmlEl, { attributes: true, attributeFilter: ["data-theme"] });
    // 滚动期间暂停粒子绘制，停稳 160ms 后恢复，滚动更跟手
    let scrolling = false, scrollTimer = null;
    window.addEventListener("scroll", () => {
      scrolling = true;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => { scrolling = false; }, 160);
    }, { passive: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastFrame = 0;
    function draw(now) {
      requestAnimationFrame(draw);
      if (scrolling || document.hidden) return;
      if (now - lastFrame < 33) return; // 30fps
      lastFrame = now;
      pctx.clearRect(0, 0, width, height);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0) d.x = width; if (d.x > width) d.x = 0;
        if (d.y < 0) d.y = height; if (d.y > height) d.y = 0;
        pctx.beginPath();
        pctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        pctx.fillStyle = "rgba(" + particleRgb + ", " + d.alpha + ")";
        pctx.fill();
      }
    }
    if (!reduceMotion) requestAnimationFrame(draw);

    const heroVideo = document.getElementById("heroVideo");
    if (heroVideo) {
      const edgeCard = heroVideo.closest(".edge-card");
      let fadeTimer = null;
      const scheduleFade = () => {
        clearTimeout(fadeTimer);
        fadeTimer = setTimeout(() => {
          if (edgeCard) edgeCard.classList.add("video-faded");
          setTimeout(() => heroVideo.pause(), 2000);
        }, 2400);
      };
      if (reduceMotion) {
        heroVideo.removeAttribute("autoplay");
        heroVideo.pause();
        if (edgeCard) edgeCard.classList.add("video-faded");
      } else {
        const startVideo = () => { heroVideo.play().catch(() => {}); scheduleFade(); };
        startVideo();
        if (edgeCard) edgeCard.addEventListener("click", () => {
          edgeCard.classList.remove("video-faded");
          heroVideo.currentTime = 0;
          heroVideo.play().catch(() => {});
          scheduleFade();
        });
      }
    }

    renderTabs();
    renderCards();

    (function initExtras() {
      const intro = document.getElementById("introOverlay");
      var conn = navigator.connection || {};
      if (intro && window.__introPlay && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !conn.saveData && !/2g/.test(conn.effectiveType || "")) {
        var iv = intro.querySelector("video"); if (iv && iv.dataset.src) { iv.src = iv.dataset.src; iv.play && iv.play().catch(function(){}); }
        document.body.classList.add("intro-active");
        const dismiss = () => { intro.style.display = "none"; };
        const fadeOut = () => {
          intro.classList.add("done");
          document.body.classList.add("intro-done");
          setTimeout(dismiss, 2500);
        };
        intro.addEventListener("click", () => { document.body.classList.add("intro-done"); dismiss(); });
        setTimeout(fadeOut, 3400);
      } else if (intro) { intro.style.display = "none"; }
      const hour = new Date().getHours();
      const greet = hour < 6 ? "夜深了" : hour < 9 ? "早上好" : hour < 12 ? "上午好"
        : hour < 14 ? "中午好" : hour < 18 ? "下午好" : hour < 23 ? "晚上好" : "夜深了";
      const g = document.getElementById("greeting");
      if (g) g.textContent = greet + " · 边缘在线";

      // ---------- 刷新反馈：已刷新提示 + 数据更新时间 + 手动刷新 ----------
      function isEn() { try { return (localStorage.getItem("sky_glob_lang") || "en") !== "zh"; } catch (e) { return false; } }
      function fmtClock(d) {
        const p = (n) => String(n).padStart(2, "0");
        return p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
      }
      function shakePage() {
        try {
          if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        } catch (e) {}
        const main = document.querySelector("main.container");
        if (!main) return;
        main.classList.remove("refresh-shake");
        void main.offsetWidth;
        main.classList.add("refresh-shake");
        main.addEventListener("animationend", function onEnd() {
          main.classList.remove("refresh-shake");
          main.removeEventListener("animationend", onEnd);
        });
      }
      function markRefreshed(showToast) {
        window.scrollTo(0, 0);
        shakePage();
        const t = fmtClock(new Date());
        const el = document.getElementById("dataUpdated");
        if (el) {
          el.textContent = (isEn() ? "Updated " : "数据更新 ") + t;
          el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
        }
        if (showToast && window.skyToast) window.skyToast((isEn() ? "Refreshed · " : "已刷新 · ") + t, true, 900);
        return t;
      }
      function loadProbe() {
        return fetch("/api/probe-summary", { cache: "no-store" })
          .then((r) => r.json())
          .then((d) => {
            if (!d.ok) return;
            const strip = document.getElementById("probeStrip");
            const text = document.getElementById("probeStripText");
            if (!strip || !text) return;
            text.innerHTML =
              "域名探针 <strong>" + d.online + "/" + d.total + " 在线</strong>" +
              (d.degraded ? " · " + d.degraded + " 降级" : "") +
              (d.avgLatencyMs != null ? " · 平均延迟 <strong>" + d.avgLatencyMs + "ms</strong>" : "");
            strip.hidden = false;
          })
          .catch(() => {});
      }
      try{if('scrollRestoration' in history)history.scrollRestoration='manual';var _nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if(!_nav||_nav.type==='reload'){var _top=function(){window.scrollTo(0,0);if(document.documentElement)document.documentElement.scrollTop=0;if(document.body)document.body.scrollTop=0};_top();[0,60,200,400,800,1500].forEach(function(ms){setTimeout(_top,ms)});window.addEventListener('load',_top)}}catch(e){}
      setTimeout(() => markRefreshed(true), 80);
      loadProbe().then(() => {
        const el = document.getElementById("dataUpdated");
        if (el) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
      });
      const refreshBtn = document.getElementById("refreshBtn");
      if (refreshBtn) refreshBtn.addEventListener("click", async () => {
        if (refreshBtn.classList.contains("spinning")) return;
        refreshBtn.classList.add("spinning");
        try {
          await Promise.all([
            fetch("/api/state", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
            loadProbe(),
          ]);
          renderTabs(); renderCards();
          markRefreshed(true);
        } catch (e) {
          if (window.skyToast) window.skyToast(isEn() ? "Refresh failed, try again" : "刷新失败，再试一次", false);
        } finally {
          refreshBtn.classList.remove("spinning");
        }
      });

      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      }

      // 布局密度
      const densities = [["", "舒适布局"], ["density-compact", "紧凑布局"], ["density-list", "列表布局"]];
      let densityIdx = Math.max(0, densities.findIndex((d) => d[0] === localStorage.getItem("sky_glob_density")));
      const densityBtn = document.getElementById("densityBtn");
      function applyDensity() {
        document.body.classList.remove("density-compact", "density-list");
        if (densities[densityIdx][0]) document.body.classList.add(densities[densityIdx][0]);
        if (densityBtn) densityBtn.textContent = densities[densityIdx][1];
      }
      applyDensity();
      if (densityBtn) densityBtn.addEventListener("click", () => {
        densityIdx = (densityIdx + 1) % densities.length;
        localStorage.setItem("sky_glob_density", densities[densityIdx][0]);
        applyDensity();
      });

      // 沉浸模式
      const immersiveBtn = document.getElementById("immersiveBtn");
      if (localStorage.getItem("sky_glob_immersive") === "1") document.body.classList.add("immersive");
      if (immersiveBtn) immersiveBtn.addEventListener("click", () => {
        const on = document.body.classList.toggle("immersive");
        localStorage.setItem("sky_glob_immersive", on ? "1" : "0");
      });

      // 访客模式：?visitor=1 或本地开关，隐藏 IP 与后台入口
      if (new URLSearchParams(location.search).get("visitor") === "1" ||
          localStorage.getItem("sky_glob_visitor") === "1") {
        document.body.classList.add("visitor");
      }

      // 每日一句 + 天气
      const quotes = [
        "慢工出细活，稳扎稳打。", "先完成，再完美。", "把日子过成想要的样子。",
        "星尘与光轨，都是路标。", "今天的积累，是明天的底气。", "保持好奇，保持上线。",
        "少即是多，专注即自由。",
      ];
      const quotesEn = [
        "Slow work, done right.", "Done first, perfect later.", "Live the days the way you want them.",
        "Stardust and light trails are both signposts.", "Today's effort is tomorrow's confidence.", "Stay curious, stay online.",
        "Less is more; focus is freedom.",
      ];
      let uiLang = (() => { try { return localStorage.getItem("sky_glob_lang") || "en"; } catch (e) { return "en"; } })();
      let weatherData = null;
      const dayIdx = Math.floor(Date.now() / 86400000) % quotes.length;
      const meta = document.getElementById("heroMeta");
      const locales = { zh: "zh-CN", en: "en-US", ja: "ja-JP", ko: "ko-KR", fr: "fr-FR", de: "de-DE", es: "es-ES", it: "it-IT", pt: "pt-PT", ru: "ru-RU", nl: "nl-NL", pl: "pl-PL", sv: "sv-SE" };
      const renderMeta = () => {
        if (!meta) return;
        const dateText = new Date().toLocaleDateString(locales[uiLang] || "en-US", { month: "long", day: "numeric", weekday: "long" });
        meta.innerHTML = "<span>" + dateText + "</span><span class=\"meta-quote\">“" + (uiLang === "zh" ? quotes[dayIdx] : quotesEn[dayIdx]) + "”</span>";
        const d = weatherData;
        if (!d || !d.ok) return;
        const iconsZh = { 0: "☀️ 晴", 1: "🌤️ 多云", 2: "⛅ 多云", 3: "☁️ 阴", 45: "🌫️ 雾", 48: "🌫️ 雾", 51: "🌦️ 毛毛雨", 53: "🌦️ 毛毛雨", 55: "🌦️ 毛毛雨", 61: "🌧️ 雨", 63: "🌧️ 雨", 65: "🌧️ 大雨", 71: "🌨️ 雪", 73: "🌨️ 雪", 75: "❄️ 大雪", 80: "🌦️ 阵雨", 81: "🌦️ 阵雨", 82: "⛈️ 暴雨", 95: "⛈️ 雷雨" };
        const iconsEn = { 0: "☀️ Clear", 1: "🌤️ Partly cloudy", 2: "⛅ Cloudy", 3: "☁️ Overcast", 45: "🌫️ Fog", 48: "🌫️ Fog", 51: "🌦️ Drizzle", 53: "🌦️ Drizzle", 55: "🌦️ Drizzle", 61: "🌧️ Rain", 63: "🌧️ Rain", 65: "🌧️ Heavy rain", 71: "🌨️ Snow", 73: "🌨️ Snow", 75: "❄️ Heavy snow", 80: "🌦️ Showers", 81: "🌦️ Showers", 82: "⛈️ Downpour", 95: "⛈️ Thunderstorm" };
        const icons = uiLang === "zh" ? iconsZh : iconsEn;
        const cityName = uiLang === "zh" ? d.city : ({ "上海": "Shanghai", "北京": "Beijing", "广州": "Guangzhou", "深圳": "Shenzhen" }[d.city] || d.city);
        const span = document.createElement("span");
        span.className = "weather-chip";
        span.title = uiLang === "zh" ? "三天预报" : "3-day forecast";
        span.textContent = "📍 " + cityName + (d.temp == null ? "" : " " + (icons[d.code] || "") + " " + d.temp + "°C") + " ▾";
        if (d.daily && d.daily.length) {
          const labels = uiLang === "zh" ? ["今天", "明天", "后天"] : ["Today", "Tomorrow", "Day after"];
          const pop = document.createElement("div");
          pop.className = "weather-pop";
          pop.hidden = true;
          pop.innerHTML = '<div class="weather-pop-title">' + escapeHtml(cityName) + (uiLang === "zh" ? " · 三天预报" : " · 3-day forecast") + "</div>" +
            d.daily.slice(0, 3).map((day, i) =>
              '<div class="weather-row"><span>' + (labels[i] || day.date) + " " + escapeHtml(String(day.date || "").slice(5)) +
              '</span><span>' + (icons[day.code] || "") + '</span><strong>' + day.min + "~" + day.max + "°C</strong></div>"
            ).join("");
          span.appendChild(pop);
          span.addEventListener("click", (e) => { e.stopPropagation(); pop.hidden = !pop.hidden; });
          document.addEventListener("click", (e) => { if (!span.contains(e.target)) pop.hidden = true; });
        }
        meta.prepend(span);
      };
      renderMeta();
      new Promise(function(r){("requestIdleCallback" in window)?requestIdleCallback(r,{timeout:3000}):setTimeout(r,900);}).then(function(){return fetch("/api/weather");}).then((r) => r.json()).then((d) => { weatherData = d; renderMeta(); }).catch(() => {});
      const langSel2 = document.getElementById("langSelect");
      if (langSel2) langSel2.addEventListener("change", () => { uiLang = langSel2.value; renderMeta(); });

      // 汇率小条（侧边栏底部）
      new Promise(function(r){("requestIdleCallback" in window)?requestIdleCallback(r,{timeout:3000}):setTimeout(r,900);}).then(function(){return fetch("/api/fx?d=" + new Date().toISOString().slice(0, 10) + "&cc=" + (function(){ try { var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; var m = {"Asia/Shanghai":"CN","Asia/Chongqing":"CN","Asia/Hong_Kong":"HK","Asia/Taipei":"TW","Asia/Tokyo":"JP","Asia/Singapore":"SG","Asia/Seoul":"KR","Europe/Berlin":"DE","Europe/Paris":"FR","Europe/London":"GB","America/New_York":"US","America/Chicago":"US","America/Denver":"US","America/Los_Angeles":"US","Australia/Sydney":"AU","America/Toronto":"CA","Europe/Zurich":"CH","Asia/Kolkata":"IN","Europe/Moscow":"RU","Europe/Amsterdam":"NL","Europe/Rome":"IT","Europe/Madrid":"ES","Europe/Lisbon":"PT","Europe/Warsaw":"PL","Europe/Stockholm":"SE"}; return m[tz] || ""; } catch(e){ return ""; } })()).then((r) => r.json()).then((d) => {
        const line = document.getElementById("fxLine");
        if (!d.ok || !line) return;
        line.innerHTML = '<div class="fx-title">💱 美元汇率 <span>兑人民币</span></div>' +
          '<div class="fx-row"><span>🇺🇸 美元 USD</span><b>' + d.usdCny + '</b></div>' +
          '<div class="fx-row"><span>🇪🇺 欧元 EUR</span><b>' + d.eurCny + '</b></div>' +
          '<div class="fx-row local"><span>📍 ' + (d.localCode === "CNY" ? "美元兑人民币" : "当地 " + d.localName + " " + d.localCode) + '</span><b>' + (d.localCode === "CNY" ? d.usdCny : (d.localCny || "-")) + '</b></div>';
        line.title = "汇率日期 " + (d.date || "");
        line.hidden = false;
      }).catch(() => {});});

      // 小工具抽屉
      (function initTools() {
        const drawer = document.getElementById("toolsDrawer");
        const mask = document.getElementById("toolsMask");
        const openBtn = document.getElementById("toolsBtn");
        if (!drawer || !mask || !openBtn) return;
        const setOpen = (open) => {
          drawer.classList.toggle("open", open);
          mask.classList.toggle("open", open);
        };
        openBtn.addEventListener("click", () => setOpen(true));
        document.getElementById("toolsCloseBtn").addEventListener("click", () => setOpen(false));
        mask.addEventListener("click", () => setOpen(false));
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
        const $ = (id) => document.getElementById(id);
        const copyText = (text, btn) => {
          if (!text) return;
          const done = () => { const old = btn.textContent; btn.textContent = "已复制 ✓"; setTimeout(() => { btn.textContent = old; }, 1200); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => {});
        };

        // 二维码
        $("toolQrBtn").addEventListener("click", () => {
          const v = $("toolQrInput").value.trim();
          if (!v) return;
          const img = $("toolQrImg");
          img.src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(v);
          img.hidden = false;
        });

        // 密码生成
        const pwdLen = $("toolPwdLen");
        pwdLen.addEventListener("input", () => { $("toolPwdLenVal").textContent = pwdLen.value; });
        const genPwd = () => {
          const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*_-+=";
          const len = Number(pwdLen.value) || 16;
          const buf = new Uint32Array(len);
          crypto.getRandomValues(buf);
          let out = "";
          for (let i = 0; i < len; i++) out += chars[buf[i] % chars.length];
          $("toolPwdOut").textContent = out;
        };
        $("toolPwdBtn").addEventListener("click", genPwd);
        $("toolPwdCopy").addEventListener("click", (e) => copyText($("toolPwdOut").textContent, e.currentTarget));
        genPwd();

        // 时间戳
        $("toolTsBtn").addEventListener("click", () => {
          const raw = $("toolTsInput").value.trim();
          const n = Number(raw);
          if (!raw || !isFinite(n)) { $("toolTsOut").textContent = "请输入有效的数字时间戳"; return; }
          const ms = Math.abs(n) < 100000000000 ? n * 1000 : n;
          $("toolTsOut").innerHTML = "本地时间：<span class=\"mono\">" + new Date(ms).toLocaleString("zh-CN", { hour12: false }) + "</span>";
        });
        $("toolTsNow").addEventListener("click", () => {
          const now = Date.now();
          $("toolTsInput").value = String(Math.floor(now / 1000));
          $("toolTsOut").innerHTML = "当前秒级：<span class=\"mono\">" + Math.floor(now / 1000) + "</span> · 毫秒级：<span class=\"mono\">" + now + "</span>";
        });
        $("toolDtBtn").addEventListener("click", () => {
          const v = $("toolDtInput").value;
          if (!v) { $("toolDtOut").textContent = "先选择日期时间"; return; }
          const ms = new Date(v).getTime();
          $("toolDtOut").innerHTML = "秒级：<span class=\"mono\">" + Math.floor(ms / 1000) + "</span> · 毫秒级：<span class=\"mono\">" + ms + "</span>";
        });

        // JSON
        const jsonRun = (pretty) => {
          try {
            const obj = JSON.parse($("toolJsonInput").value);
            $("toolJsonInput").value = pretty ? JSON.stringify(obj, null, 2) : JSON.stringify(obj);
            $("toolJsonOut").textContent = pretty ? "格式化完成 ✓" : "压缩完成 ✓";
          } catch (err) {
            $("toolJsonOut").textContent = "JSON 解析失败：" + err.message;
          }
        };
        $("toolJsonFmt").addEventListener("click", () => jsonRun(true));
        $("toolJsonMin").addEventListener("click", () => jsonRun(false));
        $("toolJsonCopy").addEventListener("click", (e) => copyText($("toolJsonInput").value, e.currentTarget));

        // Base64（支持中文）
        $("toolB64Enc").addEventListener("click", () => {
          const bytes = new TextEncoder().encode($("toolB64Input").value);
          let bin = "";
          bytes.forEach((b) => { bin += String.fromCharCode(b); });
          $("toolB64Out").textContent = btoa(bin);
        });
        $("toolB64Dec").addEventListener("click", () => {
          try {
            const bin = atob($("toolB64Input").value.trim());
            const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
            $("toolB64Out").textContent = new TextDecoder().decode(bytes);
          } catch (err) {
            $("toolB64Out").textContent = "解码失败：不是有效的 Base64";
          }
        });
        $("toolB64Copy").addEventListener("click", (e) => copyText($("toolB64Out").textContent, e.currentTarget));

        // 颜色转换
        const colorShow = (hex) => {
          const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
          if (!m) { $("toolColorOut").textContent = "请输入 6 位 HEX，如 #B8860B"; return; }
          const n = parseInt(m[1], 16);
          const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
          const max = Math.max(r, g, b) / 255, min = Math.min(r, g, b) / 255;
          const l = (max + min) / 2;
          let h = 0, sat = 0;
          if (max !== min) {
            const diff = max - min;
            sat = l > 0.5 ? diff / (2 - max - min) : diff / (max + min);
            if (max === r / 255) h = ((g - b) / 255 / diff + (g < b ? 6 : 0)) * 60;
            else if (max === g / 255) h = ((b - r) / 255 / diff + 2) * 60;
            else h = ((r - g) / 255 / diff + 4) * 60;
          }
          const norm = "#" + m[1].toUpperCase();
          $("toolColorHex").value = norm;
          $("toolColorPick").value = norm.toLowerCase();
          $("toolColorSwatch").style.background = norm;
          $("toolColorOut").innerHTML =
            "HEX <span class=\"mono\">" + norm + "</span><br />" +
            "RGB <span class=\"mono\">rgb(" + r + ", " + g + ", " + b + ")</span><br />" +
            "HSL <span class=\"mono\">hsl(" + Math.round(h) + ", " + Math.round(sat * 100) + "%, " + Math.round(l * 100) + "%)</span>";
        };
        $("toolColorPick").addEventListener("input", (e) => colorShow(e.target.value));
        $("toolColorHex").addEventListener("change", (e) => colorShow(e.target.value));
        colorShow("#B8860B");
      })();


      // 探针异常时状态带变红
      setTimeout(() => {
        const t = document.getElementById("probeStripText");
        const strip = document.getElementById("probeStrip");
        if (t && strip) {
          const m = t.textContent.match(/(\d+)\/(\d+) 在线/);
          if (m && m[1] !== m[2]) strip.classList.add("alert");
        }
      }, 3500);

      pullAutoSync();

      const addParams = new URLSearchParams(location.search);
      if (addParams.get("add_url")) {
        document.getElementById("newTitle").value = addParams.get("add_title") || "";
        document.getElementById("newUrl").value = addParams.get("add_url") || "";
        adminModal.classList.add("open");
        setAdminTip("已预填当前网页，登录后在「快速添加书签」里点插入");
      }
    })();

    function escapeHtml(str) {
      return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function escapeAttr(str) {
      return String(str).replace(/[^#a-zA-Z0-9(),.s%-]/g, "");
    }
;
  (function () {
    var DICT = [];
    var DICT_VER = "v198";
    var dictCache = {};
    function loadDict(l, cb) {
      if (l === "zh") { DICT = []; cb && cb(); return; }
      if (dictCache[l]) { DICT = dictCache[l]; cb && cb(); return; }
      var s = document.createElement("script");
      s.src = "/assets/dict-" + l + "-" + DICT_VER + ".js";
      s.onload = function () { DICT = window.__SKY_DICT__ || []; dictCache[l] = DICT; cb && cb(); };
      s.onerror = function () { cb && cb(); };
      document.head.appendChild(s);
    }
    var LANGS = ["zh", "en"];
    var stored = null;
    try { stored = localStorage.getItem("sky_glob_lang"); } catch (e) {}
    var lang = LANGS.indexOf(stored) >= 0 ? stored : "en";
    var originals = new WeakMap();
    var applying = false;

    function translateText(text, idx) {
      var out = text;
      for (var i = 0; i < DICT.length; i++) {
        if (out.indexOf(DICT[i][0]) >= 0) out = out.split(DICT[i][0]).join(DICT[i][1]);
      }
      return out;
    }
    function apply() {
      var idx = LANGS.indexOf(lang);
      try { document.querySelectorAll(".guides-pill, a[href='/guides'], a[href='/novel'], a[href='/en/guides'], a[href='/en/novel']").forEach(function (a) {
        var base = a.getAttribute("href").replace(/^\/en/, "");
        a.setAttribute("href", lang === "zh" ? base : "/en" + base);
      }); } catch (e) {}
      document.body.setAttribute("data-lang", lang);
      document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
      var sel = document.getElementById("langSelect");
      if (sel && sel.value !== lang) sel.value = lang;
      if (idx === 0) {
        // restore originals
        var walker0 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var n0;
        while ((n0 = walker0.nextNode())) {
          if (originals.has(n0)) n0.nodeValue = originals.get(n0);
        }
        document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
          el.setAttribute("placeholder", el.getAttribute("data-i18n-ph"));
        });
        return;
      }
      applying = true;
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentNode;
          if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") return NodeFilter.FILTER_REJECT;
          return /[一-鿿]/.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      var nodes = [];
      var n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        if (!originals.has(node)) originals.set(node, node.nodeValue);
        var translated = translateText(originals.get(node), idx);
        if (node.nodeValue !== translated) node.nodeValue = translated;
      });
      document.querySelectorAll("[placeholder]").forEach(function (el) {
        if (!el.hasAttribute("data-i18n-ph")) el.setAttribute("data-i18n-ph", el.getAttribute("placeholder"));
        el.setAttribute("placeholder", translateText(el.getAttribute("data-i18n-ph"), idx));
      });
      applying = false;
    }
    var timer = null;
    var observer = new MutationObserver(function () {
      if (applying || lang === "zh") return;
      clearTimeout(timer);
      timer = setTimeout(apply, 120);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    var sel = document.getElementById("langSelect");
    if (document.documentElement.getAttribute("data-mode") === "lite") {
      lang = "zh";
      if (sel) { sel.innerHTML = '<option value="zh">中文</option>'; sel.value = "zh"; }
    }
    if (sel) sel.addEventListener("change", function () {
      if (document.documentElement.getAttribute("data-mode") === "lite") {
        sel.value = "zh"; lang = "zh"; apply();
        if (window.skyToast) window.skyToast("星尘模式仅中文，星舰模式支持中英双语", false);
        return;
      }
      lang = sel.value;
      try { localStorage.setItem("sky_glob_lang", lang); } catch (e) {}
      loadDict(lang, apply);
      if (window.skyToast) window.skyToast("Language: " + sel.options[sel.selectedIndex].text);
    });
    loadDict(lang, function () { apply(); setTimeout(apply, 600); });
  })();
;
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function burst(x, y, n, spread) {
    if (reduced) return;
    for (var i = 0; i < n; i++) {
      var el = document.createElement("span");
      el.className = "fun-star"; el.textContent = Math.random() < 0.3 ? "✧" : "✦";
      el.style.left = x + "px"; el.style.top = y + "px";
      el.style.fontSize = (10 + Math.random() * 14) + "px";
      document.body.appendChild(el);
      var ang = Math.random() * Math.PI * 2, dist = spread * (0.4 + Math.random());
      el.animate([
        { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
        { transform: "translate(" + (Math.cos(ang) * dist - 8) + "px," + (Math.sin(ang) * dist + 60) + "px) rotate(" + (Math.random() * 260 - 130) + "deg)", opacity: 0 }
      ], { duration: 750 + Math.random() * 550, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = (function (e) { return function () { e.remove(); }; })(el);
    }
  }
  function rain() {
    if (reduced) return;
    for (var i = 0; i < 26; i++) {
      var el = document.createElement("span");
      el.className = "fun-star"; el.textContent = "✦";
      el.style.left = Math.random() * innerWidth + "px"; el.style.top = "-20px";
      el.style.fontSize = (10 + Math.random() * 16) + "px";
      document.body.appendChild(el);
      el.animate([
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        { transform: "translateY(" + (innerHeight * 0.75) + "px) rotate(300deg)", opacity: 0 }
      ], { duration: 1600 + Math.random() * 1400, delay: Math.random() * 500, easing: "ease-in" }).onfinish = (function (e) { return function () { e.remove(); }; })(el);
    }
  }
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "fun-toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }
  // 1 品牌点击星爆
  var brand = document.querySelector(".brand");
  if (brand) brand.addEventListener("click", function (e) { burst(e.clientX, e.clientY, 16, 90); });
  // 2 SEA 点击星雨（不干扰卡片重播）
  var colo = document.querySelector(".edge-colo");
  if (colo) colo.addEventListener("click", function () { rain(); });
  // 3 随机逛逛骰子
  var sc = document.querySelector(".sort-controls");
  if (sc) {
    var dice = document.createElement("button");
    dice.className = "mini-btn"; dice.type = "button"; dice.textContent = "🎲 随机逛逛";
    dice.addEventListener("click", function (e) {
      var cards = Array.prototype.slice.call(document.querySelectorAll("a.card[href]"));
      if (!cards.length) return;
      burst(e.clientX, e.clientY, 12, 70);
      var pick = cards[Math.floor(Math.random() * cards.length)];
      var title = pick.querySelector(".card-title");
      toast("🎲 星探为你抽中：" + (title ? title.textContent.trim() : "一个站点"));
      setTimeout(function () { window.open(pick.href, "_blank", "noopener"); }, 650);
    });
    sc.appendChild(dice);
    // 4 今日星运
    var fort = document.createElement("button");
    fort.className = "mini-btn"; fort.type = "button"; fort.textContent = "🔮 今日星运";
    var fortunes = ["宜上线新功能，忌改生产配置。","星轨顺行，今天适合把拖了很久的事收尾。","宜备份，忌手贱删库。","灵感在深夜，记得先睡个好觉。","宜整理收藏夹，忌冲动买域名。","节点全绿，心情也全绿。","宜学新东西，忌和 bug 较劲超过一小时。","今天的延迟很低，好运加载很快。","宜给自己放个假，星星替你值班。","代码一次过，咖啡不用续杯。"];
    fort.addEventListener("click", function (e) {
      var d = new Date(); var seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
      burst(e.clientX, e.clientY, 10, 60);
      toast("🔮 " + fortunes[seed % fortunes.length]);
    });
    sc.appendChild(fort);
  }
  // 5 搜索框占位轮换
  var input = document.getElementById("searchInput");
  if (input) {
    var phrases = ["搜索站点（支持拼音首字母、!gh 命令），Enter 打开首个结果", "试试输入 !yt 搜视频，!gh 搜代码…", "想找什么？星探帮你巡天…", "输入拼音首字母也能找，比如 ymz…"];
    var pi = 0;
    setInterval(function () {
      var eng = document.getElementById("engineSelect");
      if (document.activeElement === input || input.value || (eng && eng.value === "site")) return;
      pi = (pi + 1) % phrases.length; input.placeholder = phrases[pi];
    }, 4500);
  }
  // 6 卡片 3D 倾斜
  if (!reduced && matchMedia("(hover: hover)").matches) {
    var ticking = false, lastTilt = null;
    document.addEventListener("mousemove", function (e) {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var card = e.target.closest ? e.target.closest("a.card") : null;
        if (lastTilt && lastTilt !== card) { lastTilt.classList.remove("tilting"); lastTilt.style.transform = ""; lastTilt = null; }
        if (!card) return;
        lastTilt = card;
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
        card.classList.add("tilting");
        card.style.transform = "perspective(700px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-3px)";
      });
    }, { passive: true });
  }
})();
;
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function loadJSON(key, fb) { try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fb : v; } catch (e) { return fb; } }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  // ---------- 站点数据（/api/state，DOM 兜底） ----------
  var sitesCache = null;
  function domSites() {
    return $all("a.card[href]").map(function (a) {
      var t = $(".card-title", a), d = $(".card-domain", a), c = $(".card-cat", a);
      return { title: t ? t.textContent.trim() : a.href, url: a.href, domain: d ? d.textContent.trim() : "", category: c ? c.textContent.trim() : "" };
    });
  }
  function loadSites(cb) {
    if (sitesCache) return cb(sitesCache);
    fetch("/api/state").then(function (r) { return r.json(); }).then(function (d) {
      var links = (d && d.config && d.config.links) || [];
      if (links.length) {
        sitesCache = links.map(function (l) {
          var domain = ""; try { domain = new URL(l.url).hostname; } catch (e) {}
          return { title: l.title, url: l.url, domain: domain, category: l.category || "" };
        });
      } else sitesCache = domSites();
      cb(sitesCache);
    }).catch(function () { sitesCache = domSites(); cb(sitesCache); });
  }

  // ---------- 侧边栏按钮 ----------
  var sc = $(".sort-controls");
  function sideBtn(text, id) {
    var b = document.createElement("button");
    b.className = "mini-btn"; b.type = "button"; b.textContent = text;
    if (id) b.id = id;
    if (sc) sc.appendChild(b);
    return b;
  }
  var focusBtn = sideBtn("🎯 专注模式", "focusBtn");
  var noteBtn = sideBtn("📝 便签", "noteBtn");
  var shareBtn = sideBtn("🖼 分享图", "shareBtn");

  // ---------- 4. 专注模式 ----------
  function setFocus(on) {
    document.body.classList.toggle("focus-mode", on);
    focusBtn.classList.toggle("active", on);
    try { localStorage.setItem("sky_glob_focus", on ? "1" : "0"); } catch (e) {}
  }
  if (localStorage.getItem("sky_glob_focus") === "1") setFocus(true);
  focusBtn.addEventListener("click", function () { setFocus(!document.body.classList.contains("focus-mode")); });

  // ---------- 3. 世界时钟 ----------
  var fx = document.getElementById("fxLine");
  if (fx && fx.parentNode) {
    var wc = document.createElement("div");
    wc.className = "world-clock";
    var localTz = "";
    try { localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    wc.innerHTML = '<div class="wc-title">🕐 世界时钟</div>' +
      '<div class="wc-row"><span>🇨🇳 中国 · 北京</span><b data-tz="Asia/Shanghai">--:--</b></div>' +
      '<div class="wc-row"><span>🇺🇸 美国 · 纽约</span><b data-tz="America/New_York">--:--</b></div>' +
      '<div class="wc-row"><span>🇩🇪 德国 · 柏林</span><b data-tz="Europe/Berlin">--:--</b></div>' +
      '<div class="wc-row"><span>🇫🇷 法国 · 巴黎</span><b data-tz="Europe/Paris">--:--</b></div>' +
      '<div class="wc-row local"><span>📍 当地' + (localTz ? " · " + localTz.split("/").pop().replace(/_/g, " ") : "") + '</span><b data-tz="' + localTz + '">--:--</b></div>';
    fx.parentNode.insertBefore(wc, fx.nextSibling);
    var tickClock = function () {
      $all("b[data-tz]", wc).forEach(function (el) {
        try {
          el.textContent = new Intl.DateTimeFormat("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: el.getAttribute("data-tz") }).format(new Date());
        } catch (e) {}
      });
    };
    tickClock();
    setInterval(tickClock, 30000);
  }

  // ---------- 2. 常用直达 ----------
  function buildQuick(sites) {
    var stats = document.querySelector(".topbar");
    if (!stats || !sites.length) return;
    var old = $(".quick-row"); if (old) old.remove();
    var clicks = loadJSON("sky_glob_clicks", {});
    var stars = loadJSON("sky_glob_stars", []);
    var ranked = sites.map(function (site, i) {
      return { site: site, i: i, score: (clicks[site.url] || 0) * 10 + (stars.indexOf(site.url) >= 0 ? 1 : 0) };
    }).sort(function (a, b) { return b.score - a.score || a.i - b.i; }).slice(0, 6);
    var row = document.createElement("div");
    row.className = "quick-row";
    row.innerHTML = '<span class="quick-title">⚡ 常用直达</span>' + ranked.map(function (r) {
      return '<a class="quick-chip" href="' + esc(r.site.url) + '" target="_blank" rel="noopener">' +
        (r.site.domain ? '<img alt="" loading="lazy" src="https://icons.duckduckgo.com/ip3/' + esc(r.site.domain) + '.ico" onerror="this.remove()" />' : "") +
        esc(r.site.title) + "</a>";
    }).join("");
    stats.parentNode.insertBefore(row, stats.nextSibling);
  }
  loadSites(buildQuick);
  window.addEventListener("focus", function () { if (sitesCache) buildQuick(sitesCache); });

  // ---------- 6. 便签 ----------
  var notePop = document.createElement("div");
  notePop.className = "note-pop";
  notePop.innerHTML = '<div class="note-head"><span class="note-title">📝 便签</span>' +
    '<button class="mini-btn" type="button" id="noteCloseBtn">关闭 ✕</button></div>' +
    '<textarea id="noteArea" placeholder="随手记点什么…"></textarea>' +
    '<div class="note-foot"><span>已自动保存</span><span>字数 <span id="noteCount">0</span></span></div>';
  document.body.appendChild(notePop);
  var noteArea = $("#noteArea", notePop), noteCount = $("#noteCount", notePop);
  noteArea.value = localStorage.getItem("sky_glob_note") || "";
  var syncCount = function () { noteCount.textContent = noteArea.value.length; };
  syncCount();
  noteArea.addEventListener("input", function () {
    try { localStorage.setItem("sky_glob_note", noteArea.value); } catch (e) {}
    syncCount();
  });
  function toggleNote(force) {
    var open = typeof force === "boolean" ? force : !notePop.classList.contains("open");
    notePop.classList.toggle("open", open);
    if (open) noteArea.focus();
  }
  noteBtn.addEventListener("click", function () { toggleNote(); });
  $("#noteCloseBtn", notePop).addEventListener("click", function () { toggleNote(false); });

  // ---------- 7. 分享图 ----------
  function drawShare() {
    var W = 1200, H = 630;
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var g = cv.getContext("2d");
    var bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#070512"); bg.addColorStop(0.55, "#12204a"); bg.addColorStop(1, "#0b3b4a");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var i, x, y;
    for (i = 0; i < 160; i++) {
      x = Math.random() * W; y = Math.random() * H;
      g.globalAlpha = 0.25 + Math.random() * 0.75;
      g.fillStyle = Math.random() < 0.25 ? "#fcd34d" : "#ffffff";
      g.beginPath(); g.arc(x, y, Math.random() * 1.8 + 0.4, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    // 轨道星球
    var px = 985, py = 168, pr = 74;
    var pg = g.createRadialGradient(px - 26, py - 28, 8, px, py, pr);
    pg.addColorStop(0, "#fff8e6"); pg.addColorStop(0.4, "#f59e0b"); pg.addColorStop(1, "#7c4a03");
    g.fillStyle = pg; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill();
    g.save(); g.translate(px, py); g.rotate(-0.32); g.scale(1, 0.34);
    g.strokeStyle = "rgba(252,211,77,0.85)"; g.lineWidth = 5;
    g.beginPath(); g.arc(0, 0, pr + 34, 0, 7); g.stroke();
    g.strokeStyle = "rgba(125,211,252,0.5)"; g.lineWidth = 2.5;
    g.beginPath(); g.arc(0, 0, pr + 52, 0, 7); g.stroke();
    g.restore();
    // 品牌小字
    g.fillStyle = "rgba(255,255,255,0.75)";
    g.font = "600 25px system-ui, sans-serif";
    g.fillText("S K Y   G L O B   ·   E D G E   H U B", 84, 118);
    // ONE P✦GE
    g.textBaseline = "alphabetic";
    g.font = "900 138px 'Avenir Next', 'Segoe UI', system-ui, sans-serif";
    g.lineWidth = 2.5; g.strokeStyle = "rgba(168,195,232,0.9)";
    g.strokeText("ONE", 80, 320);
    var oneW = g.measureText("ONE ").width;
    var tg = g.createLinearGradient(80 + oneW, 0, 1080, 0);
    tg.addColorStop(0, "#ffffff"); tg.addColorStop(0.5, "#7dd3fc"); tg.addColorStop(1, "#f59e0b");
    g.fillStyle = tg;
    g.fillText("P✦GE", 80 + oneW, 320);
    // 口号
    g.fillStyle = "rgba(255,255,255,0.92)";
    g.font = "italic 600 44px Georgia, 'Noto Serif SC', serif";
    g.fillText("把常用的互联网，收进一页。", 84, 412);
    g.strokeStyle = "rgba(245,158,11,0.9)"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(84, 446); g.lineTo(300, 446); g.stroke();
    // 数据与域名
    var nSites = sitesCache ? sitesCache.length : 40;
    g.fillStyle = "rgba(255,255,255,0.78)";
    g.font = "500 30px system-ui, sans-serif";
    g.fillText(nSites + " 精选站点 · 5 分类 · 12 套皮肤 · 2 种语言", 84, 512);
    g.fillStyle = "#fcd34d";
    g.font = "700 34px ui-monospace, Menlo, monospace";
    g.fillText("pbizk.com", 84, 572);
    cv.toBlob(function (blob) {
      if (!blob) return;
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "sky-glob-share.png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }, "image/png");
  }
  shareBtn.addEventListener("click", function () { loadSites(drawShare); });

  // ---------- 1. 命令面板 ----------
  var mask = document.createElement("div");
  mask.className = "cmdk-mask";
  mask.innerHTML = '<div class="cmdk" role="dialog" aria-label="命令面板">' +
    '<div class="cmdk-head"><span class="cmdk-badge">✦ 命令面板</span>' +
    '<input class="cmdk-input" type="text" placeholder="输入命令、站点、皮肤…" autocomplete="off" /></div>' +
    '<div class="cmdk-list"></div>' +
    '<div class="cmdk-foot">↑↓ 选择 · Enter 执行 · Esc 关闭</div></div>';
  document.body.appendChild(mask);
  var cmdkInput = $(".cmdk-input", mask), cmdkList = $(".cmdk-list", mask);
  var cmdkItems = [], cmdkSel = 0, cmdkOpen = false;

  function clickByText(mark) {
    var btn = $all(".sort-controls .mini-btn").filter(function (b) { return b.textContent.indexOf(mark) >= 0; })[0];
    if (btn) btn.click();
  }
  function buildItems(sites) {
    var items = [];
    var actions = [
      ["🧰", "打开小工具", "", function () { var b = document.getElementById("toolsBtn"); if (b) b.click(); }],
      ["🎲", "随机逛逛", "", function () { clickByText("🎲"); }],
      ["🔮", "今日星运", "", function () { clickByText("🔮"); }],
      ["🎯", "专注模式", "", function () { focusBtn.click(); }],
      ["📝", "便签", "", function () { toggleNote(true); }],
      ["🖼", "分享图", "", function () { loadSites(drawShare); }],
      ["🕹", "打开控制台", "", function () { var b = document.getElementById("adminBtn"); if (b) b.click(); }],
      ["⬆", "回到顶部", "", function () { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); }]
    ];
    actions.forEach(function (a) { items.push({ kind: a[0], label: a[1], hint: a[2], run: a[3] }); });
    $all("#categoryTabs .tab").forEach(function (tab) {
      var name = tab.textContent.replace(/[0-9]+$/, "").trim();
      items.push({ kind: "🗂", label: "切换分类：" + name, hint: "", run: function () { tab.click(); } });
    });
    $all("#themeMenu .theme-option").forEach(function (opt) {
      var name = opt.textContent.replace("✓", "").trim();
      items.push({ kind: "🎨", label: "切换皮肤：" + name, hint: "", run: function () { opt.click(); } });
    });
    var sel = document.getElementById("langSelect");
    if (sel) $all("option", sel).forEach(function (op) {
      items.push({ kind: "🌍", label: "切换语言：" + op.textContent, hint: "", run: function () {
        sel.value = op.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      } });
    });
    sites.forEach(function (site) {
      items.push({ kind: "🌐", label: site.title, hint: (site.domain || "") + (site.category ? " · " + site.category : ""),
        run: function () { window.open(site.url, "_blank", "noopener"); } });
    });
    return items;
  }
  function fuzzy(q, text) {
    var i = 0;
    for (var j = 0; j < text.length && i < q.length; j++) if (text[j] === q[i]) i++;
    return i === q.length;
  }
  function renderCmdk() {
    var q = cmdkInput.value.trim().toLowerCase();
    var shown = cmdkItems.filter(function (it) {
      if (!q) return true;
      var hay = (it.label + " " + it.hint).toLowerCase();
      return hay.indexOf(q) >= 0 || fuzzy(q, hay.replace(/[^a-z0-9]/g, ""));
    }).slice(0, 40);
    if (cmdkSel >= shown.length) cmdkSel = Math.max(0, shown.length - 1);
    cmdkList.innerHTML = shown.length ? shown.map(function (it, i) {
      return '<button type="button" class="cmdk-item' + (i === cmdkSel ? " sel" : "") + '" data-i="' + i + '">' +
        '<span class="cmdk-kind">' + it.kind + '</span><span class="cmdk-label">' + esc(it.label) + "</span>" +
        (it.hint ? '<span class="cmdk-hint">' + esc(it.hint) + "</span>" : "") + "</button>";
    }).join("") : '<div class="cmdk-empty">没有匹配的结果</div>';
    $all(".cmdk-item", cmdkList).forEach(function (el) {
      el.addEventListener("click", function () { runCmdk(shown[Number(el.getAttribute("data-i"))]); });
      el.addEventListener("mousemove", function () {
        var i = Number(el.getAttribute("data-i"));
        if (i !== cmdkSel) { cmdkSel = i; renderCmdk(); }
      });
    });
    var selEl = $(".cmdk-item.sel", cmdkList);
    if (selEl) selEl.scrollIntoView({ block: "nearest" });
    return shown;
  }
  var cmdkShown = [];
  function runCmdk(item) {
    if (!item) return;
    closeCmdk();
    setTimeout(function () { item.run(); }, 30);
  }
  function openCmdk() {
    loadSites(function (sites) {
      cmdkItems = buildItems(sites);
      cmdkOpen = true; cmdkSel = 0; cmdkInput.value = "";
      mask.classList.add("open");
      cmdkShown = renderCmdk();
      cmdkInput.focus();
    });
  }
  function closeCmdk() { cmdkOpen = false; mask.classList.remove("open"); }
  mask.addEventListener("click", function (e) { if (e.target === mask) closeCmdk(); });
  cmdkInput.addEventListener("input", function () { cmdkSel = 0; cmdkShown = renderCmdk(); });
  cmdkInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); cmdkSel = Math.min(cmdkSel + 1, cmdkShown.length - 1); cmdkShown = renderCmdk(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); cmdkSel = Math.max(cmdkSel - 1, 0); cmdkShown = renderCmdk(); }
    else if (e.key === "Enter") { e.preventDefault(); runCmdk(cmdkShown[cmdkSel]); }
    else if (e.key === "Escape") { e.preventDefault(); closeCmdk(); }
  });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault(); e.stopPropagation();
      if (cmdkOpen) closeCmdk(); else openCmdk();
    }
  }, true);

  // ---------- 5. 键盘导航 j/k ----------
  var kbdIdx = -1;
  function visibleCards() {
    return $all("a.card[href]").filter(function (a) { return a.offsetParent !== null; });
  }
  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || cmdkOpen) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var cards = visibleCards();
    if (!cards.length) return;
    if (e.key === "j" || e.key === "k") {
      e.preventDefault();
      kbdIdx = e.key === "j" ? Math.min(kbdIdx + 1, cards.length - 1) : Math.max(kbdIdx - 1, 0);
      cards.forEach(function (c, i) { c.classList.toggle("kbd-focus", i === kbdIdx); });
      cards[kbdIdx].scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    } else if (e.key === "Enter" && kbdIdx >= 0 && cards[kbdIdx]) {
      e.preventDefault();
      window.open(cards[kbdIdx].href, "_blank", "noopener");
    } else if (e.key === "Escape" && kbdIdx >= 0) {
      kbdIdx = -1;
      cards.forEach(function (c) { c.classList.remove("kbd-focus"); });
    }
  });
})();
;
(function () {
  var sc = document.querySelector(".sort-controls");
  if (!sc) return;
  // 去除今日星运
  Array.prototype.slice.call(sc.querySelectorAll("button")).forEach(function (b) {
    if (b.textContent.indexOf("今日星运") >= 0) b.remove();
  });
  function byId(id) { return document.getElementById(id); }
  function byText(t) {
    return Array.prototype.slice.call(sc.querySelectorAll("button")).filter(function (b) { return b.textContent.indexOf(t) >= 0; })[0];
  }
  function group(label, btns) {
    btns = btns.filter(Boolean);
    if (!btns.length) return;
    var wrap = document.createElement("div"); wrap.className = "group-wrap";
    var toggle = document.createElement("button");
    toggle.className = "mini-btn group-toggle"; toggle.type = "button";
    toggle.textContent = label + " ▾";
    var panel = document.createElement("div"); panel.className = "group-panel";
    btns[0].parentNode.insertBefore(wrap, btns[0]);
    wrap.appendChild(toggle); wrap.appendChild(panel);
    btns.forEach(function (b) { panel.appendChild(b); });
    toggle.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      toggle.textContent = label + (open ? " ▴" : " ▾");
    });
  }
  group("⚙ 视图设置", [byId("sortModeBtn"), byId("densityBtn"), byId("immersiveBtn"), byId("clearHeatBtn") || byText("清热度")]);
  group("🧰 工具箱", [byId("toolsBtn"), byText("随机逛逛"), byId("focusBtn"), byId("noteBtn"), byId("shareBtn")]);
})();
;
(function () {
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest(".fx-title, .wc-title") : null;
    if (!t) return;
    var card = t.closest(".fx-line, .world-clock");
    if (card) card.classList.toggle("open");
  });
})();
;
(function () {
  // ===== master7b：底栏/回顶/置顶/番茄钟/搜索建议/夜间自动/分享 =====
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function loadJSON(key, fb) { try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fb : v; } catch (e) { return fb; } }
  function saveJSON(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function normUrl(u) { try { return new URL(u, location.href).href; } catch (e) { return u; } }
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "fun-toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }
  function smoothTop() { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); }

  // 站点数据（与命令面板各自缓存，互不干扰）
  var sitesCache = null, sitesWaiters = [];
  function loadSites(cb) {
    if (sitesCache) return cb(sitesCache);
    sitesWaiters.push(cb);
    if (sitesWaiters.length > 1) return;
    fetch("/api/state").then(function (r) { return r.json(); }).then(function (d) {
      var links = (d && d.config && d.config.links) || [];
      sitesCache = links.map(function (l) {
        var domain = ""; try { domain = new URL(l.url).hostname; } catch (e) {}
        return { title: l.title, url: l.url, domain: domain, category: l.category || "" };
      });
      if (!sitesCache.length) sitesCache = domSites();
      sitesWaiters.splice(0).forEach(function (f) { f(sitesCache); });
    }).catch(function () {
      sitesCache = domSites();
      sitesWaiters.splice(0).forEach(function (f) { f(sitesCache); });
    });
  }
  function domSites() {
    return $all("a.card[href]").map(function (a) {
      var t = $(".card-title", a), d = $(".card-domain", a), c = $(".card-cat", a);
      return { title: t ? t.textContent.trim() : a.href, url: a.href, domain: d ? d.textContent.trim() : "", category: c ? c.textContent.trim() : "" };
    });
  }

  // ---------- 3. 站点置顶（Dock 最前） ----------
  function getPins() { var p = loadJSON("sky_glob_pins", []); return Array.isArray(p) ? p.slice(0, 6) : []; }
  function renderDock() {
    var row = $(".quick-row");
    if (!row || !sitesCache || !sitesCache.length) return;
    var pins = getPins().map(normUrl);
    var clicks = loadJSON("sky_glob_clicks", {});
    var stars = loadJSON("sky_glob_stars", []).map(normUrl);
    var byUrl = {};
    sitesCache.forEach(function (site) { byUrl[normUrl(site.url)] = site; });
    var pinned = pins.map(function (u) { return byUrl[u]; }).filter(Boolean);
    var dockQ = loadJSON("sky_glob_dock", []);
    if (!Array.isArray(dockQ)) dockQ = [];
    var queued = dockQ.map(normUrl).filter(function (u) { return pins.indexOf(u) < 0; })
      .map(function (u) { return byUrl[u]; }).filter(Boolean);
    var queuedUrls = queued.map(function (site) { return normUrl(site.url); });
    var rest = sitesCache.filter(function (site) {
        return pins.indexOf(normUrl(site.url)) < 0 && queuedUrls.indexOf(normUrl(site.url)) < 0;
      })
      .map(function (site, i) {
        return { site: site, i: i, score: (clicks[site.url] || 0) * 10 + (stars.indexOf(normUrl(site.url)) >= 0 ? 1 : 0) };
      }).sort(function (a, b) { return b.score - a.score || a.i - b.i; })
      .slice(0, Math.max(0, 6 - pinned.length - queued.length)).map(function (r) { return r.site; });
    var finalList = pinned.concat(queued, rest).slice(0, 6);
    var sig = finalList.map(function (site) { return normUrl(site.url); }).join("|") + "#" + pins.join("|");
    if (row.getAttribute("data-master7b") === sig) return;
    row.setAttribute("data-master7b", sig);
    row.innerHTML = '<span class="quick-title">⚡ 常用直达</span>' + finalList.map(function (site) {
      var isPin = pins.indexOf(normUrl(site.url)) >= 0;
      return '<a class="quick-chip' + (isPin ? " pinned" : "") + '" href="' + esc(site.url) + '" target="_blank" rel="noopener">' +
        (isPin ? '<span class="pin-mark">📌</span>' : "") +
        (site.domain ? '<img alt="" loading="lazy" src="https://icons.duckduckgo.com/ip3/' + esc(site.domain) + '.ico" onerror="this.remove()" />' : "") +
        esc(site.title) + "</a>";
    }).join("");
  }
  function syncPinButtons() {
    var pins = getPins().map(normUrl);
    $all(".pin-btn").forEach(function (b) {
      var on = pins.indexOf(normUrl(b.getAttribute("data-url"))) >= 0;
      b.classList.toggle("active", on);
      b.title = on ? "取消置顶" : "置顶站点";
      b.setAttribute("aria-label", b.title);
    });
  }
  function injectPinButtons() {
    $all("a.card[href]").forEach(function (a) {
      var right = $(".card-top-right", a);
      if (!right || $(".pin-btn", right)) return;
      var b = document.createElement("button");
      b.className = "pin-btn"; b.type = "button"; b.textContent = "📌";
      b.setAttribute("data-url", a.href);
      var star = $(".star-btn", right);
      if (star) right.insertBefore(b, star); else right.appendChild(b);
    });
    syncPinButtons();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".pin-btn") : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var url = normUrl(b.getAttribute("data-url"));
    var pins = getPins().map(normUrl);
    var idx = pins.indexOf(url);
    if (idx >= 0) { pins.splice(idx, 1); toast("📌 已取消置顶"); }
    else {
      if (pins.length >= 6) { toast("📌 置顶最多 6 个，先取消一个"); return; }
      pins.push(url); toast("📌 已置顶到常用直达");
    }
    saveJSON("sky_glob_pins", pins);
    syncPinButtons();
    loadSites(renderDock);
  }, true);
  var cardsGrid = document.getElementById("cardsGrid");
  if (cardsGrid) {
    var pinTimer = null;
    new MutationObserver(function () {
      clearTimeout(pinTimer); pinTimer = setTimeout(injectPinButtons, 60);
    }).observe(cardsGrid, { childList: true, subtree: true });
  }
  injectPinButtons();
  var container = $(".container");
  if (container) {
    var dockTimer = null;
    new MutationObserver(function () {
      clearTimeout(dockTimer); dockTimer = setTimeout(function () { loadSites(renderDock); }, 80);
    }).observe(container, { childList: true });
  }
  loadSites(renderDock);
  window.addEventListener("focus", function () { setTimeout(function () { loadSites(renderDock); }, 60); });

  // ---------- 工具箱/视图设置面板定位 ----------
  function panelOf(btnId) {
    var b = document.getElementById(btnId);
    if (b) { var p = b.closest(".group-panel"); if (p) return p; }
    return $(".sort-controls");
  }
  function panelBtn(panel, text, id) {
    var b = document.createElement("button");
    b.className = "mini-btn"; b.type = "button"; b.textContent = text;
    if (id) b.id = id;
    if (panel) panel.appendChild(b);
    return b;
  }
  var toolboxPanel = panelOf("toolsBtn");
  var viewPanel = panelOf("sortModeBtn");

  // ---------- 4. 番茄钟 ----------
  var pomoBtn = panelBtn(toolboxPanel, "🍅 番茄钟", "pomoBtn");
  var pomo = document.createElement("div");
  pomo.className = "pomo-pop";
  pomo.innerHTML =
    '<div class="pomo-head"><span class="pomo-title">🍅 番茄钟</span>' +
    '<span class="pomo-mode" id="pomoMode">开始专注</span></div>' +
    '<div class="pomo-time" id="pomoTime">25:00</div>' +
    '<div class="pomo-bar"><i id="pomoBar"></i></div>' +
    '<div class="pomo-btns">' +
    '<button class="mini-btn pomo-main" type="button" id="pomoToggle">▶ 开始</button>' +
    '<button class="mini-btn" type="button" id="pomoReset">↺ 重置</button>' +
    '<button class="mini-btn" type="button" id="pomoSwitch">☕ 休息一下</button>' +
    '<button class="mini-btn" type="button" id="pomoClose">关闭 ✕</button></div>';
  document.body.appendChild(pomo);
  var pomoTime = $("#pomoTime", pomo), pomoBar = $("#pomoBar", pomo),
      pomoMode = $("#pomoMode", pomo), pomoToggle = $("#pomoToggle", pomo);
  var origTitle = document.title;
  var pomoState = { mode: "focus", total: 25 * 60, left: 25 * 60, running: false, endAt: 0, timer: null };
  function pomoFmt(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function pomoRender() {
    pomoTime.textContent = pomoFmt(pomoState.left);
    pomoBar.style.width = ((1 - pomoState.left / pomoState.total) * 100).toFixed(1) + "%";
    pomoMode.textContent = pomoState.mode === "focus" ? "开始专注" : "休息一下";
    pomoToggle.textContent = pomoState.running ? "⏸ 暂停" : "▶ 开始";
    document.title = pomoState.running
      ? pomoFmt(pomoState.left) + (pomoState.mode === "focus" ? " 🍅 专注中" : " ☕ 休息中") + " · Sky Glob"
      : origTitle;
  }
  function pomoBeep() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      [0, 0.35, 0.7].forEach(function (delay) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
        g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + delay + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + 0.3);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + delay); o.stop(ctx.currentTime + delay + 0.32);
      });
    } catch (e) {}
  }
  function pomoStop() {
    pomoState.running = false;
    if (pomoState.timer) clearInterval(pomoState.timer);
    pomoState.timer = null;
  }
  function pomoSetMode(mode) {
    pomoStop();
    pomoState.mode = mode;
    pomoState.total = pomoState.left = (mode === "focus" ? 25 : 5) * 60;
    pomoRender();
  }
  function pomoTick() {
    pomoState.left = (pomoState.endAt - Date.now()) / 1000;
    if (pomoState.left <= 0) {
      var doneMode = pomoState.mode;
      pomoBeep();
      toast(doneMode === "focus" ? "🍅 专注时间到，休息一下吧" : "☕ 休息结束，继续专注");
      pomoSetMode(doneMode === "focus" ? "break" : "focus");
      pomo.classList.add("open");
      return;
    }
    pomoRender();
  }
  pomoToggle.addEventListener("click", function () {
    if (pomoState.running) { pomoStop(); pomoRender(); return; }
    pomoState.running = true;
    pomoState.endAt = Date.now() + pomoState.left * 1000;
    pomoState.timer = setInterval(pomoTick, 250);
    pomoRender();
  });
  $("#pomoReset", pomo).addEventListener("click", function () { pomoSetMode(pomoState.mode); });
  $("#pomoSwitch", pomo).addEventListener("click", function () {
    pomoSetMode(pomoState.mode === "focus" ? "break" : "focus");
  });
  $("#pomoClose", pomo).addEventListener("click", function () { pomo.classList.remove("open"); });
  pomoBtn.addEventListener("click", function () { pomo.classList.toggle("open"); pomoRender(); });
  pomoRender();

  // ---------- 7. 一键分享 ----------
  var shareSiteBtn = panelBtn(toolboxPanel, "🔗 分享本站", "shareSiteBtn");
  shareSiteBtn.addEventListener("click", function () {
    var url = "https://pbizk.com/";
    var text = "Sky Glob 导航台 — 把常用的互联网，收进一页";
    if (navigator.share) {
      navigator.share({ title: "Sky Glob 导航台", text: text, url: url }).catch(function () {});
      return;
    }
    function done() { toast("🔗 已复制链接"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text + " " + url).then(done).catch(function () { fallbackCopy(); });
    } else fallbackCopy();
    function fallbackCopy() {
      var ta = document.createElement("textarea");
      ta.value = text + " " + url;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast(url); }
      ta.remove();
    }
  });

  // ---------- 6. 夜间自动皮肤 ----------
  var nightBtn = panelBtn(viewPanel, "🌙 夜间自动", "nightAutoBtn");
  var THEME_NAMES = { moonlight: "月白清晖", nebula: "星云幻境", quantum: "量子深蓝", aurora: "极光边境",
    ink: "宣纸淡墨", monet: "莫奈花园", ukiyo: "浮世绘", mist: "雾青山水", plain: "晨雾米白", dusk: "夜幕灰蓝", dataglass: "数据星图", auto: "跟随系统" };
  function nightOn() { try { return localStorage.getItem("sky_glob_night_auto") === "1"; } catch (e) { return false; } }
  function isNight() { var h = new Date().getHours(); return h >= 19 || h < 7; }
  function applyNight() {
    var html = document.documentElement;
    var pref = html.getAttribute("data-theme-pref") || "moonlight";
    var label = document.getElementById("themeLabel");
    if (nightOn() && isNight()) {
      html.setAttribute("data-theme", "nebula");
      if (label) label.textContent = "星云幻境";
    } else {
      var resolved = pref === "auto"
        ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "nebula" : "moonlight")
        : pref;
      html.setAttribute("data-theme", resolved);
      if (label && THEME_NAMES[pref]) label.textContent = THEME_NAMES[pref];
    }
    nightBtn.classList.toggle("active", nightOn());
    nightBtn.textContent = "🌙 夜间自动" + (nightOn() ? "（开）" : "（关）");
  }
  nightBtn.addEventListener("click", function () {
    try { localStorage.setItem("sky_glob_night_auto", nightOn() ? "0" : "1"); } catch (e) {}
    applyNight();
    toast(nightOn() ? "🌙 夜间自动已开（19:00–07:00 深色）" : "🌙 夜间自动已关，恢复你的皮肤");
  });
  new MutationObserver(function () { if (nightOn()) setTimeout(applyNight, 60); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme-pref"] });
  setInterval(applyNight, 60000);
  applyNight();

  // ---------- 2. 回到顶部 ----------
  var backTop = document.createElement("button");
  backTop.className = "back-top"; backTop.type = "button";
  backTop.textContent = "↑"; backTop.title = "回到顶部";
  backTop.setAttribute("aria-label", "回到顶部");
  document.body.appendChild(backTop);
  backTop.addEventListener("click", smoothTop);
  var scrollTick = false;
  window.addEventListener("scroll", function () {
    if (scrollTick) return; scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      backTop.classList.toggle("show", window.scrollY > 600);
    });
  }, { passive: true });

  // ---------- 1. 移动端底部导航 ----------
  var nav = document.createElement("nav");
  nav.className = "mobile-nav";
  nav.setAttribute("aria-label", "移动导航");
  nav.innerHTML =
    '<button type="button" data-act="top"><span class="mn-icon">⬆</span><span>回顶部</span></button>' +
    '<button type="button" data-act="cats"><span class="mn-icon">🗂</span><span>分类</span></button>' +
    '<button type="button" data-act="search"><span class="mn-icon">🔍</span><span>搜索</span></button>' +
    '<button type="button" data-act="tools"><span class="mn-icon">🧰</span><span>工具箱</span></button>' +
    '<button type="button" data-act="admin"><span class="mn-icon">🕹</span><span>控制台</span></button>';
  document.body.appendChild(nav);
  function scrollToEl(el) {
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
  nav.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button[data-act]") : null;
    if (!b) return;
    $all("button", nav).forEach(function (x) { x.classList.toggle("active", x === b); });
    var act = b.getAttribute("data-act");
    if (act === "top") smoothTop();
    else if (act === "cats") scrollToEl($(".toolbar"));
    else if (act === "search") {
      scrollToEl($(".search-box"));
      setTimeout(function () {
        var input = document.getElementById("searchInput");
        if (input) input.focus();
      }, reduced ? 0 : 350);
    } else if (act === "tools") {
      var panel = panelOf("toolsBtn");
      var wrap = panel && panel.closest ? panel.closest(".group-wrap") : null;
      var toggle = wrap ? $(".group-toggle", wrap) : null;
      if (panel && !panel.classList.contains("open") && toggle) toggle.click();
      scrollToEl(wrap || $(".sort-controls"));
    } else if (act === "admin") {
      var admin = document.getElementById("adminBtn");
      if (admin) admin.click();
    }
  });

  // ---------- 5. 搜索建议下拉 ----------
  var searchForm = document.getElementById("searchForm");
  var searchInput = document.getElementById("searchInput");
  if (searchForm && searchInput) {
    var pop = document.createElement("div");
    pop.className = "suggest-pop";
    document.body.appendChild(pop);
    function sgPlace() {
      var r = searchForm.getBoundingClientRect();
      pop.style.setProperty("position", "fixed", "important");
      pop.style.setProperty("left", r.left + "px", "important");
      pop.style.setProperty("top", (r.bottom + 8) + "px", "important");
      pop.style.setProperty("width", r.width + "px", "important");
      pop.style.setProperty("right", "auto", "important");
      pop.style.setProperty("z-index", "2000", "important");
    }
    window.addEventListener("scroll", function () { if (sgOpen) sgPlace(); }, true);
    window.addEventListener("resize", function () { if (sgOpen) sgPlace(); });
    function sgSolidBg() {
      var bg = "";
      try { bg = getComputedStyle(document.documentElement).getPropertyValue("--bg-base").trim(); } catch (e) {}
      pop.style.setProperty("background-color", bg || "#141a24", "important");
      pop.style.setProperty("background-image", "none", "important");
      pop.style.setProperty("opacity", "1", "important");
    }
    sgSolidBg();
    var sgItems = [], sgSel = -1, sgOpen = false;
    var BANG_HINTS = [
      ["!gh ", "GitHub 搜代码"], ["!g ", "Google 搜索"], ["!b ", "Bing 搜索"],
      ["!yt ", "YouTube 搜视频"], ["!w ", "维基百科"], ["!bd ", "百度搜索"], ["!ddg ", "DuckDuckGo"]
    ];
    function sgClose() { sgOpen = false; sgSel = -1; pop.classList.remove("open"); }
    function sgRender() {
      var q = searchInput.value.trim();
      var sections = [];
      if (q.charAt(0) === "!") {
        var hints = BANG_HINTS.filter(function (h) { return h[0].indexOf(q) === 0 || q.length <= 1; });
        if (hints.length) sections.push({ head: "命令", items: hints.map(function (h) {
          return { kind: "⌘", label: h[0].trim(), hint: h[1], run: function () {
            searchInput.value = h[0]; searchInput.focus();
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
          } };
        }) });
      } else if (!q) {
        var hist = loadJSON("sky_glob_search_history", []).slice(0, 5);
        if (hist.length) sections.push({ head: "搜索历史", items: hist.map(function (h) {
          return { kind: "🕘", label: h, hint: "", run: function () {
            searchInput.value = h; searchInput.focus();
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
          } };
        }) });
        var clicks = loadJSON("sky_glob_clicks", {});
        var hot = (sitesCache || []).filter(function (site) { return clicks[site.url] > 0; })
          .sort(function (a, b) { return clicks[b.url] - clicks[a.url]; }).slice(0, 5);
        if (hot.length) sections.push({ head: "热门站点", items: hot.map(siteItem) });
      } else {
        var ql = q.toLowerCase();
        var matches = (sitesCache || []).filter(function (site) {
          return (site.title + " " + site.domain + " " + site.category).toLowerCase().indexOf(ql) >= 0;
        }).slice(0, 8);
        if (matches.length) sections.push({ head: "匹配站点", items: matches.map(siteItem) });
        var histM = loadJSON("sky_glob_search_history", []).filter(function (h) {
          return h.toLowerCase().indexOf(ql) >= 0 && h !== q;
        }).slice(0, 3);
        if (histM.length) sections.push({ head: "搜索历史", items: histM.map(function (h) {
          return { kind: "🕘", label: h, hint: "", run: function () {
            searchInput.value = h; searchInput.focus();
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
          } };
        }) });
      }
      sgItems = [];
      var html = "";
      sections.forEach(function (sec) {
        html += '<div class="suggest-head">' + esc(sec.head) + "</div>";
        sec.items.forEach(function (it) {
          var i = sgItems.length; sgItems.push(it);
          html += '<button type="button" class="suggest-item' + (i === sgSel ? " sel" : "") + '" data-i="' + i + '">' +
            '<span class="sg-kind">' + it.kind + '</span><span class="sg-label">' + esc(it.label) + "</span>" +
            (it.hint ? '<span class="sg-hint">' + esc(it.hint) + "</span>" : "") + "</button>";
        });
      });
      if (!sgItems.length) { sgClose(); return; }
      pop.innerHTML = html;
      sgSolidBg();
      sgPlace();
      pop.classList.add("open"); sgOpen = true;
      $all(".suggest-item", pop).forEach(function (el) {
        el.addEventListener("mousedown", function (e) {
          e.preventDefault();
          var it = sgItems[Number(el.getAttribute("data-i"))];
          sgClose();
          if (it) it.run();
        });
        el.addEventListener("mousemove", function () {
          var i = Number(el.getAttribute("data-i"));
          if (i !== sgSel) { sgSel = i; sgPaintSel(); }
        });
      });
    }
    function siteItem(site) {
      return { kind: "🌐", label: site.title, hint: site.domain || site.category || "",
        run: function () { window.open(site.url, "_blank", "noopener"); } };
    }
    function sgPaintSel() {
      $all(".suggest-item", pop).forEach(function (el) {
        el.classList.toggle("sel", Number(el.getAttribute("data-i")) === sgSel);
      });
      var sel = $(".suggest-item.sel", pop);
      if (sel) sel.scrollIntoView({ block: "nearest" });
    }
    searchInput.addEventListener("focus", function () { loadSites(function () { sgSel = -1; sgRender(); }); });
    searchInput.addEventListener("input", function () { sgSel = -1; sgRender(); });
    searchInput.addEventListener("keydown", function (e) {
      if (!sgOpen) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        sgSel = Math.min(sgSel + 1, sgItems.length - 1); sgPaintSel();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        sgSel = Math.max(sgSel - 1, -1); sgPaintSel();
      } else if (e.key === "Enter" && sgSel >= 0 && sgItems[sgSel]) {
        e.preventDefault(); e.stopPropagation();
        var it = sgItems[sgSel]; sgClose(); it.run();
      } else if (e.key === "Escape") {
        e.preventDefault(); e.stopPropagation(); sgClose();
      }
    });
    searchForm.addEventListener("submit", sgClose);
    document.addEventListener("click", function (e) {
      if (sgOpen && !searchForm.contains(e.target) && !pop.contains(e.target)) sgClose();
    });
  }
})();
;
  (function () {
    function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    var anchor = document.querySelector(".world-clock") || document.getElementById("fxLine");
    var card = null;
    if (anchor && anchor.parentNode && !document.querySelector(".sponsor-card")) {
      card = document.createElement("div");
      card.className = "sponsor-card";
      card.innerHTML = '<div class="sp-title">📣 赞助位</div>' +
        '<div class="sp-text">广告位招租 · 云服务/AI工具/VPS 精准触达开发者</div>' +
        '<a class="sp-link" href="/advertise">查看招商 →</a>';
      anchor.parentNode.insertBefore(card, anchor.nextSibling);
    }
    fetch("/api/state").then(function (r) { return r.json(); }).then(function (d) {
      var sp = d && d.sponsor;
      if (card && sp && sp.title && sp.url) {
        card.innerHTML = '<span class="sp-tag">赞助</span>' +
          '<a class="sp-main" href="' + esc(sp.url) + '" target="_blank" rel="sponsored noopener">' +
          '<div class="sp-title">📣 ' + esc(sp.title) + '</div>' +
          (sp.text ? '<div class="sp-text">' + esc(sp.text) + '</div>' : "") + '</a>';
      }
      var aff = (d && d.affiliate) || {};
      var affItems = [
        ["vultr", "Vultr", "全球 VPS", "https://www.vultr.com/", "https://www.vultr.com/favicon.ico", "V", "#007bfc"],
        ["racknerd", "RackNerd", "高性价比 VPS", "https://www.racknerd.com/", "https://www.racknerd.com/favicon.png", "R", "#e63b2e"],
        ["namecheap", "Namecheap", "域名注册", "https://www.namecheap.com/", "https://www.namecheap.com/favicon.ico", "N", "#de3723"],
        ["bandwagon", "搬瓦工", "CN2 GIA 线路 VPS", "https://bandwagonhost.com/", "https://bandwagonhost.com/templates/organicbandwagon/images/logo.png", "搬", "#f59e0b"]
      ];
      var spCard = document.querySelector(".sponsor-card");
      if (spCard && !document.querySelector(".affiliate-card")) {
        var af = document.createElement("div");
        af.className = "affiliate-card";
        af.innerHTML = '<div class="af-title">🤝 精选推荐</div><div class="af-grid">' +
          affItems.map(function (it) {
            var u = aff[it[0]] && String(aff[it[0]]).startsWith("https://") ? aff[it[0]] : it[3];
            return '<a href="' + esc(u) + '" target="_blank" rel="sponsored noopener">' +
              '<span class="af-logo"><b style="background:' + it[6] + '">' + it[5] + '</b>' +
              '<img src="' + it[4] + '" alt="" loading="lazy" onload="this.previousSibling.style.display=\'none\'" onerror="this.remove()"></span>' +
              '<span class="af-txt">' + it[1] + '<span>' + it[2] + '</span></span></a>';
          }).join("") +
          '</div><div class="af-note">通过推荐链接注册，你的价格不变，站长可能获得返佣</div>';
        var tabsEl = document.getElementById("categoryTabs");
        if (tabsEl && tabsEl.parentNode) tabsEl.parentNode.insertBefore(af, tabsEl.nextSibling);
        else spCard.parentNode.insertBefore(af, spCard.nextSibling);
      }
      [["affVultrInput","vultr"],["affRacknerdInput","racknerd"],["affNamecheapInput","namecheap"],["affBwgInput","bandwagon"]].forEach(function (pair) {
        var el = document.getElementById(pair[0]);
        if (el && aff[pair[1]]) el.value = aff[pair[1]];
      });
      var t = document.getElementById("sponsorTitleInput");
      if (t) {
        if (sp) {
          t.value = sp.title || "";
          document.getElementById("sponsorTextInput").value = sp.text || "";
          document.getElementById("sponsorUrlInput").value = sp.url || "";
        }
        t.dataset.loaded = "1";
      }
    }).catch(function () {});
  })();

(function () {
  var open = document.getElementById("submitOpen"), modal = document.getElementById("submitModal");
  if (!open || !modal) return;
  open.addEventListener("click", function (e) { e.preventDefault(); modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); });
  document.getElementById("submitClose").addEventListener("click", function () { modal.classList.remove("open"); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("open"); });
  document.getElementById("submitSend").addEventListener("click", async function () {
    var msg = document.getElementById("submitMsg");
    msg.textContent = "提交中…";
    try {
      var r = await fetch("/api/submit", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ type: document.getElementById("submitType").value,
          title: document.getElementById("submitTitle").value,
          url: document.getElementById("submitUrl").value,
          desc: document.getElementById("submitDesc").value }) });
      var d = await r.json();
      msg.textContent = d.ok ? "已收到，审核通过后上架，谢谢！" : (d.error || "提交失败");
      if (d.ok) setTimeout(function () { modal.classList.remove("open"); }, 1500);
    } catch (e) { msg.textContent = "网络错误，请重试"; }
  });
  var subsBtn = document.getElementById("subsBtn");
  if (subsBtn) subsBtn.addEventListener("click", async function () {
    var box = document.getElementById("adminExtra");
    box.style.display = "block"; box.textContent = "加载中…";
    try {
      var pwd = sessionStorage.getItem("sky_glob_admin_pwd") || "";
      var r = await fetch("/api/admin/submissions", { headers: { Authorization: "Bearer " + pwd } });
      var d = await r.json();
      if (!d.ok) { box.textContent = d.error || "加载失败"; return; }
      var pend = d.submissions.filter(function (x) { return x.status === "pending"; });
      if (!pend.length) { box.textContent = "没有待审提交（共 " + d.submissions.length + " 条记录）"; return; }
      box.innerHTML = "";
      pend.forEach(function (x) {
        var row = document.createElement("div");
        row.style.cssText = "display:flex;gap:8px;align-items:center;margin:6px 0;flex-wrap:wrap;";
        var label = document.createElement("span");
        label.textContent = (x.type === "report" ? "🚩 " : "🌐 ") + x.title + " · " + x.url + (x.desc ? " · " + x.desc : "");
        row.appendChild(label);
        ["approve", "reject"].forEach(function (act) {
          var b = document.createElement("button");
          b.className = "mini-btn"; b.textContent = act === "approve" ? "收录" : "忽略";
          b.addEventListener("click", async function () {
            var cat = act === "approve" && x.type === "site" ? prompt("收录到哪个分类？（AI 与开发/云与域名/网络与代理/实用工具/创作与灵感）", "实用工具") : "";
            if (act === "approve" && x.type === "site" && cat === null) return;
            await fetch("/api/admin/submissions/action", { method: "POST",
              headers: { "content-type": "application/json", Authorization: "Bearer " + pwd },
              body: JSON.stringify({ id: x.id, action: act, category: cat }) });
            row.remove();
          });
          row.appendChild(b);
        });
        box.appendChild(row);
      });
    } catch (e) { box.textContent = "网络错误"; }
  });
})();

(function () {
  var btn = document.getElementById("modeToggle");
  if (!btn) return;
  function label() {
    var lite = document.documentElement.getAttribute("data-mode") === "lite";
    btn.textContent = lite ? "🌠 星尘模式" : "🚀 星舰模式";
    btn.title = lite ? "星尘模式：简洁版，点击切换星舰全功能" : "星舰模式：全功能版，点击切换星尘简洁";
  }
  btn.addEventListener("click", function () {
    var lite = document.documentElement.getAttribute("data-mode") === "lite";
    var next = lite ? "full" : "lite";
    var main = document.querySelector(".container");
    if (main) { main.style.transition = "opacity .14s ease"; main.style.opacity = "0"; }
    setTimeout(function () {
      document.documentElement.setAttribute("data-mode", next);
      try { localStorage.setItem("sky_glob_mode", next); } catch (e) {}
      label();
      if (window.skyToast) window.skyToast(next === "lite" ? "已切换星尘模式（简洁版）" : "已切换星舰模式（全功能版）");
      requestAnimationFrame(function () { if (main) main.style.opacity = "1"; });
    }, 150);
  });
  label();
  function tickClock() {
    var hero = document.querySelector(".hero");
    if (!hero) return;
    var d = new Date();
    var fc = document.getElementById("funClock");
    if (fc) fc.textContent = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    hero.setAttribute("data-clock", String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"));
  }
  function tickFun() {
    var d = new Date();
    var fd = document.getElementById("funDate"), ft = document.getElementById("funTime");
    if (fd) fd.textContent = d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日 星期" + "日一二三四五六"[d.getDay()];
    if (ft) ft.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) { return String(n).padStart(2, "0"); }).join(":");
  }
  var quotes = ["宜探索","宜收藏","宜出发","宜专注","宜分享","宜尝试新工具","宜整理书签"];
  var q = document.getElementById("funQuoteLabel");
  if (q) q.textContent = quotes[new Date().getDate() % quotes.length];
  new Promise(function(r){("requestIdleCallback" in window)?requestIdleCallback(r,{timeout:3000}):setTimeout(r,900);}).then(function(){return fetch("/api/today");}).then(function (r) { return r.json(); }).then(function (j) {
    var w = document.getElementById("funVisitors");
    if (w && j.ok) w.textContent = j.visitors;
  }).catch(function () {});
  tickClock(); tickFun(); setInterval(tickClock, 20000); setInterval(tickFun, 1000);
})();
