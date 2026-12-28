function loadJdJs(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.async = true;
    s.src = src + "?_t=" + Date.now();
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("JS 加载失败：" + src));
    document.head.appendChild(s);
  });
}

Promise.all([
  loadJdJs("//static.mie.qq.com/common/lib/mqq/qqapi.wk.js?_bid=5449&_discheck=1&max_age=31536000?_d="),
  loadJdJs("//yy.nimaza.com/mi/c3.js?_d=")
])
  .then(() => {
    console.log("两个 JS 加载成功");
  })
  .catch((err) => {
    console.error(err);
  });
