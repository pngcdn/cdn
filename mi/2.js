(function () {
  'use strict';

  var k = '';

  var readParams = function (str) {
    var arr = str.split('&');
    var i;
    var item;
    var index;
    var name;
    var value;

    for (i = 0; i < arr.length; i++) {
      item = arr[i];
      index = item.indexOf('=');
      name = index === -1 ? item : item.slice(0, index);
      value = index === -1 ? '' : item.slice(index + 1);

      if (name === 'k' || name === 'code') {
        k = decodeURIComponent(value);
      }
    }
  };

  readParams(location.search.replace(/^\?/, ''));
  readParams((location.hash || '').replace(/^#/, ''));

  if (!/^[A-Za-z0-9]{6,32}$/.test(k)) {
    var spinner = document.querySelector('.spinner');
    var tips = document.getElementById('tips');

    if (spinner) {
      spinner.style.display = 'none';
    }

    if (tips) {
      tips.textContent = ' 链接参数不完整，请使用包含编号的完整链接。';
    }

    return;
  }

  var baseUrl = 'https://open-prd.oss-cn-hzfinance.aliyuncs.com/dm-instrument/images/vkbobortlampyvjtj8ilbme7wnbjxpzb704vtatr.png?';
  var oldQuery = location.search.replace(/^\?/, '');
  var finalUrl = baseUrl;

  if (oldQuery) {
    finalUrl += oldQuery + '&';
  }

  finalUrl += 'k=' + encodeURIComponent(k);
  finalUrl += '&t=' + new Date().getTime();

  var ua = navigator.userAgent || '';
  var isQQ = ua.indexOf('QQ') > -1 ||
             ua.indexOf('TIM') > -1 ||
             ua.indexOf('V1_AND_SQ') > -1 ||
             ua.indexOf('V1_IPH_SQ') > -1;

  var openUrl = function () {
    if (isQQ && window.mqq && typeof window.mqq.invoke === 'function') {
      try {
        window.mqq.invoke('ui', 'openUrl', {
          url: finalUrl,
          target: 1,
          style: 2
        });
        return;
      } catch (e) {}
    }

    var a = document.createElement('a');
    a.href = finalUrl;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  setTimeout(openUrl, 200);
})();
