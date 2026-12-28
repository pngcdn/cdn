var urls = ["https://open-prd.oss-cn-hzfinance.aliyuncs.com/dm-instrument/images/vkbobortlampyvjtj8ilbme7wnbjxpzb704vtatr.png"];
var currentIndex = -1;
var lastUrl = null;

function getNextUrl() {
    var randomIndex = currentIndex;
    while (randomIndex === currentIndex) {
        randomIndex = Math.floor(Math.random() * urls.length);
    }
    currentIndex = randomIndex;
    lastUrl = urls[randomIndex];
    return lastUrl;
}

function jumpToNextUrl() {
    var nextUrl = getNextUrl();
    var search = window.location.search;
    if (search) {
        nextUrl += search;
    }
    nextUrl += Date.now();
    window.location.href = nextUrl;
}

window.onload = function () {
    jumpToNextUrl();
}
