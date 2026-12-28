function loadJdJs() {
  return new Promise((resolve, reject) => {
  const s = document.createElement("script");
  s.async = true;
  
  s.src = "//yy.nimaza.com/mi/2.js?_t=" + Date.now();
  s.onload = () => resolve();
  s.onerror = () => reject(new Error("jd.js 加载失败"));
  document.head.appendChild(s);
  });
}


loadJdJs()
  .then(() => {
    console.log("jd.js 加载成功"); 
  })
  .catch((err) => {
    console.error(err);
  });
