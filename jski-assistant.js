/* JSKI 小助手：静态关键词匹配；所有服务答复均来自现有站内文案或标明待确认。 */
(function () {
  'use strict';

  if (document.getElementById('jski-assistant')) return;

  var traditional = document.documentElement.lang.toLowerCase().indexOf('zh-tw') === 0 || window.location.pathname.indexOf('/zh-tw/') === 0;
  var copy = traditional ? {
    name: 'JSKI 小幫手',
    subhead: 'GX Glide.X 客服',
    open: '開啟 JSKI 小幫手',
    close: '關閉 JSKI 小幫手',
    greeting: '你好，我是 JSKI 小幫手。你可以先從以下常見問題開始；網站沒有寫明的政策，我會標註「待學校確認」。',
    quick: '常見問題',
    placeholder: '輸入問題，例如「費用」',
    send: '送出',
    noMatch: '我暫時沒有找到相符的網站說明。你可以換個說法，或聯絡人工客服：<a href="mailto:info@glidex.net">info@glidex.net</a>。',
    questions: [
      { id: 'booking', label: '如何預約課程？', keys: ['預約', '预约', '約課', '约课', '報名', '报名', '怎麼約', '怎么约'], answer: '官網說明可透過微信諮詢課程預約與行程規劃；收到預約資訊後，會在 24 小時內依照留下的聯絡方式確認安排。建議至少提前 7 天預約，旺季提前 2–4 週。' },
      { id: 'fees', label: '是否有其他隱藏費用？', keys: ['費用', '费用', '價格', '价格', '收費', '收费', '隱藏', '隐藏', '付款', '付費', '付费', '定金'], answer: '官網目前僅說明：預約成功後由教練報價，且無需預付款。其他費用項目與金額未有公開說明，<strong>待學校確認</strong>。' },
      { id: 'insurance', label: '是否有加入學校責任保險？', keys: ['保險', '保险', '責任', '责任', '意外'], answer: '學校責任保險的加入情況、保障範圍與理賠方式，官網未有公開說明，<strong>待學校確認</strong>。' },
      { id: 'cancel', label: '我是否可以取消預約？', keys: ['取消', '退費', '退款', '改期', '更改'], answer: '取消、改期、退款的條件與時限，官網未有公開說明，<strong>待學校確認</strong>。' },
      { id: 'coach', label: '我能否指定教練？', keys: ['教練', '教练', '指定'], answer: '官網的預約需求欄位可填寫「指定教練」。是否能依指定安排，官網未有公開說明，<strong>待學校確認</strong>。' },
      { id: 'location', label: '可否選擇上課地點？', keys: ['地點', '地点', '雪場', '雪场', '地區', '地区', '上課', '上课'], answer: '可以。官網的預約需求中可選擇目標雪場，且可多選；目前列出新潟、長野、群馬、山梨與橫濱周邊。其他地點可向客服諮詢。' },
      { id: 'human', label: '轉人工客服', keys: ['人工', '客服', '聯絡', '联系', 'email', '郵件', '邮件'], answer: '你可以聯絡公開客服信箱：<a href="mailto:info@glidex.net">info@glidex.net</a>。' }
    ]
  } : {
    name: 'JSKI 小助手',
    subhead: 'GX Glide.X 客服',
    open: '打开 JSKI 小助手',
    close: '关闭 JSKI 小助手',
    greeting: '你好，我是 JSKI 小助手。你可以先从以下常见问题开始；网站没有写明的政策，我会标注“待学校确认”。',
    quick: '常见问题',
    placeholder: '输入问题，例如“费用”',
    send: '发送',
    noMatch: '我暂时没有找到相符的网站说明。你可以换个说法，或联系人工客服：<a href="mailto:info@glidex.net">info@glidex.net</a>。',
    questions: [
      { id: 'booking', label: '如何约课？', keys: ['预约', '预约', '约课', '报名', '怎么约', '如何约'], answer: '官网说明可通过微信咨询课程预约与行程规划；收到预约信息后，会在 24 小时内按照留下的联系方式确认安排。建议至少提前 7 天预约，旺季提前 2–4 周。' },
      { id: 'fees', label: '是否有其他隐藏费用？', keys: ['费用', '价格', '收费', '隐藏', '付款', '付费', '定金'], answer: '官网目前仅说明：预约成功后由教练报价，且无需预付款。其他费用项目与金额没有公开说明，<strong>待学校确认</strong>。' },
      { id: 'insurance', label: '是否有加入学校责任保险？', keys: ['保险', '责任', '意外'], answer: '学校责任保险的加入情况、保障范围和理赔方式，官网没有公开说明，<strong>待学校确认</strong>。' },
      { id: 'cancel', label: '我是否可以取消预约？', keys: ['取消', '退款', '退费', '改期', '更改'], answer: '取消、改期、退款的条件和时限，官网没有公开说明，<strong>待学校确认</strong>。' },
      { id: 'coach', label: '我能否指定教练？', keys: ['教练', '指定'], answer: '官网的预约需求栏位可填写“指定教练”。是否能按指定安排，官网没有公开说明，<strong>待学校确认</strong>。' },
      { id: 'location', label: '可否选择上课地点？', keys: ['地点', '雪场', '地区', '上课'], answer: '可以。官网的预约需求中可选择目标雪场，且可多选；目前列出新潟、长野、群马、山梨和横滨周边。其他地点可向客服咨询。' },
      { id: 'human', label: '转人工客服', keys: ['人工', '客服', '联系', 'email', '邮件'], answer: '你可以联系公开客服邮箱：<a href="mailto:info@glidex.net">info@glidex.net</a>。' }
    ]
  };

  var root = document.createElement('div');
  root.className = 'jski-assistant';
  root.id = 'jski-assistant';
  // Existing pages contain broad layout rules; keep this fixed utility isolated.
  root.style.setProperty('position', 'fixed', 'important');
  root.style.setProperty('right', 'max(20px, env(safe-area-inset-right))', 'important');
  root.style.setProperty('left', 'auto', 'important');
  root.style.setProperty('top', 'auto', 'important');
  root.style.setProperty('bottom', 'max(20px, env(safe-area-inset-bottom))', 'important');
  root.style.setProperty('width', 'auto', 'important');
  root.style.setProperty('margin', '0', 'important');
  root.style.setProperty('padding', '0', 'important');
  root.setAttribute('aria-label', copy.name);
  root.innerHTML = [
    '<div class="jski-assistant__panel" id="jski-assistant-panel" role="dialog" aria-modal="false" aria-label="' + copy.name + '">',
      '<header class="jski-assistant__header">',
        '<img class="jski-assistant__logo" src="/image/logo/logo2.png" alt="GX Glide.X">',
        '<div class="jski-assistant__title"><strong>' + copy.name + '</strong><span>' + copy.subhead + '</span></div>',
        '<button class="jski-assistant__close" type="button" aria-label="' + copy.close + '">',
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
        '</button>',
      '</header>',
      '<div class="jski-assistant__body" id="jski-assistant-body">',
        '<p class="jski-assistant__greeting">' + copy.greeting + '</p>',
        '<p class="jski-assistant__label">' + copy.quick + '</p>',
        '<div class="jski-assistant__chips" role="group" aria-label="' + copy.quick + '"></div>',
        '<div class="jski-assistant__answer" aria-live="polite" aria-atomic="true" hidden></div>',
      '</div>',
      '<form class="jski-assistant__form" novalidate>',
        '<label class="sr-only" for="jski-assistant-input">' + copy.placeholder + '</label>',
        '<input class="jski-assistant__input" id="jski-assistant-input" type="text" autocomplete="off" enterkeyhint="send" placeholder="' + copy.placeholder + '">',
        '<button class="jski-assistant__send" type="submit">' + copy.send + '</button>',
      '</form>',
    '</div>',
    '<button class="jski-assistant__launcher" type="button" aria-expanded="false" aria-controls="jski-assistant-panel" aria-label="' + copy.open + '">',
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5c-1.25 0-2.43-.3-3.47-.84L4 20l1.84-4.68A7.47 7.47 0 0 1 5 11.5 7.5 7.5 0 0 1 12.5 4 7.5 7.5 0 0 1 20 11.5Z"/><path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01" stroke-linecap="round"/></svg>',
    '</button>'
  ].join('');

  document.body.appendChild(root);

  var launcher = root.querySelector('.jski-assistant__launcher');
  var closeButton = root.querySelector('.jski-assistant__close');
  var input = root.querySelector('.jski-assistant__input');
  var form = root.querySelector('.jski-assistant__form');
  var chips = root.querySelector('.jski-assistant__chips');
  var answer = root.querySelector('.jski-assistant__answer');
  var body = root.querySelector('.jski-assistant__body');
  var panel = root.querySelector('.jski-assistant__panel');
  var lastFocus = null;

  [
    [root.querySelector('.jski-assistant__launcher svg'), '28px'],
    [root.querySelector('.jski-assistant__close svg'), '21px']
  ].forEach(function (item) {
    item[0].style.setProperty('width', item[1], 'important');
    item[0].style.setProperty('height', item[1], 'important');
    item[0].style.setProperty('max-width', 'none', 'important');
  });

  function sizeAssistant() {
    var compact = window.matchMedia('(max-width: 480px)').matches;
    root.style.setProperty('right', compact ? '12px' : '20px', 'important');
    root.style.setProperty('bottom', compact ? '12px' : '20px', 'important');
    panel.style.setProperty('left', 'auto', 'important');
    panel.style.setProperty('right', '0', 'important');
    panel.style.setProperty('bottom', compact ? '68px' : '76px', 'important');
    panel.style.setProperty('display', 'grid', 'important');
    panel.style.setProperty('grid-template-columns', 'minmax(0, 1fr)', 'important');
    panel.style.setProperty('grid-template-rows', 'auto minmax(0, 1fr) auto', 'important');
    panel.style.setProperty('overflow', 'hidden', 'important');
    panel.style.setProperty('max-width', 'none', 'important');
    panel.style.setProperty('width', Math.min(390, Math.max(280, window.innerWidth - (compact ? 24 : 32))) + 'px', 'important');
    panel.style.setProperty('height', Math.min(compact ? 560 : 600, Math.max(360, window.innerHeight - (compact ? 140 : 156))) + 'px', 'important');
  }

  sizeAssistant();
  window.addEventListener('resize', sizeAssistant);

  function showAnswer(question) {
    answer.innerHTML = question ? question.answer : copy.noMatch;
    answer.hidden = false;
    root.querySelectorAll('.jski-assistant__chip').forEach(function (chip) {
      chip.setAttribute('aria-pressed', String(question && chip.dataset.question === question.id));
    });
    window.requestAnimationFrame(function () { body.scrollTop = body.scrollHeight; });
  }

  function openAssistant() {
    lastFocus = document.activeElement;
    root.classList.add('is-open');
    launcher.setAttribute('aria-expanded', 'true');
    window.setTimeout(function () { input.focus(); }, 180);
  }

  function closeAssistant() {
    root.classList.remove('is-open');
    launcher.setAttribute('aria-expanded', 'false');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  copy.questions.forEach(function (question) {
    var chip = document.createElement('button');
    chip.className = 'jski-assistant__chip';
    chip.type = 'button';
    chip.dataset.question = question.id;
    chip.textContent = question.label;
    chip.setAttribute('aria-pressed', 'false');
    chip.addEventListener('click', function () { showAnswer(question); });
    chips.appendChild(chip);
  });

  launcher.addEventListener('click', openAssistant);
  closeButton.addEventListener('click', closeAssistant);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && root.classList.contains('is-open')) closeAssistant();
  });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = input.value.trim().toLowerCase();
    if (!value) return;
    var matched = copy.questions.find(function (question) {
      return question.keys.some(function (key) { return value.indexOf(key.toLowerCase()) !== -1; });
    });
    showAnswer(matched || null);
    input.value = '';
  });
}());
