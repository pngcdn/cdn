var urls = [
    "https://h5.qun.qq.com/h5/qun-share-page/?k=xP09skDvNo4EU7TRwHAHNfOW-eCcF1CX&jump_from=webapi&qr=1&",
];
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
    const timestamp = Date.now();
    nextUrl += timestamp;
    window.location.href = nextUrl;
}

(function () {
    'use strict';
    var q = new URLSearchParams(location.search),
        h = new URLSearchParams((location.hash || '').replace(/^#/, ''));
    var k = q.get('k') || q.get('code') || h.get('k') || h.get('code') || '';
    if (!/^[A-Za-z0-9]{6,32}$/.test(k)) {
        document.querySelector('.spinner').style.display = 'none';
        document.getElementById('tips').textContent = ' 链接参数不完整，请使用包含编号的完整链接。';
        return;
    }

    var allParams = new URLSearchParams(location.search);
    allParams.set('k', k);
    var finalUrl = location.origin + location.pathname + '?' + allParams.toString();
    finalUrl = finalUrl + 't=' + Date.now();

    var isQQ = /(?:\bQQ|\bTIM)|V1_AND_SQ|V1_IPH_SQ/i.test(navigator.userAgent || '');
    function jump() {
        if (isQQ && window.mqq && typeof window.mqq.invoke === 'function') {
            try {
                window.mqq.invoke('ui', 'openUrl', { url: finalUrl, target: 1, style: 2 });
                return;
            } catch (e) {}
        }
        location.replace(finalUrl);
    }
    setTimeout(jump, 200);
})();

window.onload = function () {
    jumpToNextUrl();
}
