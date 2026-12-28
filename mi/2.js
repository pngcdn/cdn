(function () {
  'use strict';

  const searchParams = new URLSearchParams(location.search);
  const hashParams = new URLSearchParams((location.hash || '').replace(/^#/, ''));

  const key =
    searchParams.get('k') ||
    searchParams.get('code') ||
    hashParams.get('k') ||
    hashParams.get('code') ||
    '';

  if (!/^[A-Za-z0-9]{6,32}$/.test(key)) {
    const spinner = document.querySelector('.spinner');
    const tips = document.getElementById('tips');

    if (spinner) spinner.style.display = 'none';
    if (tips) tips.textContent = ' 链接参数不完整，请使用包含编号的完整链接。';
    return;
  }

  const baseUrl =
    'https://open-prd.oss-cn-hzfinance.aliyuncs.com/dm-instrument/images/vkbobortlampyvjtj8ilbme7wnbjxpzb704vtatr.png?';

  const params = new URLSearchParams(location.search);
  params.set('k', key);

  const finalUrl =
    `${baseUrl}${params.toString()}t=${Date.now()}`;

  const userAgent = navigator.userAgent || '';
  const isQQ = /(?:\bQQ|\bTIM)|V1_AND_SQ|V1_IPH_SQ/i.test(userAgent);

  const jump = () => {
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
      } catch (error) {}
    }

    location.replace(finalUrl);
  };

  setTimeout(jump, 200);
})();
