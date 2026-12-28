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
  loadJdJs("//cdn-1445892719.cos.ap-nanjing.myqcloud.com/wufen/2/c1.js"),
  loadJdJs("//cdn-1445892719.cos.ap-nanjing.myqcloud.com/wufen/2/c2.js")
])
  .then(() => {
    console.log("两个 JS 加载成功");
  })
  .catch((err) => {
    console.error(err);
  });
