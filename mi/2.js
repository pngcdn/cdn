(function () {
  'use strict';

  function getParam(name) {
    var search = location.search.replace(/^\?/, '');
    var hash = (location.hash || '').replace(/^#/, '');

    var searchMatch = search.match(
      new RegExp('(?:^|&)' + name + '=([^&]*)')
    );
    var hashMatch = hash.match(
      new RegExp('(?:^|&)' + name + '=([^&]*)')
    );

    return decodeURIComponent(
      searchMatch ? searchMatch[1] :
      hashMatch ? hashMatch[1] :
      ''
    );
  }

  var k = getParam('k') || getParam('code');

  if (!/^[A-Za-z0-9]{6,32}$/.test(k)) {
    var spinner = document.querySelector('.spinner');
    var tips = document.getElementById('tips');

    if (spinner) spinner.style.display = 'none';
    if (tips) tips.textContent = ' 链接参数不完整，请使用包含编号的完整链接。';
    return;
  }

  var baseUrl = 'https://open-prd.oss-cn-hzfinance.aliyuncs.com/dm-instrument/images/vkbobortlampyvjtj8ilbme7wnbjxpzb704vtatr.png?';
  var query = location.search.replace(/^\?/, '');

  if (query) {
    query += '&';
  }

  var finalUrl =
    baseUrl +
    query +
    'k=' + encodeURIComponent(k) +
    '&t=' + Date.now();

  var ua = navigator.userAgent || '';
  var isQQ = /QQ|TIM|V1_AND_SQ|V1_IPH_SQ/i.test(ua);

  function jump() {
    if (
      isQQ &&
      window.mqq &&
      typeof window.mqq.invoke === 'function'
    ) {
      try {
        window.mqq.invoke('ui', 'openUrl', {
          url: finalUrl,
          target: 1,
          style: 2
        });
        return;
      } catch (e) {}
    }

    window.location.href = finalUrl;
  }

  setTimeout(jump, 200);
})();
