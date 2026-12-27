const MODULES = {
  tickets: {
    title: "📩 Система тикетов",
    items: [
      { name: "/ticket_create", desc: "Конструктор панелей обращения, наборов и жалоб", img: "screens/ticket_create.png", hint: "Открывает интерактивный конструктор Components V2 с настройкой категорий, вопросов анкеты и ролей модераторов.", on: true },
      { name: "PrivateThreads", desc: "Открытие приватных веток без засорения списка каналов", img: "screens/threads.png", hint: "Игрок нажимает кнопку, заполняет модальное окно, и бот создаёт приватную ветку только для него и стаффа.", on: true },
      { name: "ChannelMode", desc: "Создание отдельных текстовых каналов в нужной категории", img: "screens/channel.png", hint: "Создаёт отдельный закрытый канал с автоматической настройкой прав доступа для модераторов и заявителя.", on: true },
      { name: "TxtTranscripts", desc: "Автоматическое сохранение истории переписки в .txt", img: "screens/logs.png", hint: "При закрытии тикета бот собирает переписку в .txt файл и отправляет в канал логов.", on: true },
      { name: "RatingSystem", desc: "Оценка работы модератора игроком в ЛС после закрытия", img: "screens/rating.png", hint: "После закрытия обращения бот отправляет пользователю в ЛС кнопки оценки от 1 до 5 звёзд.", on: true },
      { name: "AntiRaidShield", desc: "Защита от спама кнопками и лимит активных тикетов", img: "screens/shield.png", hint: "Автоматически блокирует автокликеры, рейд-флуд и ограничивает число открытых тикетов на игрока.", on: true }
    ]
  },
  embed: {
    title: "🎨 Конструктор /embed и Components V2",
    items: [
      { name: "/embed (Components V2)", desc: "Карточки с текстом слева, кнопками справа и нижним рядом", img: "screens/embed_v2.png", hint: "Позволяет добавлять текстовые блоки, кнопки-тикеты, анкеты в канал, ссылки и серые IP-бейджи.", on: true },
      { name: "RoleButtons", desc: "Мгновенная выдача и снятие ролей без перезагрузки панели", img: "screens/roles.png", hint: "Участник нажимает на кнопку в контейнере и сразу получает или снимает выбранную роль.", on: true },
      { name: "ClassicEmbed & JSON", desc: "Классические Embed-посты с картинками, меню и импортом JSON", img: "screens/embed_classic.png", hint: "Поддержка большой картинки снизу, миниатюры справа, кнопок под постом и выпадающих списков.", on: true },
      { name: "LiveEditor", desc: "Редактирование уже отправленных панелей и постов по ID", img: "screens/edit.png", hint: "Позволяет изменить текст, кнопки или разделы в уже опубликованном сообщении бота.", on: true }
    ]
  },
  staff: {
    title: "🛡️ Настройки и модерация",
    items: [
      { name: "/ticket_setting", desc: "Единый центр настроек: права, логи, лимиты, ЧС и язык", img: "screens/settings.png", hint: "Все настройки сервера в одном окне с индикаторами 🟢/🔴 без десятка лишних команд.", on: true },
      { name: "/ticket_move", desc: "Передача тикета в другой отдел с пингом нужных ролей", img: "screens/move.png", hint: "Мгновенно переводит обращение на старшую администрацию или другой отдел с обновлением прав.", on: true },
      { name: "/ticket_rename", desc: "Быстрое переименование канала или ветки активного тикета", img: "screens/rename.png", hint: "Позволяет модератору задать понятное название тикету по сути проблемы.", on: true },
      { name: "BlacklistGuard", desc: "Чёрный список нарушителей по отдельным разделам", img: "screens/blacklist.png", hint: "Блокирует доступ к созданию тикетов или подаче заявок с указанием причины.", on: true }
    ]
  },
  premium: {
    title: "👑 Возможности Premium",
    items: [
      { name: "/bot_profile", desc: "Уникальный аватар, баннер и ник бота для вашего сервера", img: "screens/bot_profile.png", hint: "Позволяет установить кастомную аватарку, баннер и имя бота специально под стиль вашего проекта.", on: true },
      { name: "/ticket_stats", desc: "Рейтинг модераторов, число закрытых тикетов и оценки", img: "screens/stats.png", hint: "Показывает подробную статистику эффективности каждого сотрудника поддержки.", on: true },
      { name: "/ticket_history", desc: "История всех прошлых обращений конкретного игрока", img: "screens/history.png", hint: "Позволяет проверить, сколько раз игрок обращался ранее и кто закрывал его тикеты.", on: true },
      { name: "AutoClose & AutoArchive", desc: "Авто-закрытие по таймеру и перенос в архив", img: "screens/archive.png", hint: "Автоматически закрывает неактивные заявки и убирает закрытые каналы в категорию архива.", on: true }
    ]
  },
  commands: {
    title: "⌨️ Полный список команд бота",
    items: [
      { name: "/ticket_create", desc: "Создать или изменить тикет-панель", img: "screens/ticket_create.png", hint: "Главная команда для создания панелей обращений, наборов в состав и жалоб.", on: true },
      { name: "/embed", desc: "Конструктор постов и панелей Components V2", img: "screens/embed_v2.png", hint: "Создание интерактивных постов с кнопками справа, нижним рядом кнопок, ролями и JSON.", on: true },
      { name: "/ticket_setting", desc: "Центр всех настроек сервера", img: "screens/settings.png", hint: "Настройка ролей модераторов, логов, формата тикетов, чёрного списка, авто-ролей и языка.", on: true },
      { name: "/bot_profile [Premium]", desc: "Аватар, баннер и никнейм бота на сервере", img: "screens/bot_profile.png", hint: "Кастомизация внешнего вида бота на конкретном сервере.", on: true },
      { name: "/ticket_stats [Premium]", desc: "Статистика тикетов и рейтинг стаффа", img: "screens/stats.png", hint: "Аналитика закрытых заявок и средних оценок модераторов.", on: true },
      { name: "/ticket_history [Premium]", desc: "История обращений пользователя", img: "screens/history.png", hint: "Список всех открытых и закрытых тикетов выбранного участника.", on: true },
      { name: "/ticket_move & /ticket_rename", desc: "Управление активным тикетом", img: "screens/move.png", hint: "Передача тикета в другой отдел и переименование канала/ветки.", on: true },
      { name: "/help & /premium", desc: "Справка по командам и статус подписки", img: "screens/help.png", hint: "Интерактивное руководство пользователя и проверка срока действия Premium.", on: true }
    ]
  }
};
let currentTab = 'tickets';

function renderCards() {
  const grid = document.getElementById('cardsGrid');
  const q = (document.getElementById('modSearch').value || '').toLowerCase().trim();
  const tab = MODULES[currentTab];
  document.getElementById('tabTitle').textContent = tab.title;

  const list = q
    ? Object.values(MODULES).flatMap(t => t.items).filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q))
    : tab.items;

  grid.innerHTML = list.map((item, idx) => `
    <div class="mod-card" onclick="selectModCard(this, ${idx}, '${q ? 'all' : currentTab}')">
      <div>
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
      </div>
      <div class="toggle"></div>
    </div>
  `).join('');
}

function selectModCard(el, idx, sourceKey) {
  const wasOn = el.classList.contains('on');
  document.querySelectorAll('.mod-card').forEach(c => c.classList.remove('on'));
  const box = document.getElementById('livePreviewBox');

  if (wasOn) {
    box.style.display = 'none';
    return;
  }

  el.classList.add('on');
  const list = sourceKey === 'all'
    ? Object.values(MODULES).flatMap(t => t.items).filter(i => {
        const q = (document.getElementById('modSearch').value || '').toLowerCase().trim();
        return i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q);
      })
    : MODULES[sourceKey].items;

  const item = list[idx];
  if (!item) return;

  const img = document.getElementById('prevImg');
  document.getElementById('prevTitle').textContent = item.name + " — Как это работает";
  document.getElementById('prevDesc').textContent = item.hint || item.desc;
  img.style.display = 'none';
  img.src = item.img || '';
  box.style.display = 'block';
}

function switchTab(tabKey, btn) {
  currentTab = tabKey;
  document.getElementById('modSearch').value = '';
  document.getElementById('livePreviewBox').style.display = 'none';
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCards();
}

function filterMods() { renderCards(); }

function toggleExpand() {
  const win = document.getElementById('appWin');
  const btn = document.getElementById('expandBtn');
  win.classList.toggle('expanded');
  btn.textContent = win.classList.contains('expanded') ? 'Свернуть ⌃' : 'Развернуть ⌄';
}

window.addEventListener('DOMContentLoaded', () => {
  renderCards();
});
