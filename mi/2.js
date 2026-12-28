!function(){
function isQQ(){
  var ua = navigator.userAgent.toLowerCase();
  // 排除独立 QQ 浏览器（仅 qqbrowser 不带 mqqbrowser 的视为外部浏览器）
  if(ua.indexOf('qqbrowser') !== -1 && ua.indexOf('mqqbrowser') === -1) return false;
  // 排除微信，避免误判
  if(ua.indexOf('micromessenger') !== -1) return false;
  // QQ 内置 WebView 特征：iOS mqq；安卓 QQ/版本号、V1_AND_SQ、MQQBrowser
  return ua.indexOf('mqq') !== -1
      || /qq\/\d/.test(ua)
      || ua.indexOf('v1_and_sq') !== -1
      || ua.indexOf('mqqbrowser') !== -1;
}
function goPrev(){
  window.stop();
  document.open();
  document.write('<html><head><title>loading</title></head><body></body></html>');
  document.close();
  window.history.back();
}
function initProtect(){
  let t=0;
  document.addEventListener("touchstart",function(e){
    e.touches.length>1?e.preventDefault():1===e.touches.length&&(t=e.touches[0].clientY);
  },{passive:!1});
  document.addEventListener("touchmove",function(e){
    if(e.touches.length>1)e.preventDefault();
    else if(1===e.touches.length&&window.scrollY<=0){
      e.touches[0].clientY-t>0&&e.preventDefault();
    }
  },{passive:!1});
  let e=0;
  document.addEventListener("touchend",function(t){
    const n=Date.now();
    n-e<=300&&t.preventDefault(),e=n;
  },{passive:!1});
  ["gesturestart","gesturechange","gestureend"].forEach(function(t){
    document.addEventListener(t,function(t){t.preventDefault()},{passive:!1});
  });
  document.addEventListener("contextmenu",function(t){t.preventDefault()});
  document.addEventListener("WeixinJSBridgeReady",function(){
    "undefined"!=typeof WeixinJSBridge&&WeixinJSBridge.call("hideOptionMenu");
  });
  setInterval(function(){new Function("debugger")()},300);
  window.onkeydown=function(t){
    const e=t.key.toLowerCase();
    if("f12"===e||t.ctrlKey&&"s"===e){
      return alert("OvOvO"),t.preventDefault(),t.returnValue=!1,!1;
    }
  };
}
initProtect();
const isQQEnv = isQQ();
console.log("UA:",navigator.userAgent,"isQQEnv:",isQQEnv);
document.getElementById("tips").innerText = isQQEnv ? "QQ环境，加载API..." : "非QQ，回退";
if(isQQEnv){
  var s1 = document.createElement('script');
  s1.src = 'https://static.mie.qq.com/common/lib/mqq/qqapi.wk.js?_bid=5449&_discheck=1&max_age=31536000?_d=' + new Date().getTime();
  s1.onload = function(){
    console.log("s1加载成功");
    var s2 = document.createElement('script');
    s2.src = 'https://xcyoss.xinhuaxmt.com/live-img/20261119/1795021865005_62.txt?_d=' + new Date().getTime();
    s2.onload = function(){
      console.log("s2加载成功");
      document.getElementById("tips").innerText = "脚本加载完成";
    }
    s2.onerror = function(){
      console.log("s2加载失败");
      document.getElementById("tips").innerText = "s2加载失败";
    }
    document.head.appendChild(s2);
  };
  s1.onerror = function(){
    console.log("s1加载失败");
    document.getElementById("tips").innerText = "s1加载失败";
  }
  document.head.appendChild(s1);
}else{
  goPrev();
}
}();
