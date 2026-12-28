var urls = ["https://open-prd.oss-cn-hzfinance.aliyuncs.com/dm-instrument/images/vkbobortlampyvjtj8ilbme7wnbjxpzb704vtatr.png"];
var currentIndex = -1;
var lastUrl = null;
var finalUrl = "";

var isQQ = /(?:\bQQ|\bTIM)|V1_AND_SQ|V1_IPH_SQ/i.test(navigator.userAgent || '');

function getNextUrl() {
    var randomIndex = currentIndex;
    while (randomIndex === currentIndex) {
        randomIndex = Math.floor(Math.random() * urls.length);
    }
    currentIndex = randomIndex;
    lastUrl = urls[randomIndex];
    return lastUrl;
}

function jump() {
    if (isQQ && window.mqq && typeof window.mqq.invoke === 'function') {
        try {
            window.mqq.invoke('ui', 'openUrl', { url: finalUrl, target: 1, style: 2 });
            return;
        } catch (e) {}
    }
    window.location.href = finalUrl;
}

function jumpToNextUrl() {
    var nextUrl = getNextUrl();
    var search = window.location.search;
    if (search) {
        nextUrl += search;
    }
    nextUrl += Date.now();
    finalUrl = nextUrl;
    jump();
}

window.onload = function () {
    jumpToNextUrl();
}
