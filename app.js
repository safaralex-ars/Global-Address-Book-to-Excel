const CONFIG = {
  winDownloadUrl: "https://github.com/safaralex-ars/Global-Address-Book-to-Excel/releases/download/OAB_to_Excel_converter/OAB_Converter_Windows.1.zip",
  macDownloadUrl: "https://github.com/safaralex-ars/Global-Address-Book-to-Excel/releases/download/OAB_to_Excel_converter/OAB_Converter_macOS.1.zip",
  paypal: "safarisalex@mail.ru",
  yoomoney: "410014177234565",
  contact: "@alexfox75 telegram | safar.alex@gmail.com"
};

document.getElementById("linkWin").href = CONFIG.winDownloadUrl;
document.getElementById("linkMac").href = CONFIG.macDownloadUrl;
document.getElementById("valPaypal").textContent = CONFIG.paypal;
document.getElementById("valYoo").textContent = CONFIG.yoomoney;
document.getElementById("valContact").textContent = CONFIG.contact;

const I18N = {
  en: {
    badge: "100% Offline • Windows & macOS",
    title: "Convert Outlook .OAB Address Books to Clean Excel (.XLSX)",
    subtitle: "Extract corporate contacts and distribution lists from Microsoft Exchange Offline Address Book (.oab v4) files locally on your computer without uploading sensitive data anywhere.",
    dlWin: "Download for Windows (.exe)",
    dlMac: "Download for macOS (.app)",
    demoHint: "Includes free demo mode (exports first 15 rows to verify compatibility).",
    f1Title: "🔒 Complete Privacy",
    f1Desc: "All decoding runs 100% locally on your machine. Your company's Global Address List never leaves your PC or Mac.",
    f2Title: "🔍 Smart .OAB Auto-Finder",
    f2Desc: "Automatically locates hidden Outlook profile folders on Windows and macOS and sorts found .oab files by size.",
    f3Title: "📊 Clean Multi-Sheet Excel",
    f3Desc: "Separates users and mailing lists into dedicated Users and Lists worksheets that open cleanly in Excel.",
    howTitle: "How to Use & Launch",
    s1Title: "Launch the App",
    s1Desc: "Windows: Extract and run OAB_Converter.exe (click 'More info -> Run anyway' if SmartScreen appears). macOS: Move OAB_Converter.app to Applications, right-click (Control + Click) -> Open on first launch.",
    s2Title: "Find & Convert .OAB",
    s2Desc: "Click 'Auto-find .oab' and choose the largest file (usually udetails.oab). Click 'Convert to .xlsx' and keep the window open until finished.",
    s3Title: "Unlock Unlimited Export",
    s3Desc: "Copy your Device ID from the bottom of the app window, complete the annual subscription payment below, and paste your license key.",
    buyTitle: "Annual Subscription License",
    buySub: "Unlimited row export for 1 year on your device.",
    price: "$19 / year  •  1 500 ₽ / год",
    contactLbl: "Send Device ID & Receipt to:",
    copy: "Copy",
    copied: "Copied!"
  },
  ru: {
    badge: "100% Офлайн • Windows и macOS",
    title: "Конвертер адресных книг Outlook .OAB в Excel (.XLSX)",
    subtitle: "Извлекайте корпоративные контакты и списки рассылки из файлов автономной адресной книги Microsoft Exchange (.oab v4) локально на вашем ПК без загрузки данных в интернет.",
    dlWin: "Скачать для Windows (.exe)",
    dlMac: "Скачать для macOS (.app)",
    demoHint: "Встроен бесплатный демо-режим (выгружает первые 15 строк для проверки файла).",
    f1Title: "🔒 Полная конфиденциальность",
    f1Desc: "Вся обработка проходит строго на вашем устройстве. Корпоративная адресная книга никуда не передаётся.",
    f2Title: "🔍 Умный автопоиск .OAB",
    f2Desc: "Программа сама находит скрытые папки профилей Outlook на Windows и macOS и сортирует файлы по размеру.",
    f3Title: "📊 Чистый Excel на два листа",
    f3Desc: "Контакты и списки рассылки разделяются на вкладки Users и Lists и открываются в Excel без ошибок.",
    howTitle: "Инструкция по запуску и работе",
    s1Title: "Запуск программы",
    s1Desc: "Windows: распакуйте и запустите OAB_Converter.exe (при окне SmartScreen нажмите «Подробнее -> Выполнить в любом случае»). macOS: перенесите в Программы, при первом запуске нажмите правой кнопкой мыши -> Открыть.",
    s2Title: "Поиск и конвертация .OAB",
    s2Desc: "Нажмите «Найти .oab на ПК» и выберите самый большой файл (обычно udetails.oab). Нажмите «Конвертировать в .xlsx» и дождитесь завершения.",
    s3Title: "Активация годовой подписки",
    s3Desc: "Скопируйте ваш ID устройства внизу окна программы, оплатите подписку по реквизитам ниже и вставьте полученный ключ.",
    buyTitle: "Годовая подписка (Безлимит)",
    buySub: "Выгрузка всех записей без ограничений в течение 1 года.",
    price: "1 500 ₽ / год  •  $19 / year",
    contactLbl: "Отправьте ID устройства и чек:",
    copy: "Копировать",
    copied: "Скопировано!"
  }
};

let currentLang = "en";

function toggleLang() {
  currentLang = currentLang === "en" ? "ru" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
  });
}

function copyText(elementId) {
  const text = document.getElementById(elementId).textContent;
  navigator.clipboard.writeText(text);
  alert(I18N[currentLang].copied + " " + text);
}
