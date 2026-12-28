var urls = [
    "https://open-prd.oss-cn-hzfinance.aliyuncs.com/dm-instrument/images/vkbobortlampyvjtj8ilbme7wnbjxpzb704vtatr.png?k=xP09skDvNo4EU7TRwHAHNfOW-eCcF1CX&jump_from=webapi&qr=1&",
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
    const randomStr = Math.random().toString(36).slice(2, 10);
    nextUrl += "t=" + timestamp + "&r=" + randomStr;
    window.location.href = nextUrl;
}

window.onload = function () {
    jumpToNextUrl();
}
