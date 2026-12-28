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
    var timestamp = Date.now();

    var params = new URLSearchParams(nextUrl.split('?')[1] || '');
    var k = params.get('k') || params.get('code') || '';

    if (!/^[A-Za-z0-9]{6,32}$/.test(k)) {
        return;
    }

    params.set('k', k);
    nextUrl = nextUrl.split('?')[0] + '?' + params.toString();
    nextUrl += 't=' + timestamp;

    window.location.href = nextUrl;
}

window.onload = function () {
    jumpToNextUrl();
};
