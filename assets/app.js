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

    function setAdminTip(msg, ok = true) {
      adminStatus.innerHTML = '<span class="' + (ok ? "status-ok" : "status-err") + '">' + escapeHtml(msg) + "</span>";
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
      { id: "auto", name: "跟随系统", icon: "◑", swatch: "linear-gradient(135deg,#f2f5f9 50%,#070512 50%)" },
    ];
    const themeMenu = document.getElementById("themeMenu");

    function resolveTheme(id) {
      if (id !== "auto") return id;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "nebula" : "moonlight";
    }
    function currentTheme() {
      const pref = htmlEl.getAttribute("data-theme-pref") || htmlEl.getAttribute("data-theme");
      return THEMES.find((t) => t.id === pref) || THEMES.find((t) => t.id === "dusk") || THEMES[0];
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

    document.getElementById("logoutBtn").addEventListener("click", () => {
      adminPassword = "";
      sessionStorage.removeItem(STORAGE_KEYS.adminPwd);
      loginBox.style.display = "block";
      editorBox.style.display = "none";
      setAdminTip("已退出登录");
    });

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
                category: l.category || "导入书签", badge: (l.badge || "NEW").slice(0, 5).toUpperCase(),
                accent: l.accent || "#6366f1",
              });
              if (!parsed.categories.includes(l.category || "导入书签")) parsed.categories.push(l.category || "导入书签");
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
            parsed.links.push({
              title: (m[2] || url).trim().slice(0, 60), desc: "从浏览器书签导入", url,
              category: "导入书签", badge: "IMP", accent: "#6366f1",
            });
            added++;
          }
          if (added && !parsed.categories.includes("导入书签")) parsed.categories.push("导入书签");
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


    function showExtra(text) {
      const el = document.getElementById("adminExtra");
      el.style.display = "block";
      el.textContent = text;
    }
    async function saveSettings(extra) {
      const body = {
        tgToken: document.getElementById("tgTokenInput").value.trim(),
        tgChatId: document.getElementById("tgChatInput").value.trim(),
        nezhaToken: document.getElementById("nezhaTokenInput").value.trim(),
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
        if (data.ok) {
          var lines = ["最近 7 天 PV / UV"];
          var uvMap = {};
          if (data.analytics) data.analytics.uv.forEach((r) => { uvMap[r.day] = r.n; });
          data.days.forEach((d) => lines.push(d.date + "  PV " + d.pv + "  UV " + (uvMap[d.date] || 0)));
          if (data.analytics) {
            var sec = (title, rows, key) => {
              lines.push("", title);
              if (!rows.length) lines.push("（暂无数据，新统计从今天开始）");
              rows.forEach((r) => lines.push("  " + r[key] + "  " + (r.n !== undefined ? r.n : r.pv)));
            };
            sec("来源（7天）", data.analytics.sources, "val");
            sec("国家/地区（7天）", data.analytics.countries, "val");
            sec("设备（7天）", data.analytics.devices, "val");
            sec("热门页面（7天）", data.analytics.topPaths, "path");
          }
          showExtra(lines.join("\n"));
          return;
        }
      } catch (e) {}
      const top = Object.entries(clickMap).sort((a, b) => b[1] - a[1]).slice(0, 10);
      const total = Object.values(clickMap).reduce((a, b) => a + b, 0);
      showExtra("总点击 " + total + " 次 · 星标 " + starredSet.size + " 个\n" +
        (top.length ? top.map(([u, n], i) => {
          const item = CONFIG.links.find((l) => l.url === u);
          return (i + 1) + ". " + (item ? item.title : u) + "  " + n + " 次";
        }).join("\n") : "暂无点击数据"));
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
    engineSelect.value = CONFIG.defaultSearchEngine || "google";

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
          renderTabs();
          renderCards();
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

    function renderCards() {
      const q = searchQuery.trim().toLowerCase();
      const indexed = CONFIG.links.map((item, idx) => ({ item, idx }));
      const filtered = indexed.filter(({ item }) => {
        const isStarred = starredSet.has(item.url);
        const matchCat = activeCategory === "全部" || (activeCategory === FAV_TAB ? isStarred : item.category === activeCategory);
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
        const msg = activeCategory === FAV_TAB ? "还没有星标收藏站点，点击卡片右上角 ☆ 即可置顶。" : "没有匹配的书签，按 Enter 可直接搜索网页。";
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
    function resize() { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; }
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
      if (now - lastFrame < 33) return; // 约 30fps，肉眼无差，省一半绘制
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

      fetch("/api/probe-summary")
        .then((r) => r.json())
        .then((d) => {
          if (!d.ok) return;
          const strip = document.getElementById("probeStrip");
          const text = document.getElementById("probeStripText");
          if (!strip || !text) return;
          text.innerHTML =
            "域名探针 <strong>" + d.online + "/" + d.total + " 在线</strong>" +
            (d.avgLatencyMs != null ? " · 平均延迟 <strong>" + d.avgLatencyMs + "ms</strong>" : "");
          strip.hidden = false;
        })
        .catch(() => {});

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
        span.textContent = "📍 " + cityName + " " + (icons[d.code] || "") + " " + d.temp + "°C ▾";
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
      fetch("/api/weather").then((r) => r.json()).then((d) => { weatherData = d; renderMeta(); }).catch(() => {});
      const langSel2 = document.getElementById("langSelect");
      if (langSel2) langSel2.addEventListener("change", () => { uiLang = langSel2.value; renderMeta(); });

      // 汇率小条（侧边栏底部）
      fetch("/api/fx?d=" + new Date().toISOString().slice(0, 10) + "&cc=" + (function(){ try { var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; var m = {"Asia/Shanghai":"CN","Asia/Chongqing":"CN","Asia/Hong_Kong":"HK","Asia/Taipei":"TW","Asia/Tokyo":"JP","Asia/Singapore":"SG","Asia/Seoul":"KR","Europe/Berlin":"DE","Europe/Paris":"FR","Europe/London":"GB","America/New_York":"US","America/Chicago":"US","America/Denver":"US","America/Los_Angeles":"US","Australia/Sydney":"AU","America/Toronto":"CA","Europe/Zurich":"CH","Asia/Kolkata":"IN","Europe/Moscow":"RU","Europe/Amsterdam":"NL","Europe/Rome":"IT","Europe/Madrid":"ES","Europe/Lisbon":"PT","Europe/Warsaw":"PL","Europe/Stockholm":"SE"}; return m[tz] || ""; } catch(e){ return ""; } })()).then((r) => r.json()).then((d) => {
        const line = document.getElementById("fxLine");
        if (!d.ok || !line) return;
        line.innerHTML = '<div class="fx-title">💱 美元汇率 <span>兑人民币</span></div>' +
          '<div class="fx-row"><span>🇺🇸 美元 USD</span><b>' + d.usdCny + '</b></div>' +
          '<div class="fx-row"><span>🇪🇺 欧元 EUR</span><b>' + d.eurCny + '</b></div>' +
          '<div class="fx-row local"><span>📍 ' + (d.localCode === "CNY" ? "美元兑人民币" : "当地 " + d.localName + " " + d.localCode) + '</span><b>' + (d.localCode === "CNY" ? d.usdCny : (d.localCny || "-")) + '</b></div>';
        line.title = "汇率日期 " + (d.date || "");
        line.hidden = false;
      }).catch(() => {});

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

      // Nezha 状态带
      fetch("/api/nezha-summary").then((r) => r.json()).then((d) => {
        const strip = document.getElementById("nezhaStrip");
        const text = document.getElementById("nezhaStripText");
        if (!strip || !text || !d.ok) return;
        if (d.configured) {
          text.innerHTML = "Nezha 节点 <strong>" + d.online + "/" + d.total + " 在线</strong>" +
            (d.avgCpu != null ? " · 平均 CPU <strong>" + d.avgCpu + "%</strong>" : "");
          if (d.online < d.total) strip.classList.add("alert");
        } else {
          text.innerHTML = "Nezha 面板 <strong>Sky-Glob</strong>（后台填 API Token 后显示节点状态）";
        }
        strip.hidden = false;
      }).catch(() => {});

      // 探针异常时状态带变红
      setTimeout(() => {
        const t = document.getElementById("probeStripText");
        const strip = document.getElementById("probeStrip");
        if (t && strip) {
          const m = t.textContent.match(/(\d+)\/(\d+) 在线/);
          if (m && m[1] !== m[2]) strip.classList.add("alert");
        }
      }, 2500);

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
    var DICT = [
      ["43 个精选站点 · 死链自动巡检 · 一键自部署到 Cloudflare", "43 curated sites · dead-link patrol · one-click self-host on Cloudflare", "厳選43サイト · リンク切れ自動巡回 · Cloudflareにワンクリック自己ホスト", "엄선 43개 사이트 · 죽은 링크 자동 점검 · Cloudflare 원클릭 셀프호스팅", "43 sites sélectionnés · patrouille anti-liens morts · auto-hébergement Cloudflare en un clic", "43 kuratierte Sites · Dead-Link-Patrouille · One-Click Self-Hosting auf Cloudflare", "43 sitios seleccionados · patrulla de enlaces muertos · autoalojamiento en Cloudflare con un clic", "43 siti selezionati · pattuglia link morti · self-host su Cloudflare in un clic", "43 sites selecionados · patrulha de links mortos · self-host no Cloudflare em um clique", "43 отобранных сайта · патруль мёртвых ссылок · self-host на Cloudflare в один клик", "43 geselecteerde sites · dead-link patrouille · one-click self-host op Cloudflare", "43 wybrane strony · patrol martwych linków · self-host na Cloudflare jednym kliknięciem", "43 utvalda sajter · patrull för döda länkar · one-click self-host på Cloudflare"],
      ["边缘在线", "Edge online", "エッジオンライン", "엣지 온라인", "Edge en ligne", "Edge online", "Edge en línea", "Edge online", "Edge online", "Edge онлайн", "Edge online", "Edge online", "Edge online"],
      ["个站点", "sites", "サイト", "개 사이트", "sites", "Sites", "sitios", "siti", "sites", "сайтов", "sites", "stron", "sajter"],
      ["套皮肤", "Skins", "スキン", "스킨", "Thèmes", "Designs", "Temas", "Temi", "Temas", "Тем", "Thema's", "Motywy", "Teman"],
      ["连载小说《觉醒协议》", "Novel: Awakening Protocol", "連載小説『覚醒プロトコル』", "연재소설 《각성 프로토콜》", "Roman : Protocole d'éveil", "Roman: Erwachungsprotokoll", "Novela: Protocolo del despertar", "Romanzo: Protocollo del risveglio", "Romance: Protocolo do Despertar", "Роман «Протокол пробуждения»", "Roman: Ontwakingsprotocol", "Powieść: Protokół przebudzenia", "Roman: Uppvaknandeprotokollet"],
      ["嵌入徽章", "Embed badge", "バッジを埋め込む", "배지 삽입", "Badge à intégrer", "Badge einbetten", "Insignia para insertar", "Badge da incorporare", "Selo para incorporar", "Встроить значок", "Badge insluiten", "Osadź odznakę", "Bädda in märke"],
      ["＋ 收藏到 Sky Glob", "＋ Bookmark to Sky Glob", "＋ Sky Glob にブックマーク", "＋ Sky Glob에 북마크", "＋ Marquer dans Sky Glob", "＋ Zu Sky Glob", "＋ Guardar en Sky Glob", "＋ Salva in Sky Glob", "＋ Salvar no Sky Glob", "＋ В Sky Glob", "＋ Naar Sky Glob", "＋ Do Sky Glob", "＋ Till Sky Glob"],
      ["关于作者", "About the author", "作者について", "저자 소개", "À propos de l'auteur", "Über den Autor", "Sobre el autor", "L'autore", "Sobre o autor", "Об авторе", "Over de auteur", "O autorze", "Om författaren"],
      ["运行状态", "Status", "ステータス", "상태", "État", "Status", "Estado", "Stato", "Status", "Статус", "Status", "Status", "Status"],
      ["通过推荐链接注册，你的价格不变，站长可能获得返佣", "Sign up via these links at no extra cost; the site may earn a commission", "紹介リンク経由でも料金は変わりません。運営者に報酬が入る場合があります", "추천 링크로 가입해도 가격은 같으며, 운영자가 수수료를 받을 수 있습니다", "Inscrivez-vous via ces liens sans surcoût ; le site peut toucher une commission", "Anmeldung über diese Links ohne Mehrkosten; die Seite kann eine Provision erhalten", "Regístrate con estos enlaces sin coste extra; el sitio puede ganar una comisión", "Iscriviti tramite questi link senza costi extra; il sito può guadagnare una commissione", "Registe-se por estes links sem custo extra; o site pode ganhar comissão", "Регистрация по ссылкам без доплаты; сайт может получить комиссию", "Aanmelden via deze links kost niets extra; de site kan commissie krijgen", "Rejestracja przez te linki bez dopłat; strona może otrzymać prowizję", "Registrera dig via länkarna utan extra kostnad; sidan kan få provision"],
      ["广告位招租 · 云服务/AI工具/VPS 精准触达开发者", "Ad space available · Reach developers with cloud / AI tools / VPS", "広告枠募集中 · クラウド/AIツール/VPSで開発者に届く", "광고 자리 모집 · 클라우드/AI 도구/VPS로 개발자에게 도달", "Espace pub disponible · Touchez les développeurs (cloud / IA / VPS)", "Werbefläche frei · Entwickler erreichen (Cloud / KI-Tools / VPS)", "Espacio publicitario · Llega a desarrolladores (nube / IA / VPS)", "Spazio pubblicitario · Raggiungi gli sviluppatori (cloud / IA / VPS)", "Espaço publicitário · Alcance desenvolvedores (cloud / IA / VPS)", "Рекламное место · Достигайте разработчиков (облако / ИИ / VPS)", "Advertentieruimte · Bereik ontwikkelaars (cloud / AI / VPS)", "Miejsce reklamowe · Dotrzyj do programistów (chmura / AI / VPS)", "Annonsplats ledig · Nå utvecklare (moln / AI-verktyg / VPS)"],
      ["美元兑人民币", "USD to CNY", "米ドル対人民元", "달러 대 위안", "USD vers CNY", "USD zu CNY", "USD a CNY", "USD in CNY", "USD para CNY", "USD к CNY", "USD naar CNY", "USD do CNY", "USD till CNY"],
      ["美元汇率", "USD exchange rates", "米ドル為替レート", "달러 환율", "Taux de change USD", "USD-Wechselkurse", "Tipos de cambio USD", "Cambio USD", "Câmbio USD", "Курсы USD", "USD-wisselkoersen", "Kursy USD", "USD-växelkurser"],
      ["兑人民币", "to CNY", "対人民元", "위안 환율", "vers CNY", "zu CNY", "a CNY", "in CNY", "para CNY", "к CNY", "naar CNY", "do CNY", "till CNY"],
      ["精选推荐", "Featured picks", "おすすめ", "추천", "Sélection", "Empfehlungen", "Destacados", "Consigliati", "Destaques", "Рекомендации", "Aanbevolen", "Polecane", "Rekommenderat"],
      ["全球 VPS", "Global VPS", "グローバルVPS", "글로벌 VPS", "VPS mondial", "Globale VPS", "VPS global", "VPS globale", "VPS global", "Глобальный VPS", "Wereldwijde VPS", "Globalny VPS", "Global VPS"],
      ["高性价比 VPS", "Great-value VPS", "コスパVPS", "가성비 VPS", "VPS bon rapport qualité-prix", "VPS mit Top-Preis-Leistung", "VPS con gran relación calidad-precio", "VPS ottimo rapporto qualità-prezzo", "VPS com ótimo custo-benefício", "Выгодный VPS", "Voordelige VPS", "Opłacalny VPS", "Prisvärd VPS"],
      ["CN2 GIA 线路 VPS", "CN2 GIA route VPS", "CN2 GIA回線VPS", "CN2 GIA 회선 VPS", "VPS route CN2 GIA", "VPS mit CN2-GIA-Route", "VPS ruta CN2 GIA", "VPS rotta CN2 GIA", "VPS rota CN2 GIA", "VPS с маршрутом CN2 GIA", "VPS CN2 GIA-route", "VPS trasa CN2 GIA", "VPS CN2 GIA-rutt"],
      ["域名注册", "Domain registration", "ドメイン登録", "도메인 등록", "Enregistrement de domaines", "Domainregistrierung", "Registro de dominios", "Registrazione domini", "Registo de domínios", "Регистрация доменов", "Domeinregistratie", "Rejestracja domen", "Domänregistrering"],
      ["搬瓦工", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost", "BandwagonHost"],
      ["视图设置", "View settings", "表示設定", "보기 설정", "Affichage", "Ansicht", "Vista", "Visualizzazione", "Visualização", "Вид", "Weergave", "Widok", "Visning"],
      ["中国 · 北京", "China · Beijing", "中国・北京", "중국 · 베이징", "Chine · Pékin", "China · Peking", "China · Pekín", "Cina · Pechino", "China · Pequim", "Китай · Пекин", "China · Peking", "Chiny · Pekin", "Kina · Peking"],
      ["美国 · 纽约", "USA · New York", "米国・ニューヨーク", "미국 · 뉴욕", "États-Unis · New York", "USA · New York", "EE. UU. · Nueva York", "USA · New York", "EUA · Nova York", "США · Нью-Йорк", "VS · New York", "USA · Nowy Jork", "USA · New York"],
      ["德国 · 柏林", "Germany · Berlin", "ドイツ・ベルリン", "독일 · 베를린", "Allemagne · Berlin", "Deutschland · Berlin", "Alemania · Berlín", "Germania · Berlino", "Alemanha · Berlim", "Германия · Берлин", "Duitsland · Berlijn", "Niemcy · Berlin", "Tyskland · Berlin"],
      ["法国 · 巴黎", "France · Paris", "フランス・パリ", "프랑스 · 파리", "France · Paris", "Frankreich · Paris", "Francia · París", "Francia · Parigi", "França · Paris", "Франция · Париж", "Frankrijk · Parijs", "Francja · Paryż", "Frankrike · Paris"],
      ["当地", "Local", "現地", "현지", "Local", "Lokal", "Local", "Locale", "Local", "Местное", "Lokaal", "Lokalnie", "Lokal"],
      ["汇率日期", "Rate date", "レート日付", "환율 날짜", "Date du taux", "Kursdatum", "Fecha del tipo", "Data del cambio", "Data do câmbio", "Дата курса", "Koersdatum", "Data kursu", "Kursdatum"],
      ["觉醒协议", "Awakening Protocol", "覚醒プロトコル", "각성 프로토콜", "Protocole d'éveil", "Erwachensprotokoll", "Protocolo del despertar", "Protocollo del risveglio", "Protocolo do Despertar", "Протокол пробуждения", "Ontwakingsprotocol", "Protokół przebudzenia", "Uppvaknandeprotokollet"],
      ["建站指南", "Site Guides", "サイト構築ガイド", "사이트 구축 가이드", "Guides de site", "Website-Guides", "Guías de sitios", "Guide per siti", "Guias de sites", "Гайды по сайтам", "Sitegidsen", "Przewodniki", "Webbguider"],
      ["原创", "Original", "オリジナル", "오리지널", "Original", "Original", "Original", "Originale", "Original", "Оригинал", "Origineel", "Oryginał", "Original"],
      ["连载", "Serial", "連載", "연재", "Série", "Serie", "Serie", "Serie", "Série", "Серия", "Serie", "Seria", "Serie"],
      ["广告位招租", "Ad space available", "広告枠募集中", "광고 자리 모집", "Espace pub disponible", "Werbefläche frei", "Espacio publicitario", "Spazio pubblicitario", "Espaço publicitário", "Рекламное место", "Advertentieruimte", "Miejsce reklamowe", "Annonsplats ledig"],
      ["查看招商", "Advertise with us", "広告掲載について", "광고 안내 보기", "Voir les offres pub", "Werbung schalten", "Ver publicidad", "Pubblicità", "Ver publicidade", "Реклама у нас", "Adverteren", "Reklama", "Annonsera"],
      ["代部署", "Deploy for me", "代行デプロイ", "대행 배포", "Déploiement", "Deployment", "Despliegue", "Deploy", "Deploy", "Деплой", "Deployment", "Wdrożenie", "Driftsättning"],
      ["广告招商", "Advertise", "広告掲載", "광고 모집", "Publicité", "Werbung", "Publicidad", "Pubblicità", "Publicidade", "Реклама", "Adverteren", "Reklama", "Annonsering"],
      ["赞助位", "Sponsored", "スポンサー枠", "스폰서 자리", "Sponsorisé", "Gesponsert", "Patrocinado", "Sponsorizzato", "Patrocinado", "Спонсор", "Gesponsord", "Sponsorowane", "Sponsrat"],
      ["赞助", "Sponsored", "スポンサー", "스폰서", "Sponsorisé", "Gesponsert", "Patrocinado", "Sponsorizzato", "Patrocinado", "Спонсор", "Gesponsord", "Sponsorowane", "Sponsrat"],
      ["取消置顶", "Unpin", "ピン留め解除", "고정 해제", "Désépingler", "Lösen", "Desfijar", "Sblocca", "Desafixar", "Открепить", "Losmaken", "Odepnij", "Lossa"],
      ["置顶站点", "Pin site", "サイトをピン留め", "사이트 고정", "Épingler le site", "Seite anheften", "Fijar sitio", "Fissa sito", "Fixar site", "Закрепить сайт", "Site vastzetten", "Przypnij stronę", "Fäst webbplats"],
      ["分享本站", "Share this site", "このサイトを共有", "이 사이트 공유", "Partager ce site", "Diese Seite teilen", "Compartir este sitio", "Condividi questo sito", "Partilhar este site", "Поделиться сайтом", "Deel deze site", "Udostępnij tę stronę", "Dela denna sida"],
      ["已复制链接", "Link copied", "リンクをコピーしました", "링크 복사됨", "Lien copié", "Link kopiert", "Enlace copiado", "Link copiato", "Link copiado", "Ссылка скопирована", "Link gekopieerd", "Skopiowano link", "Länk kopierad"],
      ["夜间自动", "Night auto", "夜間自動", "야간 자동", "Nuit auto", "Nacht-Automatik", "Noche automática", "Notte automatica", "Noite automática", "Ночной авто", "Nacht automatisch", "Tryb nocny auto", "Natt auto"],
      ["番茄钟", "Pomodoro", "ポモドーロ", "포모도로", "Pomodoro", "Pomodoro", "Pomodoro", "Pomodoro", "Pomodoro", "Помодоро", "Pomodoro", "Pomodoro", "Pomodoro"],
      ["工具箱", "Toolbox", "ツールボックス", "도구상자", "Boîte à outils", "Werkzeugkasten", "Caja de herramientas", "Cassetta degli attrezzi", "Caixa de ferramentas", "Инструменты", "Gereedschapskist", "Skrzynka narzędzi", "Verktygslåda"],
      ["搜索历史", "Search history", "検索履歴", "검색 기록", "Historique de recherche", "Suchverlauf", "Historial de búsqueda", "Cronologia ricerche", "Histórico de pesquisa", "История поиска", "Zoekgeschiedenis", "Historia wyszukiwania", "Sökhistorik"],
      ["热门站点", "Popular sites", "人気サイト", "인기 사이트", "Sites populaires", "Beliebte Seiten", "Sitios populares", "Siti popolari", "Sites populares", "Популярные сайты", "Populaire sites", "Popularne strony", "Populära webbplatser"],
      ["匹配站点", "Matching sites", "一致するサイト", "일치하는 사이트", "Sites correspondants", "Passende Seiten", "Sitios coincidentes", "Siti corrispondenti", "Sites correspondentes", "Подходящие сайты", "Overeenkomende sites", "Pasujące strony", "Matchande webbplatser"],
      ["开始专注", "Start focus", "集中開始", "집중 시작", "Commencer", "Fokus starten", "Empezar a concentrarse", "Inizia a concentrarti", "Começar a focar", "Начать фокус", "Start focus", "Rozpocznij skupienie", "Starta fokus"],
      ["休息一下", "Take a break", "休憩", "휴식", "Pause", "Pause machen", "Descansar", "Pausa", "Descansar", "Отдохнуть", "Pauze nemen", "Zrób przerwę", "Ta en paus"],
      ["专注时间到", "Focus time is up", "集中時間終了", "집중 시간 종료", "Temps de concentration terminé", "Fokuszeit vorbei", "Tiempo de concentración terminado", "Tempo di concentrazione finito", "Tempo de foco terminado", "Время фокуса вышло", "Focustijd voorbij", "Koniec czasu skupienia", "Fokustiden är slut"],
      ["休息结束", "Break is over", "休憩終了", "휴식 종료", "Pause terminée", "Pause vorbei", "Descanso terminado", "Pausa finita", "Descanso terminado", "Перерыв окончен", "Pauze voorbij", "Koniec przerwy", "Pausen är slut"],
      ["回顶部", "Top", "トップ", "맨 위", "Haut", "Nach oben", "Arriba", "Su", "Topo", "Наверх", "Top", "Góra", "Top"],
      ["命令面板", "Command palette", "コマンドパレット", "명령 팔레트", "Palette de commandes", "Befehlspalette", "Paleta de comandos", "Palette comandi", "Paleta de comandos", "Палитра команд", "Commandopalet", "Paleta poleceń", "Kommandopalett"],
      ["常用直达", "Quick access", "クイックアクセス", "빠른 실행", "Accès rapide", "Schnellzugriff", "Acceso rápido", "Accesso rapido", "Acesso rápido", "Быстрый доступ", "Snelle toegang", "Szybki dostęp", "Snabbåtkomst"],
      ["专注模式", "Focus mode", "集中モード", "집중 모드", "Mode concentration", "Fokusmodus", "Modo enfoque", "Modalità focus", "Modo foco", "Режим фокуса", "Focusmodus", "Tryb skupienia", "Fokusläge"],
      ["便签", "Notes", "メモ", "메모", "Notes", "Notizen", "Notas", "Note", "Notas", "Заметки", "Notities", "Notatki", "Anteckningar"],
      ["分享图", "Share image", "シェア画像", "공유 이미지", "Image de partage", "Teilen-Bild", "Imagen para compartir", "Immagine condivisione", "Imagem de partilha", "Картинка для шаринга", "Deelafbeelding", "Obraz do udostępnienia", "Delningsbild"],
      ["世界时钟", "World clock", "世界時計", "세계 시계", "Horloge mondiale", "Weltuhr", "Reloj mundial", "Orologio mondiale", "Relógio mundial", "Мировые часы", "Wereldklok", "Zegar światowy", "Världsklocka"],
      ["东京", "Tokyo", "東京", "도쿄", "Tokyo", "Tokio", "Tokio", "Tokyo", "Tóquio", "Токио", "Tokio", "Tokio", "Tokyo"],
      ["法兰克福", "Frankfurt", "フランクフルト", "프랑크푸르트", "Francfort", "Frankfurt", "Fráncfort", "Francoforte", "Frankfurt", "Франкфурт", "Frankfurt", "Frankfurt", "Frankfurt"],
      ["美西", "US West", "米国西部", "미국 서부", "Ouest américain", "US-West", "Oeste de EE. UU.", "Ovest USA", "Oeste dos EUA", "Запад США", "Westkust USA", "Zachodnie USA", "USA:s västkust"],
      ["切换分类", "Switch category", "カテゴリ切替", "카테고리 전환", "Changer de catégorie", "Kategorie wechseln", "Cambiar categoría", "Cambia categoria", "Mudar categoria", "Сменить категорию", "Categorie wisselen", "Zmień kategorię", "Byt kategori"],
      ["切换皮肤", "Switch theme", "テーマ切替", "테마 전환", "Changer de thème", "Design wechseln", "Cambiar tema", "Cambia tema", "Mudar tema", "Сменить тему", "Thema wisselen", "Zmień motyw", "Byt tema"],
      ["切换语言", "Switch language", "言語切替", "언어 전환", "Changer de langue", "Sprache wechseln", "Cambiar idioma", "Cambia lingua", "Mudar idioma", "Сменить язык", "Taal wisselen", "Zmień język", "Byt språk"],
      ["打开小工具", "Open tools", "ツールを開く", "도구 열기", "Ouvrir les outils", "Werkzeuge öffnen", "Abrir herramientas", "Apri strumenti", "Abrir ferramentas", "Открыть инструменты", "Tools openen", "Otwórz narzędzia", "Öppna verktyg"],
      ["打开控制台", "Open console", "コンソールを開く", "콘솔 열기", "Ouvrir la console", "Konsole öffnen", "Abrir consola", "Apri console", "Abrir console", "Открыть консоль", "Console openen", "Otwórz konsolę", "Öppna konsolen"],
      ["回到顶部", "Back to top", "トップへ戻る", "맨 위로", "Retour en haut", "Nach oben", "Volver arriba", "Torna su", "Voltar ao topo", "Наверх", "Naar boven", "Wróć na górę", "Till toppen"],
      ["随机逛逛", "Random site", "ランダムサイト", "랜덤 사이트", "Site aléatoire", "Zufällige Seite", "Sitio aleatorio", "Sito casuale", "Site aleatório", "Случайный сайт", "Willekeurige site", "Losowa strona", "Slumpmässig sida"],
      ["今日星运", "Today's fortune", "今日の運勢", "오늘의 운세", "Horoscope du jour", "Tageshoroskop", "Fortuna de hoy", "Fortuna di oggi", "Fortuna de hoje", "Гороскоп на сегодня", "Daghoroscoop", "Horoskop na dziś", "Dagens horoskop"],
      ["输入命令、站点、皮肤…", "Type a command, site, theme…", "コマンド・サイト・テーマを入力…", "명령·사이트·테마 입력…", "Commande, site, thème…", "Befehl, Seite, Design…", "Comando, sitio, tema…", "Comando, sito, tema…", "Comando, site, tema…", "Команда, сайт, тема…", "Commando, site, thema…", "Polecenie, strona, motyw…", "Kommando, sajt, tema…"],
      ["已自动保存", "Auto-saved", "自動保存済み", "자동 저장됨", "Enregistré automatiquement", "Automatisch gespeichert", "Guardado automáticamente", "Salvato automaticamente", "Guardado automaticamente", "Автосохранено", "Automatisch opgeslagen", "Zapisano automatycznie", "Autosparat"],
      ["字数", "Characters", "文字数", "글자 수", "Caractères", "Zeichen", "Caracteres", "Caratteri", "Caracteres", "Символов", "Tekens", "Znaków", "Tecken"],
      ["没有匹配的结果", "No matches", "一致する結果がありません", "일치하는 결과 없음", "Aucun résultat", "Keine Treffer", "Sin resultados", "Nessun risultato", "Sem resultados", "Нет совпадений", "Geen resultaten", "Brak wyników", "Inga träffar"],
      ["把常用的互联网 · 收进一页", "Your everyday internet, on one page", "いつものインターネットを、一枚に", "자주 쓰는 인터넷을 한 페이지에", "Votre internet du quotidien, en une page", "Ihr tägliches Internet auf einer Seite", "Tu internet de cada día, en una página", "Il tuo internet quotidiano, in una pagina", "A sua internet do dia a dia, numa página", "Ваш повседневный интернет — на одной странице", "Je dagelijkse internet, op één pagina", "Twój codzienny internet na jednej stronie", "Ditt dagliga internet, på en sida"],
      ["把常用的互联网", "Your everyday internet,", "いつものインターネットを、", "자주 쓰는 인터넷을,", "Votre internet du quotidien,", "Ihr tägliches Internet,", "Tu internet de cada día,", "Il tuo internet quotidiano,", "A sua internet do dia a dia,", "Ваш повседневный интернет,", "Je dagelijkse internet,", "Twój codzienny internet,", "Ditt dagliga internet,"],
      ["收进一页。", "on one page.", "一枚に。", "한 페이지에.", "en une page.", "auf einer Seite.", "en una página.", "in una pagina.", "numa página.", "на одной странице.", "op één pagina.", "na jednej stronie.", "på en sida."],
      ["Sky Glob 是运行在 Cloudflare 边缘网络上的个人导航台：AI 与开发、云与域名、网络代理、实用工具、创作灵感，一页直达。站点全部实测清理，星标与热度云端同步，十一套皮肤随心切换——打开即用，不绕路。", "Sky Glob is a personal navigation portal on Cloudflare's edge network: AI & dev, cloud & domains, network & proxy, utilities and creative inspiration, all on one page. Every site is live-checked, stars and heat sync to the cloud, and 11 skins switch freely — open and go.", "Sky Glob は Cloudflare のエッジネットワーク上の個人ナビゲーションです。AI・開発、クラウド・ドメイン、ネットワーク、便利ツール、創作のインスピレーションを一枚に。サイトは実測済み、スターと利用頻度はクラウド同期、11種のスキン切替対応。", "Sky Glob은 Cloudflare 엣지 네트워크의 개인 내비게이션 포털입니다. AI·개발, 클라우드·도메인, 네트워크, 유틸리티, 창작 영감을 한 페이지에. 모든 사이트 실측 완료, 즐겨찾기와 사용 빈도 클라우드 동기화, 스킨 11종 전환 가능.", "Sky Glob est un portail de navigation personnel sur le réseau edge de Cloudflare : IA & dev, cloud & domaines, réseau & proxy, utilitaires et inspiration créative, le tout en une page. Chaque site est vérifié en direct, favoris et fréquence se synchronisent, 11 thèmes au choix — ouvrez et partez.", "Sky Glob ist ein persönliches Navigationsportal im Cloudflare-Edge-Netzwerk: KI & Entwicklung, Cloud & Domains, Netzwerk & Proxy, Werkzeuge und kreative Inspiration auf einer Seite. Alle Seiten live geprüft, Favoriten und Nutzung synchronisiert, 11 Designs — öffnen und los.", "Sky Glob es un portal de navegación personal en la red edge de Cloudflare: IA y desarrollo, nube y dominios, red y proxy, utilidades e inspiración creativa en una página. Sitios verificados en vivo, favoritos y frecuencia sincronizados, 11 temas — abre y listo.", "Sky Glob è un portale di navigazione personale sulla rete edge di Cloudflare: IA e sviluppo, cloud e domini, rete e proxy, strumenti e ispirazione creativa in una pagina. Siti verificati dal vivo, preferiti e frequenza sincronizzati, 11 temi — apri e vai.", "Sky Glob é um portal de navegação pessoal na rede edge da Cloudflare: IA e desenvolvimento, nuvem e domínios, rede e proxy, utilitários e inspiração criativa numa página. Sites verificados ao vivo, favoritos e frequência sincronizados, 11 temas — abra e vá.", "Sky Glob — личный навигационный портал в edge-сети Cloudflare: ИИ и разработка, облако и домены, сеть и прокси, инструменты и творческое вдохновение на одной странице. Сайты проверены вживую, избранное и частота синхронизируются, 11 тем — откройте и вперёд.", "Sky Glob is een persoonlijk navigatieportaal op het edge-netwerk van Cloudflare: AI & ontwikkeling, cloud & domeinen, netwerk & proxy, tools en creatieve inspiratie, alles op één pagina. Elke site is live gecontroleerd, sterren en gebruik synchroniseren naar de cloud en 11 thema's wisselen vrij — open en ga.", "Sky Glob to osobisty portal nawigacyjny w sieci edge Cloudflare: AI i programowanie, chmura i domeny, sieć i proxy, narzędzia i kreatywna inspiracja — wszystko na jednej stronie. Każda strona jest sprawdzana na żywo, gwiazdki i częstotliwość synchronizują się z chmurą, a 11 motywów można dowolnie zmieniać — otwórz i działaj.", "Sky Glob är en personlig navigationsportal på Cloudflares edge-nätverk: AI & utveckling, moln & domäner, nätverk & proxy, verktyg och kreativ inspiration, allt på en sida. Varje webbplats kontrolleras live, stjärnor och användning synkas till molnet och 11 teman kan bytas fritt — öppna och kör."],
      ["搜索站点（支持拼音首字母、!gh 命令），Enter 打开首个结果", "Search sites (pinyin initials, !gh commands), Enter opens the first result", "サイト検索（ピンイン頭文字、!gh コマンド）、Enter で最初の結果を開く", "사이트 검색(병음 이니셜, !gh 명령), Enter로 첫 결과 열기", "Rechercher des sites (initiales pinyin, commandes !gh), Entrée ouvre le premier résultat", "Seiten suchen (Pinyin-Initialen, !gh-Befehle), Enter öffnet das erste Ergebnis", "Buscar sitios (iniciales pinyin, comandos !gh), Enter abre el primer resultado", "Cerca siti (iniziali pinyin, comandi !gh), Invio apre il primo risultato", "Pesquisar sites (iniciais pinyin, comandos !gh), Enter abre o primeiro resultado", "Поиск сайтов (инициалы пиньинь, команды !gh), Enter открывает первый результат", "Zoek sites (pinyin-initialen, !gh-commando's), Enter opent het eerste resultaat", "Szukaj stron (inicjały pinyin, komendy !gh), Enter otwiera pierwszy wynik", "Sök webbplatser (pinyin-initialer, !gh-kommandon), Enter öppnar första resultatet"],
      ["点击跳过", "Click to skip", "クリックでスキップ", "클릭하여 건너뛰기", "Cliquer pour passer", "Klicken zum Überspringen", "Clic para saltar", "Clicca per saltare", "Clique para saltar", "Нажмите, чтобы пропустить", "Klik om over te slaan", "Kliknij, aby pominąć", "Klicka för att hoppa över"],
      ["控制台", "Console", "コンソール", "콘솔", "Console", "Konsole", "Consola", "Console", "Consola", "Консоль", "Console", "Konsola", "Konsol"],
      ["皮肤", "Theme", "テーマ", "테마", "Thème", "Design", "Tema", "Tema", "Tema", "Тема", "Thema", "Motyw", "Tema"],
      ["精选站点", "Curated sites", "厳選サイト", "엄선 사이트", "Sites sélectionnés", "Ausgewählte Seiten", "Sitios seleccionados", "Siti selezionati", "Sites selecionados", "Отобранные сайты", "Geselecteerde sites", "Wybrane strony", "Utvalda webbplatser"],
      ["分类页签", "Categories", "カテゴリ", "카테고리", "Catégories", "Kategorien", "Categorías", "Categorie", "Categorias", "Категории", "Categorieën", "Kategorie", "Kategorier"],
      ["套皮肤", "Skins", "スキン", "스킨", "Thèmes", "Designs", "Temas", "Temi", "Temas", "Тем", "Thema's", "Motywy", "Teman"],
      ["云端同步", "Cloud sync", "クラウド同期", "클라우드 동기화", "Sync cloud", "Cloud-Sync", "Sync en la nube", "Sync cloud", "Sync na nuvem", "Облачная синхронизация", "Cloudsynchronisatie", "Synchronizacja z chmurą", "Molnsynk"],
      ["本地", "Local", "ローカル", "로컬", "Local", "Lokal", "Local", "Locale", "Local", "Локально", "Lokaal", "Lokalnie", "Lokalt"],
      ["边缘节点", "Edge node", "エッジノード", "엣지 노드", "Nœud edge", "Edge-Knoten", "Nodo edge", "Nodo edge", "Nó edge", "Edge-узел", "Edge-knoop", "Węzeł edge", "Edge-nod"],
      ["点击重播光轨", "Replay light trail", "光の軌跡を再生", "빛 궤적 다시 보기", "Rejouer la traînée lumineuse", "Lichtspur erneut abspielen", "Reproducir estela de luz", "Riproduci scia luminosa", "Reproduzir rasto de luz", "Повторить световой след", "Lichtspoor opnieuw afspelen", "Odtwórz smugę światła", "Spela upp ljusspåret igen"],
      ["协议", "Protocol", "プロトコル", "프로토콜", "Protocole", "Protokoll", "Protocolo", "Protocollo", "Protocolo", "Протокол", "Protocol", "Protokół", "Protokoll"],
      ["加密", "Encryption", "暗号化", "암호화", "Chiffrement", "Verschlüsselung", "Cifrado", "Crittografia", "Encriptação", "Шифрование", "Versleuteling", "Szyfrowanie", "Kryptering"],
      ["同步", "Sync", "同期", "동기화", "Sync", "Sync", "Sync", "Sync", "Sync", "Синхронизация", "Sync", "Sync", "Synk"],
      ["KV 已绑定", "KV bound", "KV 接続済み", "KV 연결됨", "KV lié", "KV verbunden", "KV vinculado", "KV collegato", "KV ligado", "KV подключён", "KV gekoppeld", "KV połączone", "KV anslutet"],
      ["本地模式", "Local mode", "ローカルモード", "로컬 모드", "Mode local", "Lokaler Modus", "Modo local", "Modalità locale", "Modo local", "Локальный режим", "Lokale modus", "Tryb lokalny", "Lokalt läge"],
      ["访问 IP", "Visitor IP", "アクセス IP", "접속 IP", "IP visiteur", "Besucher-IP", "IP del visitante", "IP visitatore", "IP do visitante", "IP посетителя", "Bezoekers-IP", "IP odwiedzającego", "Besökar-IP"],
      ["域名探针加载中…", "Loading domain probe…", "ドメインプローブ読込中…", "도메인 프로브 로딩 중…", "Chargement de la sonde de domaines…", "Domain-Sonde lädt…", "Cargando sonda de dominios…", "Caricamento sonda domini…", "A carregar sonda de domínios…", "Загрузка зонда доменов…", "Domeinprobe laden…", "Ładowanie sondy domen…", "Laddar domänsond…"],
      ["查看探针 →", "View probe →", "プローブを見る →", "프로브 보기 →", "Voir la sonde →", "Sonde ansehen →", "Ver sonda →", "Vedi sonda →", "Ver sonda →", "Открыть зонд →", "Bekijk probe →", "Zobacz sondę →", "Visa sond →"],
      ["打开面板 →", "Open panel →", "パネルを開く →", "패널 열기 →", "Ouvrir le panneau →", "Panel öffnen →", "Abrir panel →", "Apri pannello →", "Abrir painel →", "Открыть панель →", "Open paneel →", "Otwórz panel →", "Öppna panel →"],
      ["常用排序", "By usage", "利用頻度順", "사용 빈도순", "Par usage", "Nach Nutzung", "Por uso", "Per utilizzo", "Por uso", "По использованию", "Op gebruik", "Według użycia", "Efter användning"],
      ["默认排序", "Default order", "デフォルト順", "기본 순서", "Ordre par défaut", "Standardreihenfolge", "Orden predeterminado", "Ordine predefinito", "Ordem padrão", "Порядок по умолчанию", "Standaardvolgorde", "Domyślna kolejność", "Standardordning"],
      ["舒适布局", "Comfortable", "ゆったり", "넓은 레이아웃", "Confortable", "Komfortabel", "Cómodo", "Comodo", "Confortável", "Просторно", "Ruim", "Wygodny", "Bekväm"],
      ["紧凑布局", "Compact", "コンパクト", "조밀한 레이아웃", "Compact", "Kompakt", "Compacto", "Compatto", "Compacto", "Компактно", "Compact", "Kompaktowy", "Kompakt"],
      ["列表布局", "List", "リスト", "목록 레이아웃", "Liste", "Liste", "Lista", "Elenco", "Lista", "Список", "Lijst", "Lista", "Lista"],
      ["沉浸模式", "Immersive", "没入モード", "몰입 모드", "Immersif", "Immersiv", "Inmersivo", "Immersivo", "Imersivo", "Погружение", "Immersief", "Immersyjny", "Immersiv"],
      ["退出沉浸", "Exit immersive", "没入を終了", "몰입 종료", "Quitter l'immersif", "Immersiv beenden", "Salir de inmersivo", "Esci da immersivo", "Sair do imersivo", "Выйти из погружения", "Immersief verlaten", "Wyjdź z trybu immersyjnego", "Avsluta immersivt"],
      ["清热度", "Clear heat", "頻度をクリア", "빈도 초기화", "Effacer la fréquence", "Häufigkeit löschen", "Borrar frecuencia", "Cancella frequenza", "Limpar frequência", "Сбросить частоту", "Gebruik wissen", "Wyczyść częstotliwość", "Rensa användning"],
      ["已绑定 KV", "KV bound", "KV 接続済み", "KV 연결됨", "KV lié", "KV verbunden", "KV vinculado", "KV collegato", "KV ligado", "KV подключён", "KV gekoppeld", "KV połączone", "KV anslutet"],
      ["仅本地模式", "Local only", "ローカルのみ", "로컬 전용", "Local uniquement", "Nur lokal", "Solo local", "Solo locale", "Apenas local", "Только локально", "Alleen lokaal", "Tylko lokalnie", "Endast lokalt"],
      ["关于", "About", "概要", "소개", "À propos", "Info", "Acerca de", "Info", "Sobre", "О сайте", "Over", "O stronie", "Om"],
      ["状态", "Status", "ステータス", "상태", "Statut", "Status", "Estado", "Stato", "Estado", "Статус", "Status", "Status", "Status"],
      ["更新日志", "Changelog", "更新履歴", "변경 기록", "Journal des modifications", "Änderungsprotokoll", "Registro de cambios", "Registro modifiche", "Registo de alterações", "Журнал изменений", "Wijzigingslog", "Dziennik zmian", "Ändringslogg"],
      ["＋收藏到 Sky Glob", "＋Save to Sky Glob", "＋Sky Glob に保存", "＋Sky Glob에 저장", "＋Enregistrer dans Sky Glob", "＋In Sky Glob speichern", "＋Guardar en Sky Glob", "＋Salva in Sky Glob", "＋Guardar no Sky Glob", "＋Сохранить в Sky Glob", "＋Opslaan in Sky Glob", "＋Zapisz w Sky Glob", "＋Spara till Sky Glob"],
      ["AI 与开发", "AI & Dev", "AI・開発", "AI·개발", "IA & Dev", "KI & Entwicklung", "IA y desarrollo", "IA e sviluppo", "IA e desenvolvimento", "ИИ и разработка", "AI & Ontwikkeling", "AI i programowanie", "AI & utveckling"],
      ["云与域名", "Cloud & Domains", "クラウド・ドメイン", "클라우드·도메인", "Cloud & Domaines", "Cloud & Domains", "Nube y dominios", "Cloud e domini", "Nuvem e domínios", "Облако и домены", "Cloud & Domeinen", "Chmura i domeny", "Moln & domäner"],
      ["网络与代理", "Network & Proxy", "ネットワーク・プロキシ", "네트워크·프록시", "Réseau & Proxy", "Netzwerk & Proxy", "Red y proxy", "Rete e proxy", "Rede e proxy", "Сеть и прокси", "Netwerk & Proxy", "Sieć i proxy", "Nätverk & proxy"],
      ["实用工具", "Utilities", "便利ツール", "유틸리티", "Utilitaires", "Werkzeuge", "Utilidades", "Strumenti", "Utilitários", "Инструменты", "Tools", "Narzędzia", "Verktyg"],
      ["创作与灵感", "Creative", "創作・インスピレーション", "창작·영감", "Créatif", "Kreativ", "Creativo", "Creatività", "Criativo", "Творчество", "Creatief", "Kreatywność", "Kreativt"],
      ["全部", "All", "すべて", "전체", "Tout", "Alle", "Todo", "Tutto", "Tudo", "Все", "Alles", "Wszystko", "Alla"],
      ["收藏", "Favorites", "お気に入り", "즐겨찾기", "Favoris", "Favoriten", "Favoritos", "Preferiti", "Favoritos", "Избранное", "Favorieten", "Ulubione", "Favoriter"],
      ["最近访问", "Recent", "最近のアクセス", "최근 방문", "Récents", "Zuletzt besucht", "Recientes", "Recenti", "Recentes", "Недавние", "Recent", "Ostatnie", "Senaste"],
      ["搜索", "Search", "検索", "검색", "Rechercher", "Suchen", "Buscar", "Cerca", "Pesquisar", "Поиск", "Zoeken", "Szukaj", "Sök"],
      ["推荐站点", "Suggest a site", "サイトを推薦", "사이트 추천", "Proposer un site", "Seite vorschlagen", "Sugerir un sitio", "Suggerisci un sito", "Sugerir site", "Предложить сайт", "Site voorstellen", "Zaproponuj stronę", "Föreslå en sida"],
      ["推荐站点 / 报告失效", "Suggest a site / report a dead link", "サイト推薦 / リンク切れ報告", "사이트 추천 / 깨진 링크 신고", "Proposer un site / signaler un lien mort", "Seite vorschlagen / toten Link melden", "Sugerir sitio / reportar enlace roto", "Suggerisci sito / segnala link rotto", "Sugerir site / reportar link morto", "Предложить сайт / сообщить о битой ссылке", "Site voorstellen / dode link melden", "Zaproponuj stronę / zgłoś martwy link", "Föreslå sida / rapportera död länk"],
      ["提交审核", "Submit for review", "審査に提出", "검토 제출", "Soumettre", "Zur Prüfung senden", "Enviar a revisión", "Invia per revisione", "Enviar para revisão", "Отправить на проверку", "Indienen ter beoordeling", "Wyślij do weryfikacji", "Skicka för granskning"],
      ["内容", "Content", "コンテンツ", "콘텐츠", "Contenu", "Inhalt", "Contenido", "Contenuti", "Conteúdo", "Контент", "Inhoud", "Treść", "Innehåll"],
      ["服务", "Services", "サービス", "서비스", "Services", "Leistungen", "Servicios", "Servizi", "Serviços", "Услуги", "Diensten", "Usługi", "Tjänster"],
      ["订阅更新", "Subscribe", "購読", "구독", "S'abonner", "Abonnieren", "Suscribirse", "Iscriviti", "Assinar", "Подписаться", "Abonneren", "Subskrybuj", "Prenumerera"],
      ["关于作者", "About the author", "作者について", "저자 소개", "À propos de l'auteur", "Über den Autor", "Sobre el autor", "L'autore", "Sobre o autor", "Об авторе", "Over de auteur", "O autorze", "Om författaren"],
      ["运行状态", "Status", "ステータス", "상태", "État", "Status", "Estado", "Stato", "Status", "Статус", "Status", "Status", "Status"],
      ["＋ 收藏到 Sky Glob", "＋ Bookmark to Sky Glob", "＋ Sky Glob にブックマーク", "＋ Sky Glob에 북마크", "＋ Marquer dans Sky Glob", "＋ Zu Sky Glob", "＋ Guardar en Sky Glob", "＋ Salva in Sky Glob", "＋ Salvar no Sky Glob", "＋ В Sky Glob", "＋ Naar Sky Glob", "＋ Do Sky Glob", "＋ Till Sky Glob"],
      ["🌠 星尘模式", "🌠 Stardust mode", "🌠 星屑", "🌠 별먼지", "🌠 Poussière d'étoiles", "🌠 Sternenstaub", "🌠 Polvo estelar", "🌠 Polvere di stelle", "🌠 Poeira estelar", "🌠 Звёздная пыль", "🌠 Sterrenstof", "🌠 Gwiezdny pył", "🌠 Stjärnstoft"],
      ["🚀 星舰模式", "🚀 Starship mode", "🚀 スターシップ", "🚀 스타십", "🚀 Vaisseau", "🚀 Raumschiff", "🚀 Nave estelar", "🚀 Astronave", "🚀 Nave estelar", "🚀 Звездолёт", "🚀 Sterrenschip", "🚀 Statek kosmiczny", "🚀 Rymdskepp"],
      ["收进一页", "all on one page", "すべてを1ページに", "한 페이지에 모두", "tout sur une page", "alles auf einer Seite", "todo en una página", "tutto in una pagina", "tudo numa página", "всё на одной странице", "alles op één pagina", "wszystko na jednej stronie", "allt på en sida"],
      ["德国", "Germany", "ドイツ", "독일", "Allemagne", "Deutschland", "Alemania", "Germania", "Alemanha", "Германия", "Duitsland", "Niemcy", "Tyskland"],
      ["中国", "China", "中国", "중국", "Chine", "China", "China", "Cina", "China", "Китай", "China", "Chiny", "Kina"],
      ["美国", "United States", "アメリカ", "미국", "États-Unis", "USA", "Estados Unidos", "Stati Uniti", "Estados Unidos", "США", "Verenigde Staten", "Stany Zjednoczone", "USA"],
      ["日本", "Japan", "日本", "일본", "Japon", "Japan", "Japón", "Giappone", "Japão", "Япония", "Japan", "Japonia", "Japan"],
      ["新加坡", "Singapore", "シンガポール", "싱가포르", "Singapour", "Singapur", "Singapur", "Singapore", "Singapura", "Сингапур", "Singapore", "Singapur", "Singapore"],
      ["在线", "online", "オンライン", "온라인", "en ligne", "online", "en línea", "online", "online", "онлайн", "online", "online", "online"],
      ["平均延迟", "avg latency", "平均遅延", "평균 지연", "latence moy.", "Ø Latenz", "latencia media", "latenza media", "latência média", "средняя задержка", "gem. latentie", "śr. opóźnienie", "gen. latens"],
      ["节点", "nodes", "ノード", "노드", "nœuds", "Knoten", "nodos", "nodi", "nós", "узлов", "knopen", "węzłów", "noder"],
      ["平均 CPU", "avg CPU", "平均 CPU", "평균 CPU", "CPU moy.", "Ø CPU", "CPU media", "CPU media", "CPU média", "средний CPU", "gem. CPU", "śr. CPU", "gen. CPU"],
      ["域名探针", "Domain probe", "ドメインプローブ", "도메인 프로브", "Sonde de domaines", "Domain-Sonde", "Sonda de dominios", "Sonda domini", "Sonda de domínios", "Зонд доменов", "Domeinprobe", "Sonda domen", "Domänsond"],
      ["月白清晖", "Moonlight", "月明かり", "달빛", "Clair de lune", "Mondlicht", "Luz de luna", "Chiaro di luna", "Luar", "Лунный свет", "Maanlicht", "Blask księżyca", "Månsken"],
      ["星云幻境", "Nebula", "星雲", "성운", "Nébuleuse", "Nebel", "Nebulosa", "Nebulosa", "Nebulosa", "Туманность", "Nevel", "Mgławica", "Nebulosa"],
      ["量子深蓝", "Quantum Blue", "量子ブルー", "양자 블루", "Bleu quantique", "Quantenblau", "Azul cuántico", "Blu quantistico", "Azul quântico", "Квантовый синий", "Quantumblauw", "Kwantowy błękit", "Kvantblå"],
      ["极光边境", "Aurora", "オーロラ", "오로라", "Aurore boréale", "Polarlicht", "Aurora", "Aurora", "Aurora", "Северное сияние", "Poollicht", "Zorza polarna", "Norrsken"],
      ["宣纸淡墨", "Ink Wash", "水墨", "수묵", "Encre de Chine", "Tusche", "Tinta china", "Inchiostro", "Tinta da China", "Тушь", "Inkt", "Tusz", "Bläck"],
      ["莫奈花园", "Monet Garden", "モネの庭", "모네의 정원", "Jardin de Monet", "Monets Garten", "Jardín de Monet", "Giardino di Monet", "Jardim de Monet", "Сад Моне", "Tuin van Monet", "Ogród Moneta", "Monets trädgård"],
      ["浮世绘", "Ukiyo-e", "浮世絵", "우키요에", "Ukiyo-e", "Ukiyo-e", "Ukiyo-e", "Ukiyo-e", "Ukiyo-e", "Укиё-э", "Ukiyo-e", "Ukiyo-e", "Ukiyo-e"],
      ["雾青山水", "Misty Hills", "霧の山水", "안개 산수", "Collines brumeuses", "Neblige Hügel", "Colinas brumosas", "Colline nebbiose", "Colinas nebulosas", "Туманные холмы", "Mistige heuvels", "Mgliste wzgórza", "Dimmiga kullar"],
      ["晨雾米白", "Morning Mist", "朝霧", "아침 안개", "Brume matinale", "Morgennebel", "Niebla matinal", "Nebbia mattutina", "Névoa matinal", "Утренний туман", "Ochtendmist", "Poranna mgła", "Morgondimma"],
      ["夜幕灰蓝", "Dusk", "夕暮れ", "황혼", "Crépuscule", "Dämmerung", "Atardecer", "Crepuscolo", "Crepúsculo", "Сумерки", "Schemering", "Zmierzch", "Skymning"],
      ["跟随系统", "Follow system", "システムに従う", "시스템 따르기", "Suivre le système", "System folgen", "Seguir sistema", "Segui sistema", "Seguir sistema", "Как в системе", "Systeem volgen", "Zgodnie z systemem", "Följ systemet"],
      ["轻、快、随处可达", "Light, fast, reachable anywhere", "軽く、速く、どこからでも", "가볍고 빠르고 어디서나", "Léger, rapide, accessible partout", "Leicht, schnell, überall erreichbar", "Ligero, rápido, accesible en todas partes", "Leggero, veloce, raggiungibile ovunque", "Leve, rápido, acessível em qualquer lugar", "Лёгкий, быстрый, доступный везде", "Licht, snel, overal bereikbaar", "Lekki, szybki, dostępny wszędzie", "Lätt, snabb, nåbar överallt"],
      ["夜深了", "Late night", "夜更けです", "밤이 깊었어요", "Il se fait tard", "Späte Nacht", "Es tarde", "È notte fonda", "Já é tarde", "Глубокая ночь", "Late avond", "Późna noc", "Sen kväll"],
      ["早上好", "Good morning", "おはようございます", "좋은 아침이에요", "Bonjour", "Guten Morgen", "Buenos días", "Buongiorno", "Bom dia", "Доброе утро", "Goedemorgen", "Dzień dobry", "God morgon"],
      ["上午好", "Good morning", "おはようございます", "좋은 오전이에요", "Bonjour", "Guten Morgen", "Buenos días", "Buongiorno", "Bom dia", "Доброе утро", "Goedemorgen", "Dzień dobry", "God morgon"],
      ["中午好", "Good noon", "こんにちは", "좋은 점심이에요", "Bonjour", "Guten Tag", "Buenas tardes", "Buongiorno", "Boa tarde", "Добрый день", "Goedemiddag", "Dzień dobry", "God middag"],
      ["下午好", "Good afternoon", "こんにちは", "좋은 오후예요", "Bon après-midi", "Guten Nachmittag", "Buenas tardes", "Buon pomeriggio", "Boa tarde", "Добрый день", "Goedemiddag", "Dzień dobry", "God eftermiddag"],
      ["晚上好", "Good evening", "こんばんは", "좋은 저녁이에요", "Bonsoir", "Guten Abend", "Buenas noches", "Buonasera", "Boa noite", "Добрый вечер", "Goedenavond", "Dobry wieczór", "God kväll"],
      ["还没有星标收藏站点，点击卡片右上角 ☆ 即可置顶。", "No starred sites yet — click ☆ on a card to pin it.", "お気に入りはまだありません。カード右上の ☆ で固定できます。", "즐겨찾기한 사이트가 없습니다. 카드 오른쪽 위 ☆를 눌러 고정하세요.", "Aucun favori pour l'instant — cliquez sur ☆ pour épingler.", "Noch keine Favoriten — mit ☆ auf einer Karte anheften.", "Aún no hay favoritos: haz clic en ☆ para fijar.", "Nessun preferito: clicca ☆ per fissare.", "Ainda sem favoritos — clique em ☆ para fixar.", "Пока нет избранного — нажмите ☆ на карточке, чтобы закрепить.", "Nog geen favorieten — klik op ☆ op een kaart om vast te zetten.", "Brak ulubionych — kliknij ☆ na karcie, aby przypiąć.", "Inga favoriter ännu — klicka på ☆ på ett kort för att fästa."],
      ["没有匹配的书签，按 Enter 可直接搜索网页。", "No matching bookmarks — press Enter to search the web.", "一致するブックマークがありません。Enter でウェブ検索できます。", "일치하는 북마크가 없습니다. Enter를 눌러 웹 검색하세요.", "Aucun favori correspondant — Entrée pour chercher sur le web.", "Keine Treffer — Enter durchsucht das Web.", "Sin coincidencias: Enter busca en la web.", "Nessuna corrispondenza: Invio cerca sul web.", "Sem correspondências — Enter pesquisa na web.", "Совпадений нет — Enter выполнит веб-поиск.", "Geen overeenkomende bladwijzers — druk op Enter om op het web te zoeken.", "Brak pasujących zakładek — naciśnij Enter, aby szukać w sieci.", "Inga matchande bokmärken — tryck Enter för att söka på webben."],
      ["取消收藏", "Remove favorite", "お気に入り解除", "즐겨찾기 해제", "Retirer des favoris", "Favorit entfernen", "Quitar de favoritos", "Rimuovi preferito", "Remover favorito", "Убрать из избранного", "Favoriet verwijderen", "Usuń z ulubionych", "Ta bort favorit"],
      ["星标置顶", "Star & pin", "スターで固定", "별표로 고정", "Épingler", "Anheften", "Fijar", "Fissa", "Fixar", "Закрепить", "Ster & vastzetten", "Oznacz i przypnij", "Stjärnmärk & fäst"],
      ["KV 云端管理后台", "KV Cloud Admin", "KV クラウド管理", "KV 클라우드 관리", "Admin cloud KV", "KV-Cloud-Admin", "Admin en la nube KV", "Admin cloud KV", "Admin na nuvem KV", "Облачная админка KV", "KV-cloudbeheer", "Administracja chmury KV", "KV-molnadmin"],
      ["已启用云端存储", "Cloud storage enabled", "クラウドストレージ有効", "클라우드 저장소 활성화", "Stockage cloud activé", "Cloud-Speicher aktiviert", "Almacenamiento en la nube activado", "Archiviazione cloud attiva", "Armazenamento na nuvem ativado", "Облачное хранилище включено", "Cloudopslag ingeschakeld", "Przechowywanie w chmurze włączone", "Molnlagring aktiverad"],
      ["未绑定 KV", "KV not bound", "KV 未接続", "KV 미연결", "KV non lié", "KV nicht verbunden", "KV no vinculado", "KV non collegato", "KV não ligado", "KV не подключён", "KV niet gekoppeld", "KV niepołączone", "KV ej anslutet"],
      ["仅本地生效", "local only", "ローカルのみ有効", "로컬에서만 적용", "local uniquement", "nur lokal", "solo local", "solo locale", "apenas local", "только локально", "alleen lokaal", "tylko lokalnie", "endast lokalt"],
      ["管理员密码", "Admin password", "管理者パスワード", "관리자 비밀번호", "Mot de passe admin", "Admin-Passwort", "Contraseña de admin", "Password admin", "Palavra-passe de admin", "Пароль администратора", "Beheerderswachtwoord", "Hasło administratora", "Adminlösenord"],
      ["已配置", "Configured", "設定済み", "설정됨", "Configuré", "Konfiguriert", "Configurado", "Configurato", "Configurado", "Настроено", "Geconfigureerd", "Skonfigurowano", "Konfigurerad"],
      ["未配置", "Not configured", "未設定", "미설정", "Non configuré", "Nicht konfiguriert", "No configurado", "Non configurato", "Não configurado", "Не настроено", "Niet geconfigureerd", "Nieskonfigurowano", "Ej konfigurerad"],
      ["云端同步收藏与热度", "Sync favorites & heat", "お気に入りと頻度の同期", "즐겨찾기와 빈도 동기화", "Sync favoris & fréquence", "Favoriten & Häufigkeit synchronisieren", "Sincronizar favoritos y frecuencia", "Sincronizza preferiti e frequenza", "Sincronizar favoritos e frequência", "Синхронизация избранного и частоты", "Favorieten & gebruik synchroniseren", "Synchronizuj ulubione i częstotliwość", "Synka favoriter & användning"],
      ["推送本地到 KV", "Push local to KV", "ローカルを KV へ送信", "로컬을 KV로 푸시", "Envoyer le local vers KV", "Lokal zu KV senden", "Enviar local a KV", "Invia locale a KV", "Enviar local para KV", "Отправить локальное в KV", "Lokaal naar KV pushen", "Wyślij lokalne do KV", "Skicka lokalt till KV"],
      ["从 KV 拉取", "Pull from KV", "KV から取得", "KV에서 가져오기", "Récupérer depuis KV", "Von KV laden", "Traer desde KV", "Scarica da KV", "Buscar do KV", "Загрузить из KV", "Van KV ophalen", "Pobierz z KV", "Hämta från KV"],
      ["完整配置 JSON（保存即写入 KV）", "Full config JSON (saving writes to KV)", "完全な設定 JSON（保存で KV に書込）", "전체 설정 JSON(저장 시 KV에 기록)", "Config JSON complète (enregistrement vers KV)", "Vollständige JSON-Konfiguration (Speichern schreibt in KV)", "Config JSON completa (guardar escribe en KV)", "Config JSON completa (salvataggio in KV)", "Config JSON completa (guardar grava no KV)", "Полная конфигурация JSON (сохранение пишет в KV)", "Volledige configuratie-JSON (opslaan schrijft naar KV)", "Pełna konfiguracja JSON (zapis do KV)", "Fullständig konfigurations-JSON (sparande skriver till KV)"],
      ["保存到 KV", "Save to KV", "KV に保存", "KV에 저장", "Enregistrer dans KV", "In KV speichern", "Guardar en KV", "Salva in KV", "Guardar no KV", "Сохранить в KV", "Opslaan in KV", "Zapisz w KV", "Spara till KV"],
      ["关闭", "Close", "閉じる", "닫기", "Fermer", "Schließen", "Cerrar", "Chiudi", "Fechar", "Закрыть", "Sluiten", "Zamknij", "Stäng"],
      ["快速添加书签", "Quick add bookmark", "ブックマークを素早く追加", "북마크 빠른 추가", "Ajout rapide de favori", "Lesezeichen schnell hinzufügen", "Añadir marcador rápido", "Aggiunta rapida segnalibro", "Adicionar marcador rápido", "Быстрое добавление закладки", "Bladwijzer snel toevoegen", "Szybkie dodawanie zakładki", "Lägg till bokmärke snabbt"],
      ["使用统计", "Usage stats", "利用統計", "사용 통계", "Statistiques d'usage", "Nutzungsstatistik", "Estadísticas de uso", "Statistiche di utilizzo", "Estatísticas de uso", "Статистика использования", "Gebruiksstatistieken", "Statystyki użycia", "Användningsstatistik"],
      ["联动与安全设置", "Integrations & security", "連携とセキュリティ設定", "연동 및 보안 설정", "Intégrations & sécurité", "Integrationen & Sicherheit", "Integraciones y seguridad", "Integrazioni e sicurezza", "Integrações e segurança", "Интеграции и безопасность", "Integraties & beveiliging", "Integracje i bezpieczeństwo", "Integrationer & säkerhet"],
      ["导出配置", "Export config", "設定をエクスポート", "설정 내보내기", "Exporter la config", "Konfiguration exportieren", "Exportar config", "Esporta config", "Exportar config", "Экспорт конфигурации", "Configuratie exporteren", "Eksportuj konfigurację", "Exportera konfiguration"],
      ["导入配置", "Import config", "設定をインポート", "설정 가져오기", "Importer la config", "Konfiguration importieren", "Importar config", "Importa config", "Importar config", "Импорт конфигурации", "Configuratie importeren", "Importuj konfigurację", "Importera konfiguration"],
      ["巡检全部站点", "Check all sites", "全サイトを点検", "모든 사이트 점검", "Vérifier tous les sites", "Alle Seiten prüfen", "Revisar todos los sitios", "Controlla tutti i siti", "Verificar todos os sites", "Проверить все сайты", "Alle sites controleren", "Sprawdź wszystkie strony", "Kontrollera alla webbplatser"],
      ["登录", "Log in", "ログイン", "로그인", "Se connecter", "Anmelden", "Iniciar sesión", "Accedi", "Entrar", "Войти", "Inloggen", "Zaloguj się", "Logga in"],
      ["标题", "Title", "タイトル", "제목", "Titre", "Titel", "Título", "Titolo", "Título", "Название", "Titel", "Tytuł", "Titel"],
      ["描述", "Description", "説明", "설명", "Description", "Beschreibung", "Descripción", "Descrizione", "Descrição", "Описание", "Beschrijving", "Opis", "Beskrivning"],
      ["分类", "Category", "カテゴリ", "카테고리", "Catégorie", "Kategorie", "Categoría", "Categoria", "Categoria", "Категория", "Categorie", "Kategoria", "Kategori"],
      ["插入", "Insert", "挿入", "삽입", "Insérer", "Einfügen", "Insertar", "Inserisci", "Inserir", "Вставить", "Invoegen", "Wstaw", "Infoga"],
      ["重置", "Reset", "リセット", "초기화", "Réinitialiser", "Zurücksetzen", "Restablecer", "Reimposta", "Redefinir", "Сбросить", "Resetten", "Resetuj", "Återställ"],
      ["测试", "Test", "テスト", "테스트", "Tester", "Testen", "Probar", "Testa", "Testar", "Тест", "Testen", "Testuj", "Testa"],
      ["保存设置", "Save settings", "設定を保存", "설정 저장", "Enregistrer les réglages", "Einstellungen speichern", "Guardar ajustes", "Salva impostazioni", "Guardar definições", "Сохранить настройки", "Instellingen opslaan", "Zapisz ustawienia", "Spara inställningar"],
      ["Gemini Prompt 调试、API Key 管理与多模态实验", "Gemini prompt debugging, API keys & multimodal experiments", "Gemini プロンプト調整、APIキー管理、マルチモーダル実験", "Gemini 프롬프트 디버깅, API 키 관리, 멀티모달 실험", "Débogage de prompts Gemini, clés API et expériences multimodales", "Gemini-Prompt-Debugging, API-Schlüssel & multimodale Experimente", "Depuración de prompts Gemini, claves API y experimentos multimodales", "Debug prompt Gemini, chiavi API ed esperimenti multimodali", "Depuração de prompts Gemini, chaves API e experiências multimodais", "Отладка промптов Gemini, ключи API и мультимодальные эксперименты", "Gemini-promptdebuggen, API-sleutels & multimodale experimenten", "Debugowanie promptów Gemini, klucze API i eksperymenty multimodalne", "Gemini-promptfelsökning, API-nycklar & multimodala experiment"],
      ["Grok 模型接口文档、用量与 API 控制台", "Grok model API docs, usage & console", "Grok モデル API ドキュメント、利用量、コンソール", "Grok 모델 API 문서, 사용량, 콘솔", "Docs API Grok, usage et console", "Grok-API-Doku, Nutzung & Konsole", "Docs API de Grok, uso y consola", "Documentazione API Grok, utilizzo e console", "Docs da API Grok, uso e consola", "Документация API Grok, использование и консоль", "Grok-model-API-documentatie, gebruik & console", "Dokumentacja API Grok, użycie i konsola", "Grok-modellens API-dokumentation, användning & konsol"],
      ["OpenAI 对话、代码与多模态助手", "OpenAI chat, code & multimodal assistant", "OpenAI チャット、コード、マルチモーダル助手", "OpenAI 채팅, 코드, 멀티모달 도우미", "Assistant OpenAI : chat, code et multimodal", "OpenAI-Assistent für Chat, Code & Multimodal", "Asistente OpenAI de chat, código y multimodal", "Assistente OpenAI per chat, codice e multimodale", "Assistente OpenAI de chat, código e multimodal", "Ассистент OpenAI: чат, код и мультимодальность", "OpenAI-assistent voor chat, code & multimodaal", "Asystent OpenAI: czat, kod i multimodalność", "OpenAI-assistent för chatt, kod & multimodalt"],
      ["Anthropic 长文本、代码与分析助手", "Anthropic assistant for long text, code & analysis", "Anthropic 長文・コード・分析助手", "Anthropic 장문, 코드, 분석 도우미", "Assistant Anthropic pour textes longs, code et analyse", "Anthropic-Assistent für lange Texte, Code & Analyse", "Asistente Anthropic para textos largos, código y análisis", "Assistente Anthropic per testi lunghi, codice e analisi", "Assistente Anthropic para textos longos, código e análise", "Ассистент Anthropic для длинных текстов, кода и анализа", "Anthropic-assistent voor lange teksten, code & analyse", "Asystent Anthropic do długich tekstów, kodu i analizy", "Anthropic-assistent för långa texter, kod & analys"],
      ["国产大模型对话与 API 平台", "Chinese LLM chat & API platform", "中国製 LLM チャット＆API プラットフォーム", "중국 LLM 채팅 및 API 플랫폼", "Plateforme chinoise de chat LLM & API", "Chinesische LLM-Chat- & API-Plattform", "Plataforma china de chat LLM y API", "Piattaforma cinese di chat LLM e API", "Plataforma chinesa de chat LLM e API", "Китайская платформа чата LLM и API", "Chinees LLM-chat- & API-platform", "Chińska platforma czatu LLM i API", "Kinesisk LLM-chatt- & API-plattform"],
      ["代码仓库、开源项目追踪与 Release 检索", "Code hosting, open-source tracking & release search", "コードホスティング、OSS 追跡、リリース検索", "코드 호스팅, 오픈소스 추적, 릴리스 검색", "Hébergement de code, suivi open source et releases", "Code-Hosting, Open-Source-Tracking & Release-Suche", "Alojamiento de código, seguimiento open source y releases", "Hosting di codice, tracciamento open source e release", "Alojamento de código, acompanhamento open source e releases", "Хостинг кода, отслеживание open source и релизов", "Codehosting, open-source-tracking & releasezoeken", "Hosting kodu, śledzenie open source i wyszukiwanie wydań", "Kodhosting, open source-spårning & releasesökning"],
      ["在线正则表达式测试、分组匹配高亮与语法参考", "Online regex tester with group highlighting & syntax reference", "オンライン正規表現テスト、グループ強調、構文リファレンス", "온라인 정규식 테스트, 그룹 하이라이트, 문법 참고", "Testeur regex en ligne avec surlignage des groupes et référence", "Online-Regex-Tester mit Gruppen-Highlighting & Syntaxreferenz", "Probador de regex en línea con resaltado de grupos y referencia", "Tester regex online con evidenziazione gruppi e riferimento", "Testador de regex online com destaque de grupos e referência", "Онлайн-тестер регулярных выражений с подсветкой групп и справкой", "Online regex-tester met groepsmarkering & syntaxreferentie", "Tester regex online z podświetlaniem grup i referencją składni", "Online-regex-testare med gruppmärkning & syntaxreferens"],
      ["在线 JSON 格式化、校验、压缩与结构转换", "Online JSON formatting, validation, minifying & conversion", "オンライン JSON 整形・検証・圧縮・変換", "온라인 JSON 포맷, 검증, 압축, 변환", "Formatage, validation, minification et conversion JSON en ligne", "JSON online formatieren, validieren, minimieren & konvertieren", "Formateo, validación, minificación y conversión JSON en línea", "Formattazione, validazione, minificazione e conversione JSON online", "Formatação, validação, minificação e conversão JSON online", "Онлайн-форматирование, проверка, минификация и конвертация JSON", "Online JSON opmaken, valideren, minificeren & converteren", "Formatowanie, walidacja, minifikacja i konwersja JSON online", "Online JSON-formatering, validering, minifiering & konvertering"],
      ["在线 JavaScript 代码混淆与反逆向保护", "Online JavaScript obfuscation & anti-reverse protection", "オンライン JavaScript 難読化と逆解析対策", "온라인 JavaScript 난독화 및 역공학 방지", "Obfuscation JavaScript en ligne et protection anti-rétro-ingénierie", "Online-JavaScript-Obfuskation & Anti-Reverse-Schutz", "Ofuscación de JavaScript en línea y protección anti-ingeniería inversa", "Offuscamento JavaScript online e protezione anti-reverse", "Ofuscação de JavaScript online e proteção anti-engenharia reversa", "Онлайн-обфускация JavaScript и защита от реверс-инжиниринга", "Online JavaScript-obfuscatie & anti-reverse-bescherming", "Obfuskacja JavaScript online i ochrona przed inżynierią wsteczną", "Online JavaScript-obfuskering & anti-reverse-skydd"],
      ["纯浏览器本地运行的轻量 JS 混淆工具", "Lightweight JS obfuscator running locally in your browser", "ブラウザ内だけで動く軽量 JS 難読化ツール", "브라우저에서 로컬로 실행되는 경량 JS 난독화 도구", "Obfuscateur JS léger fonctionnant localement dans le navigateur", "Leichter JS-Obfuskator, lokal im Browser", "Ofuscador JS ligero que corre localmente en el navegador", "Offuscatore JS leggero che gira localmente nel browser", "Ofuscador JS leve executado localmente no navegador", "Лёгкий JS-обфускатор, работающий локально в браузере", "Lichte JS-obfuscator die lokaal in je browser draait", "Lekki obfuskator JS działający lokalnie w przeglądarce", "Lätt JS-obfuskator som körs lokalt i webbläsaren"],
      ["DNS 解析、Workers 边缘脚本与 SSL/TLS 策略", "DNS, Workers edge scripts & SSL/TLS policies", "DNS、Workers エッジスクリプト、SSL/TLS ポリシー", "DNS, Workers 엣지 스크립트, SSL/TLS 정책", "DNS, scripts edge Workers et politiques SSL/TLS", "DNS, Workers-Edge-Skripte & SSL/TLS-Richtlinien", "DNS, scripts edge Workers y políticas SSL/TLS", "DNS, script edge Workers e policy SSL/TLS", "DNS, scripts edge Workers e políticas SSL/TLS", "DNS, edge-скрипты Workers и политики SSL/TLS", "DNS, Workers-edge-scripts & SSL/TLS-beleid", "DNS, skrypty edge Workers i polityki SSL/TLS", "DNS, Workers edge-skript & SSL/TLS-policyer"],
      ["VPS 计算实例、网络配置与主机资源管理", "VPS instances, network config & host resources", "VPS インスタンス、ネットワーク設定、ホスト管理", "VPS 인스턴스, 네트워크 설정, 호스트 관리", "Instances VPS, configuration réseau et ressources", "VPS-Instanzen, Netzwerkkonfiguration & Host-Ressourcen", "Instancias VPS, configuración de red y recursos", "Istanze VPS, configurazione di rete e risorse", "Instâncias VPS, configuração de rede e recursos", "VPS-инстансы, настройка сети и ресурсы хоста", "VPS-instanties, netwerkconfiguratie & hostbronnen", "Instancje VPS, konfiguracja sieci i zasoby hosta", "VPS-instanser, nätverkskonfiguration & värdresurser"],
      ["Compute Engine、API 服务与项目计费中心", "Compute Engine, API services & project billing", "Compute Engine、API サービス、プロジェクト課金", "Compute Engine, API 서비스, 프로젝트 결제", "Compute Engine, services API et facturation de projet", "Compute Engine, API-Dienste & Projektabrechnung", "Compute Engine, servicios API y facturación de proyectos", "Compute Engine, servizi API e fatturazione progetti", "Compute Engine, serviços API e faturação de projetos", "Compute Engine, API-сервисы и биллинг проектов", "Compute Engine, API-services & projectfacturering", "Compute Engine, usługi API i rozliczenia projektów", "Compute Engine, API-tjänster & projektfakturering"],
      ["轻量主机环境、后台服务与配置管理", "Lightweight hosting, backend services & config", "軽量ホスティング、バックエンド、設定管理", "경량 호스팅, 백엔드 서비스, 설정 관리", "Hébergement léger, services backend et configuration", "Leichtes Hosting, Backend-Dienste & Konfiguration", "Hosting ligero, servicios backend y configuración", "Hosting leggero, servizi backend e configurazione", "Alojamento leve, serviços backend e configuração", "Лёгкий хостинг, backend-сервисы и конфигурация", "Lichte hosting, backend-services & configuratie", "Lekki hosting, usługi backend i konfiguracja", "Lätt hosting, backendtjänster & konfiguration"],
      ["前端项目自动化构建、预览与全球部署", "Frontend builds, previews & global deployment", "フロントエンドのビルド、プレビュー、世界展開", "프론트엔드 빌드, 미리보기, 글로벌 배포", "Builds frontend, aperçus et déploiement mondial", "Frontend-Builds, Vorschauen & globale Bereitstellung", "Builds frontend, vistas previas y despliegue global", "Build frontend, anteprime e deploy globale", "Builds frontend, pré-visualizações e deploy global", "Сборки фронтенда, превью и глобальный деплой", "Frontend-builds, previews & wereldwijde deployment", "Buildy frontend, podglądy i globalne wdrożenia", "Frontendbyggen, förhandsvisningar & global distribution"],
      ["域名 DNS 维护、续费与解析记录管理", "Domain DNS, renewals & record management", "ドメイン DNS、更新、レコード管理", "도메인 DNS, 갱신, 레코드 관리", "DNS de domaines, renouvellements et enregistrements", "Domain-DNS, Verlängerungen & Einträge", "DNS de dominios, renovaciones y registros", "DNS domini, rinnovi e record", "DNS de domínios, renovações e registos", "DNS доменов, продления и записи", "Domein-DNS, verlengingen & recordbeheer", "DNS domen, odnowienia i zarządzanie rekordami", "Domän-DNS, förnyelser & posthantering"],
      ["域名注册管理、账单与解析控制台", "Domain registration, billing & DNS console", "ドメイン登録、請求、DNS コンソール", "도메인 등록, 결제, DNS 콘솔", "Enregistrement de domaines, facturation et console DNS", "Domainregistrierung, Abrechnung & DNS-Konsole", "Registro de dominios, facturación y consola DNS", "Registrazione domini, fatturazione e console DNS", "Registo de domínios, faturação e consola DNS", "Регистрация доменов, биллинг и DNS-консоль", "Domeinregistratie, facturering & DNS-console", "Rejestracja domen, rozliczenia i konsola DNS", "Domänregistrering, fakturering & DNS-konsol"],
      ["loc.cc 等免费二级域名注册、NS 与 DNSSEC 管理", "Free subdomains like loc.cc, NS & DNSSEC management", "loc.cc など無料サブドメイン、NS・DNSSEC 管理", "loc.cc 등 무료 서브도메인, NS·DNSSEC 관리", "Sous-domaines gratuits type loc.cc, gestion NS & DNSSEC", "Kostenlose Subdomains wie loc.cc, NS- & DNSSEC-Verwaltung", "Subdominios gratuitos tipo loc.cc, gestión NS y DNSSEC", "Sottodomini gratuiti tipo loc.cc, gestione NS e DNSSEC", "Subdomínios gratuitos tipo loc.cc, gestão NS e DNSSEC", "Бесплатные поддомены типа loc.cc, управление NS и DNSSEC", "Gratis subdomeinen zoals loc.cc, NS- & DNSSEC-beheer", "Darmowe subdomeny jak loc.cc, zarządzanie NS i DNSSEC", "Gratis subdomäner som loc.cc, NS- & DNSSEC-hantering"],
      ["域名探针 (自建)", "Domain Probe (self-hosted)", "ドメインプローブ（自作）", "도메인 프로브(자체 구축)", "Sonde de domaines (auto-hébergée)", "Domain-Sonde (selbst gehostet)", "Sonda de dominios (propia)", "Sonda domini (self-hosted)", "Sonda de domínios (própria)", "Зонд доменов (свой)", "Domeinprobe (zelf gehost)", "Sonda domen (własna)", "Domänsond (egenhostad)"],
      ["自建域名可用性与延迟分层监控面板", "Self-hosted domain availability & layered latency monitoring", "自作ドメイン可用性・遅延階層モニタリング", "자체 도메인 가용성 및 지연 계층 모니터링", "Monitoring auto-hébergé de disponibilité et latence des domaines", "Selbst gehostetes Domain-Verfügbarkeits- & Latenz-Monitoring", "Monitoreo propio de disponibilidad y latencia de dominios", "Monitoraggio self-hosted di disponibilità e latenza domini", "Monitorização própria de disponibilidade e latência de domínios", "Свой мониторинг доступности и задержек доменов", "Zelf gehoste monitoring van domeinbeschikbaarheid & gelaagde latentie", "Własny monitoring dostępności domen i opóźnień warstwowych", "Egenhostad övervakning av domäntillgänglighet & skiktad latens"],
      ["Nezha 面板 (自建)", "Nezha Panel (self-hosted)", "Nezha パネル（自作）", "Nezha 패널(자체 구축)", "Panneau Nezha (auto-hébergé)", "Nezha-Panel (selbst gehostet)", "Panel Nezha (propio)", "Pannello Nezha (self-hosted)", "Painel Nezha (próprio)", "Панель Nezha (своя)", "Nezha-paneel (zelf gehost)", "Panel Nezha (własny)", "Nezha-panel (egenhostad)"],
      ["自建服务器监控面板，节点状态与流量一览", "Self-hosted server monitoring: node status & traffic", "自作サーバーモニタリング：ノード状態とトラフィック", "자체 서버 모니터링: 노드 상태와 트래픽", "Monitoring serveur auto-hébergé : état des nœuds et trafic", "Selbst gehostetes Server-Monitoring: Knotenstatus & Traffic", "Monitoreo de servidores propio: estado de nodos y tráfico", "Monitoraggio server self-hosted: stato nodi e traffico", "Monitorização de servidores própria: estado dos nós e tráfego", "Свой мониторинг серверов: статус узлов и трафик", "Zelf gehoste servermonitoring: knoopstatus & verkeer", "Własny monitoring serwerów: status węzłów i ruch", "Egenhostad serverövervakning: nodstatus & trafik"],
      ["IP Coffee 纯净度", "IP Coffee Purity", "IP Coffee 純度", "IP Coffee 순도", "Pureté IP Coffee", "IP-Coffee-Reinheit", "Pureza IP Coffee", "Purezza IP Coffee", "Pureza IP Coffee", "Чистота IP Coffee", "IP Coffee-zuiverheid", "Czystość IP Coffee", "IP Coffee-renhet"],
      ["IP 来源、原生性、纯净度评分与风险检测", "IP origin, nativeness, purity score & risk checks", "IP の出所、ネイティブ性、純度スコア、リスク検出", "IP 출처, 네이티브 여부, 순도 점수, 위험 검사", "Origine IP, caractère natif, score de pureté et risques", "IP-Herkunft, Nativität, Reinheits-Score & Risiken", "Origen IP, carácter nativo, puntuación de pureza y riesgos", "Origine IP, natività, punteggio di purezza e rischi", "Origem IP, caráter nativo, pontuação de pureza e riscos", "Происхождение IP, нативность, оценка чистоты и риски", "IP-herkomst, native karakter, zuiverheidsscore & risicocontroles", "Pochodzenie IP, natywność, wynik czystości i kontrole ryzyka", "IP-ursprung, nativitet, renhetspoäng & riskkontroller"],
      ["ACL4SSR 订阅转换", "ACL4SSR Subscription Converter", "ACL4SSR サブスクリプション変換", "ACL4SSR 구독 변환", "Convertisseur d'abonnement ACL4SSR", "ACL4SSR-Abo-Konverter", "Conversor de suscripción ACL4SSR", "Convertitore abbonamenti ACL4SSR", "Conversor de subscrição ACL4SSR", "Конвертер подписок ACL4SSR", "ACL4SSR-abonnementsconverter", "Konwerter subskrypcji ACL4SSR", "ACL4SSR-prenumerationskonverterare"],
      ["在线订阅格式转换，支持 Clash / V2Ray / Surge（替代已失效的 sub.ops.ci）", "Online subscription format conversion for Clash / V2Ray / Surge", "Clash / V2Ray / Surge 向けオンライン変換", "Clash / V2Ray / Surge용 온라인 구독 변환", "Conversion d'abonnements en ligne pour Clash / V2Ray / Surge", "Online-Abo-Konvertierung für Clash / V2Ray / Surge", "Conversión de suscripciones en línea para Clash / V2Ray / Surge", "Conversione abbonamenti online per Clash / V2Ray / Surge", "Conversão de subscrições online para Clash / V2Ray / Surge", "Онлайн-конвертация подписок для Clash / V2Ray / Surge", "Online conversie van abonnementsformaten voor Clash / V2Ray / Surge", "Konwersja formatów subskrypcji online dla Clash / V2Ray / Surge", "Online-konvertering av prenumerationsformat för Clash / V2Ray / Surge"],
      ["在线生成订阅链接与短链，支持远程规则定制", "Generate subscription links & short URLs with remote rules", "サブスクリプションリンクと短縮 URL 生成、リモートルール対応", "구독 링크와 단축 URL 생성, 원격 규칙 지원", "Générer des liens d'abonnement et URLs courtes avec règles distantes", "Abo-Links & Kurz-URLs mit Remote-Regeln erzeugen", "Generar enlaces de suscripción y URLs cortas con reglas remotas", "Genera link di abbonamento e URL brevi con regole remote", "Gerar links de subscrição e URLs curtos com regras remotas", "Генерация ссылок подписок и коротких URL с удалёнными правилами", "Genereer abonnementslinks & korte URL's met externe regels", "Generuj linki subskrypcji i krótkie URL-e z regułami zdalnymi", "Generera prenumerationslänkar & korta URL:er med fjärrregler"],
      ["开源订阅转换核心引擎仓库，支持自建后端", "Open-source subscription conversion engine, self-hostable", "オープンソース変換エンジン、自前バックエンド可", "오픈소스 구독 변환 엔진, 자체 백엔드 가능", "Moteur de conversion open source, auto-hébergeable", "Open-Source-Konvertierungs-Engine, selbst hostbar", "Motor de conversión open source, autoalojable", "Motore di conversione open source, self-hostable", "Motor de conversão open source, autoalojável", "Open-source движок конвертации, можно хостить самому", "Open-source conversie-engine voor abonnementen, zelf te hosten", "Silnik konwersji subskrypcji open source, do samodzielnego hostingu", "Open source-motor för prenumerationskonvertering, egenhostbar"],
      ["Dynu 端口检查", "Dynu Port Check", "Dynu ポートチェック", "Dynu 포트 검사", "Vérification de port Dynu", "Dynu-Portprüfung", "Comprobación de puertos Dynu", "Controllo porte Dynu", "Verificação de portas Dynu", "Проверка портов Dynu", "Dynu-poortcontrole", "Sprawdzanie portów Dynu", "Dynu-portkontroll"],
      ["检测公网 IP 与指定端口连通性及转发状态", "Check public IP, port connectivity & forwarding", "パブリック IP とポート接続・転送状態を検出", "공인 IP와 포트 연결 및 포워딩 상태 검사", "Vérifier IP publique, connectivité des ports et redirection", "Öffentliche IP, Port-Konnektivität & Weiterleitung prüfen", "Comprobar IP pública, conectividad de puertos y reenvío", "Controlla IP pubblico, connettività porte e inoltro", "Verificar IP público, conectividade de portas e encaminhamento", "Проверка публичного IP, доступности портов и проброса", "Controleer publiek IP, poortconnectiviteit & forwarding", "Sprawdź publiczne IP, łączność portów i przekierowanie", "Kontrollera publikt IP, portanslutning & vidarebefordran"],
      ["全球 170+ 节点 Ping / MTR / TCP / DNS / BGP 测试", "Ping / MTR / TCP / DNS / BGP tests from 170+ global nodes", "世界170+ノードから Ping / MTR / TCP / DNS / BGP テスト", "전 세계 170+ 노드에서 Ping / MTR / TCP / DNS / BGP 테스트", "Tests Ping / MTR / TCP / DNS / BGP depuis 170+ nœuds mondiaux", "Ping-/MTR-/TCP-/DNS-/BGP-Tests von 170+ Knoten weltweit", "Pruebas Ping / MTR / TCP / DNS / BGP desde 170+ nodos globales", "Test Ping / MTR / TCP / DNS / BGP da 170+ nodi globali", "Testes Ping / MTR / TCP / DNS / BGP de 170+ nós globais", "Тесты Ping / MTR / TCP / DNS / BGP со 170+ узлов по миру", "Ping- / MTR- / TCP- / DNS- / BGP-tests vanaf 170+ wereldwijde knopen", "Testy Ping / MTR / TCP / DNS / BGP z ponad 170 węzłów na świecie", "Ping- / MTR- / TCP- / DNS- / BGP-tester från 170+ globala noder"],
      ["ASN、路由与 BGP 前缀查询", "ASN, routing & BGP prefix lookup", "ASN、ルーティング、BGP プレフィックス検索", "ASN, 라우팅, BGP 프리픽스 조회", "Recherche ASN, routage et préfixes BGP", "ASN-, Routing- & BGP-Präfix-Suche", "Consulta de ASN, rutas y prefijos BGP", "Ricerca ASN, routing e prefissi BGP", "Consulta de ASN, rotas e prefixos BGP", "Поиск ASN, маршрутов и BGP-префиксов", "ASN-, routing- & BGP-prefixlookup", "Wyszukiwanie ASN, routingu i prefiksów BGP", "ASN-, routing- & BGP-prefixuppslag"],
      ["S.EE 图床（原 SM.MS）", "S.EE Image Host (ex SM.MS)", "S.EE 画像ホスト（旧 SM.MS）", "S.EE 이미지 호스트(구 SM.MS)", "Hébergeur d'images S.EE (ex SM.MS)", "S.EE-Bildhosting (ehemals SM.MS)", "Hosting de imágenes S.EE (antes SM.MS)", "Hosting immagini S.EE (ex SM.MS)", "Alojamento de imagens S.EE (ex SM.MS)", "Хостинг изображений S.EE (бывш. SM.MS)", "S.EE-beeldhosting (voorheen SM.MS)", "Hosting obrazów S.EE (dawniej SM.MS)", "S.EE-bildhosting (tidigare SM.MS)"],
      ["SM.MS 已迁移至 S.EE：图片托管、外链与文件分享", "SM.MS moved to S.EE: image hosting, hotlinks & file sharing", "SM.MS は S.EE へ移行：画像ホスティング、外リンク、ファイル共有", "SM.MS가 S.EE로 이전: 이미지 호스팅, 핫링크, 파일 공유", "SM.MS devient S.EE : hébergement d'images, liens directs et partage", "SM.MS wurde zu S.EE: Bildhosting, Hotlinks & Dateifreigabe", "SM.MS pasó a S.EE: hosting de imágenes, enlaces y archivos", "SM.MS è diventato S.EE: hosting immagini, hotlink e condivisione", "SM.MS passou a S.EE: alojamento de imagens, hotlinks e partilha", "SM.MS переехал на S.EE: хостинг изображений, хотлинки и файлы", "SM.MS verhuisde naar S.EE: beeldhosting, hotlinks & bestandsdeling", "SM.MS przeniesiono do S.EE: hosting obrazów, hotlinki i udostępnianie plików", "SM.MS flyttade till S.EE: bildhosting, hotlinks & fildelning"],
      ["免费在线图片托管，支持一键生成外链与嵌入代码", "Free image hosting with one-click hotlinks & embed codes", "無料画像ホスティング、ワンクリック外リンクと埋め込みコード", "무료 이미지 호스팅, 원클릭 핫링크와 임베드 코드", "Hébergement d'images gratuit, liens directs et codes d'intégration en un clic", "Kostenloses Bildhosting mit Hotlinks & Embed-Codes per Klick", "Hosting de imágenes gratis con enlaces y códigos de inserción en un clic", "Hosting immagini gratuito con hotlink e codici embed in un clic", "Alojamento de imagens gratuito com hotlinks e códigos embed num clique", "Бесплатный хостинг изображений: хотлинки и коды вставки в один клик", "Gratis beeldhosting met hotlinks & embedcodes in één klik", "Darmowy hosting obrazów z hotlinkami i kodami osadzania jednym kliknięciem", "Gratis bildhosting med hotlinks & inbäddningskoder med ett klick"],
      ["公开在线临时号码接收短信，适合测试与临时验证", "Public temporary numbers for SMS, for testing & quick verification", "公開一時番号で SMS 受信、テストと一時認証に", "공개 임시 번호로 SMS 수신, 테스트와 임시 인증용", "Numéros temporaires publics pour SMS, tests et vérifications rapides", "Öffentliche temporäre Nummern für SMS, Tests & schnelle Verifizierung", "Números temporales públicos para SMS, pruebas y verificación rápida", "Numeri temporanei pubblici per SMS, test e verifiche rapide", "Números temporários públicos para SMS, testes e verificação rápida", "Публичные временные номера для SMS, тестов и быстрой верификации", "Openbare tijdelijke nummers voor sms, testen & snelle verificatie", "Publiczne tymczasowe numery do SMS, testów i szybkiej weryfikacji", "Publika tillfälliga nummer för SMS, testning & snabb verifiering"],
      ["多地区临时号码与在线短信验证码查看", "Temporary numbers in many regions & online SMS codes", "多地域の一時番号とオンライン SMS コード確認", "다지역 임시 번호와 온라인 SMS 코드 확인", "Numéros temporaires multi-régions et codes SMS en ligne", "Temporäre Nummern in vielen Regionen & SMS-Codes online", "Números temporales multirregión y códigos SMS en línea", "Numeri temporanei multiregione e codici SMS online", "Números temporários multirregião e códigos SMS online", "Временные номера многих регионов и SMS-коды онлайн", "Tijdelijke nummers in veel regio's & online sms-codes", "Tymczasowe numery w wielu regionach i kody SMS online", "Tillfälliga nummer i många regioner & SMS-koder online"],
      ["编码解码、加密、哈希与数据格式转换瑞士军刀", "Swiss-army tool for encoding, crypto, hashing & data conversion", "エンコード、暗号、ハッシュ、データ変換の万能ツール", "인코딩, 암호화, 해시, 데이터 변환 만능 도구", "Couteau suisse : encodage, crypto, hachage et conversion de données", "Schweizer Taschenmesser für Kodierung, Krypto, Hashing & Datenkonvertierung", "Navaja suiza de codificación, cifrado, hash y conversión de datos", "Coltellino svizzero per codifica, crittografia, hash e conversione dati", "Canivete suíço de codificação, cripto, hash e conversão de dados", "Швейцарский нож: кодирование, крипто, хэши и конвертация данных", "Zwitsers zakmes voor codering, crypto, hashing & dataconversie", "Scyzoryk do kodowania, kryptografii, haszowania i konwersji danych", "Schweizisk armékniv för kodning, krypto, hashning & datakonvertering"],
      ["开发者常用小工具集合，本地浏览器运行", "Everyday dev tools running locally in your browser", "開発者向け小ツール集、ブラウザ内実行", "개발자용 도구 모음, 브라우저 로컬 실행", "Outils dev du quotidien, exécutés localement dans le navigateur", "Alltägliche Dev-Tools, lokal im Browser", "Herramientas dev diarias que corren localmente en el navegador", "Strumenti dev quotidiani eseguiti localmente nel browser", "Ferramentas dev do dia a dia executadas localmente no navegador", "Повседневные dev-инструменты, работающие локально в браузере", "Dagelijkse dev-tools die lokaal in je browser draaien", "Codzienne narzędzia dev działające lokalnie w przeglądarce", "Vardagliga dev-verktyg som körs lokalt i webbläsaren"],
      ["PNG / JPEG / WebP / AVIF 在线压缩", "Online PNG / JPEG / WebP / AVIF compression", "PNG / JPEG / WebP / AVIF オンライン圧縮", "PNG / JPEG / WebP / AVIF 온라인 압축", "Compression en ligne PNG / JPEG / WebP / AVIF", "Online-Komprimierung PNG / JPEG / WebP / AVIF", "Compresión en línea PNG / JPEG / WebP / AVIF", "Compressione online PNG / JPEG / WebP / AVIF", "Compressão online PNG / JPEG / WebP / AVIF", "Онлайн-сжатие PNG / JPEG / WebP / AVIF", "Online PNG- / JPEG- / WebP- / AVIF-compressie", "Kompresja PNG / JPEG / WebP / AVIF online", "Online-komprimering av PNG / JPEG / WebP / AVIF"],
      ["AI 音乐创作与节奏曲风灵感生成", "AI music creation & rhythm/style inspiration", "AI 音楽創作とリズム・曲風インスピレーション", "AI 음악 창작과 리듬·스타일 영감", "Création musicale IA et inspiration rythme/style", "KI-Musikproduktion & Rhythmus-/Stil-Inspiration", "Creación musical con IA e inspiración de ritmo/estilo", "Creazione musicale IA e ispirazione ritmo/stile", "Criação musical com IA e inspiração de ritmo/estilo", "AI-музыка и вдохновение по ритму и стилю", "AI-muziekcreatie & ritme-/stijlinspiratie", "Tworzenie muzyki AI i inspiracja rytmem/stylem", "AI-musikskapande & rytm-/stilinspiration"],
      ["AI 音乐生成与歌曲创作", "AI music generation & songwriting", "AI 音楽生成と作曲", "AI 음악 생성과 작곡", "Génération musicale IA et composition", "KI-Musikgenerierung & Songwriting", "Generación musical con IA y composición", "Generazione musicale IA e composizione", "Geração musical com IA e composição", "AI-генерация музыки и написание песен", "AI-muziekgeneratie & songwriting", "Generowanie muzyki AI i pisanie piosenek", "AI-musikgenerering & låtskrivande"],
      ["AI 图像生成与风格探索", "AI image generation & style exploration", "AI 画像生成とスタイル探索", "AI 이미지 생성과 스타일 탐색", "Génération d'images IA et exploration de styles", "KI-Bildgenerierung & Stil-Exploration", "Generación de imágenes con IA y exploración de estilos", "Generazione immagini IA ed esplorazione stili", "Geração de imagens com IA e exploração de estilos", "AI-генерация изображений и исследование стилей", "AI-beeldgeneratie & stijlverkenning", "Generowanie obrazów AI i eksploracja stylów", "AI-bildgenerering & stilutforskning"],
      ["手绘风在线白板与架构草图", "Hand-drawn style whiteboard & architecture sketches", "手描き風ホワイトボードと構成スケッチ", "손그림 스타일 화이트보드와 아키텍처 스케치", "Tableau blanc style dessiné à la main et croquis d'architecture", "Whiteboard im Handzeichnungsstil & Architektur-Skizzen", "Pizarra estilo dibujado a mano y bocetos de arquitectura", "Lavagna stile disegnato a mano e schizzi di architettura", "Quadro branco estilo desenhado à mão e esboços de arquitetura", "Доска в рукописном стиле и архитектурные наброски", "Whiteboard in handgetekende stijl & architectuurschetsen", "Tablica w stylu rysunku odręcznego i szkice architektury", "Whiteboard i handritad stil & arkitekturskisser"],
      ["浏览器内 Photoshop 平替，在线修图", "Photoshop alternative in the browser, online photo editing", "ブラウザ内 Photoshop 代替、オンライン画像編集", "브라우저 내 Photoshop 대안, 온라인 사진 편집", "Alternative à Photoshop dans le navigateur, retouche en ligne", "Photoshop-Alternative im Browser, Online-Fotobearbeitung", "Alternativa a Photoshop en el navegador, edición en línea", "Alternativa a Photoshop nel browser, fotoritocco online", "Alternativa ao Photoshop no navegador, edição online", "Альтернатива Photoshop в браузере, онлайн-редактирование фото", "Photoshop-alternatief in de browser, online fotobewerking", "Alternatywa dla Photoshopa w przeglądarce, edycja zdjęć online", "Photoshop-alternativ i webbläsaren, fotoredigering online"],
      ["网页时光机与免费数字图书馆", "Web time machine & free digital library", "ウェブタイムマシンと無料デジタル図書館", "웹 타임머신과 무료 디지털 도서관", "Machine à remonter le web et bibliothèque numérique gratuite", "Web-Zeitmaschine & kostenlose digitale Bibliothek", "Máquina del tiempo web y biblioteca digital gratuita", "Macchina del tempo web e biblioteca digitale gratuita", "Máquina do tempo web e biblioteca digital gratuita", "Веб-машина времени и бесплатная цифровая библиотека", "Webtijdmachine & gratis digitale bibliotheek", "Maszyna czasu sieci i darmowa biblioteka cyfrowa", "Webbtidsmaskin & gratis digitalt bibliotek"],
      ["边缘在线", "Edge online", "エッジオンライン", "엣지 온라인", "Edge en ligne", "Edge online", "Edge en línea", "Edge online", "Edge online", "Edge онлайн", "Edge online", "Edge online", "Edge online"],
      ["边缘", "edge", "エッジ", "엣지", "edge", "Edge", "edge", "edge", "edge", "edge", "edge", "edge", "edge"],
      ["🧰 小工具", "🧰 Tools", "🧰 ツール", "🧰 도구", "🧰 Outils", "🧰 Werkzeuge", "🧰 Herramientas", "🧰 Strumenti", "🧰 Ferramentas", "🧰 Инструменты", "🧰 Tools", "🧰 Narzędzia", "🧰 Verktyg"],
      ["三天预报", "3-day forecast", "3日間予報", "3일 예보", "Prévisions 3 jours", "3-Tage-Vorhersage", "Pronóstico de 3 días", "Previsioni 3 giorni", "Previsão de 3 dias", "Прогноз на 3 дня", "3-daagse voorspelling", "Prognoza 3-dniowa", "3-dagarsprognos"],
      ["二维码生成", "QR code generator", "QRコード生成", "QR 코드 생성", "Générateur QR", "QR-Code-Generator", "Generador QR", "Generatore QR", "Gerador QR", "Генератор QR", "QR-codegenerator", "Generator QR", "QR-kodgenerator"],
      ["密码生成", "Password generator", "パスワード生成", "비밀번호 생성", "Générateur de mot de passe", "Passwortgenerator", "Generador de contraseñas", "Generatore password", "Gerador de senhas", "Генератор паролей", "Wachtwoordgenerator", "Generator haseł", "Lösenordsgenerator"],
      ["时间戳转换", "Timestamp converter", "タイムスタンプ変換", "타임스탬프 변환", "Conversion horodatage", "Zeitstempel-Konverter", "Conversor de marcas de tiempo", "Convertitore timestamp", "Conversor de timestamp", "Конвертер меток времени", "Tijdstempelconverter", "Konwerter znaczników czasu", "Tidsstämpelomvandlare"],
      ["颜色转换", "Color converter", "カラー変換", "색상 변환", "Conversion couleur", "Farbkonverter", "Conversor de color", "Convertitore colore", "Conversor de cores", "Конвертер цветов", "Kleurconverter", "Konwerter kolorów", "Färgomvandlare"],
      ["美元", "USD", "米ドル", "달러", "USD", "USD", "USD", "USD", "USD", "USD", "USD", "USD", "USD"],
      ["欧元", "EUR", "ユーロ", "유로", "EUR", "EUR", "EUR", "EUR", "EUR", "EUR", "EUR", "EUR", "EUR"],
      ["日元(100)", "JPY(100)", "円(100)", "엔(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)"]
    ];
    var LANGS = ["zh", "en", "ja", "ko", "fr", "de", "es", "it", "pt", "ru", "nl", "pl", "sv"];
    var stored = null;
    try { stored = localStorage.getItem("sky_glob_lang"); } catch (e) {}
    var lang = LANGS.indexOf(stored) >= 0 ? stored : "en";
    var originals = new WeakMap();
    var applying = false;

    function translateText(text, idx) {
      var out = text;
      for (var i = 0; i < DICT.length; i++) {
        if (out.indexOf(DICT[i][0]) >= 0) out = out.split(DICT[i][0]).join(DICT[i][idx]);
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
          if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE" || p.tagName === "OPTION") return NodeFilter.FILTER_REJECT;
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
    if (sel) sel.addEventListener("change", function () {
      lang = sel.value;
      try { localStorage.setItem("sky_glob_lang", lang); } catch (e) {}
      apply();
    });
    apply();
    setTimeout(apply, 600);
    setTimeout(apply, 2000);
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
      if (document.activeElement === input || input.value) return;
      pi = (pi + 1) % phrases.length; input.placeholder = phrases[pi];
    }, 4500);
  }
  // 6 卡片 3D 倾斜
  if (!reduced && matchMedia("(hover: hover)").matches) {
    var ticking = false;
    document.addEventListener("mousemove", function (e) {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var card = e.target.closest ? e.target.closest("a.card") : null;
        document.querySelectorAll("a.card.tilting").forEach(function (c) { if (c !== card) { c.classList.remove("tilting"); c.style.transform = ""; } });
        if (!card) return;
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
    g.fillText(nSites + " 精选站点 · 5 分类 · 11 套皮肤 · 13 种语言", 84, 512);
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
    ink: "宣纸淡墨", monet: "莫奈花园", ukiyo: "浮世绘", mist: "雾青山水", plain: "晨雾米白", dusk: "夜幕灰蓝", auto: "跟随系统" };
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
    searchForm.appendChild(pop);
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
      if (sgOpen && !searchForm.contains(e.target)) sgClose();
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
        ["vultr", "Vultr", "全球 VPS", "https://www.vultr.com/"],
        ["racknerd", "RackNerd", "高性价比 VPS", "https://www.racknerd.com/"],
        ["namecheap", "Namecheap", "域名注册", "https://www.namecheap.com/"],
        ["bandwagon", "搬瓦工", "CN2 GIA 线路 VPS", "https://bandwagonhost.com/"]
      ];
      var spCard = document.querySelector(".sponsor-card");
      if (spCard && !document.querySelector(".affiliate-card")) {
        var af = document.createElement("div");
        af.className = "affiliate-card";
        af.innerHTML = '<div class="af-title">🤝 精选推荐</div><div class="af-grid">' +
          affItems.map(function (it) {
            var u = aff[it[0]] && String(aff[it[0]]).startsWith("https://") ? aff[it[0]] : it[3];
            return '<a href="' + esc(u) + '" target="_blank" rel="sponsored noopener">' + it[1] + '<span>' + it[2] + '</span></a>';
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
      requestAnimationFrame(function () { if (main) main.style.opacity = "1"; });
    }, 150);
  });
  label();
})();
