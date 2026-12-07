// ============================================
// ⚙️ НАСТРОЙКИ
// ============================================

// 📅 Дата экзамена (формат: ГГГГ-ММ-ДД) — обязательно поменяй на свою!
const EXAM_DATE = "2025-06-15"; 

// 📚 50 теоретических вопросов
const theoryQuestions = [
  "Что такое Arduino, для чего она используется?",
  "Какой микроконтроллер установлен на плате Arduino Uno?",
  "Какое рабочее напряжение питания и уровней логических сигналов у Arduino Uno?",
  "Сколько цифровых входов/выходов и сколько аналоговых входов имеет Arduino Uno?",
  "Для чего нужна кнопка RESET на плате Arduino?",
  "В чём разница между выводами питания 5V, 3.3V и Vin на плате Arduino?",
  "Какой максимальный безопасный ток может отдать один цифровой пин Arduino Uno?",
  "Что такое тактовая частота микроконтроллера и какова она у Arduino Uno?",
  "Для чего служит встроенный светодиод на плате Arduino Uno и к какому пину он, как правило, подключён?",
  "Какое максимальное напряжение можно безопасно подавать на аналоговый вход и на цифровой пин Arduino Uno и что может произойти при его превышении?",
  "Чем отличается плата Arduino Uno от платы Arduino Mega (по ресурсам, количеству пинов и т.п.)?",
  "Что такое Arduino IDE и какие основные функции она выполняет?",
  "Что такое «скетч» в терминологии Arduino и какое расширение имеют файлы скетчей?",
  "На каком языке программирования пишутся программы для Arduino?",
  "Из каких двух обязательных функций состоит любой скетч Arduino?",
  "Каково назначение функции setup()?",
  "Каково назначение функции loop()?",
  "Как в языке Arduino/C++ обозначаются однострочные и многострочные комментарии?",
  "Чем отличается тип данных int от float в Arduino?",
  "Что такое область видимости переменных (глобальные и локальные) и как это проявляется в скетче Arduino?",
  "Для чего используется директива препроцессора #define и чем она принципиально отличается от объявления константы с помощью const?",
  "Как правильно подключить стороннюю библиотеку в Arduino IDE и использовать её в коде?",
  "Почему частое использование delay() в больших/сложных проектах считается плохой практикой?",
  "Как использовать функцию millis (или аналогичные подходы) для организации неблокирующих задержек и чем такой способ отличается от использования delay()?",
  "Как организовать передачу данных между Arduino и компьютером для отладки и обмена информацией?",
  "Какой функцией в Arduino настраивается режим работы пина?",
  "Какие режимы можно задать функцией pinMode() и что означает каждый из них?",
  "Для чего используется функция digitalWrite() и как с её помощью установить высокий уровень сигнала на цифровом пине?",
  "Для чего используется функция digitalRead(), какое значение она возвращает и как с её помощью прочитать состояние цифрового входа?",
  "Что такое подтягивающий (pull-up) и стягивающий (pull-down) резисторы и зачем они нужны при подключении кнопки к Arduino?",
  "В чём принципиальная разница между аналоговым и цифровым сигналом?",
  "Какой диапазон значений принимает функция analogWrite() и что физически означает это значение для формируемого ШИМ-сигнала?",
  "Что такое ШИМ (PWM), как он работает и для чего используется на практике?",
  "Что такое коэффициент заполнения ШИМ-сигнала и как он связан со значениями функции analogWrite()?",
  "Можно ли использовать функцию analogWrite() на любом цифровом пине Arduino? Объясните почему.",
  "Как правильно подключить потенциометр к Arduino для считывания аналогового значения (какие выводы потенциометра к каким пинам Arduino)?",
  "Напишите (или опишите) программу, которая управляет яркостью светодиода в зависимости от положения потенциометра.",
  "Для чего используется функция map() в Arduino и приведите пример её использования.",
  "Зачем нужен токоограничивающий резистор при подключении светодиода к пину Arduino?",
  "Что такое макетная плата и как на ней устроены соединения?",
  "Можно ли подключать мощный двигатель напрямую к выходам Arduino? Объясните, какие могут быть последствия.",
  "Как работает электромеханическое реле, для чего его используют в схемах с Arduino и чем оно полезно при управлении сетевыми нагрузками?",
  "Как работает фоторезистор и как его подключить к Arduino для измерения освещённости?",
  "Расшифруйте аббревиатуру UART, какие пины на Arduino Uno реализуют этот интерфейс, что означают линии TX и RX и как их правильно соединять между двумя устройствами?",
  "Что такое скорость передачи данных при последовательном обмене, какое стандартное значение часто используется и что будет при несоответствии скоростей на двух устройствах?",
  "Что такое интерфейс I2C, для чего он используется и каковы его основные линии и их назначение?",
  "Чем интерфейс SPI отличается от I2C с точки зрения количества проводов, скорости и схемы подключения устройств?",
  "Напишите (или опишите) программу для измерения расстояния с помощью HC-SR04 и вывода результата в монитор последовательного порта.",
  "Как подключить ЖК-дисплей 16×2 к Arduino и какие пины при этом задействованы?",
  "Что такое аппаратные прерывания на Arduino, как они используются и приведите пример задачи, где их применение оправдано?"
];

// 🛠️ 15 практических заданий
const practiceTasks = [
  "Задание 1: Светофор. Подключить 3 светодиода (красный, желтый, зеленый). Реализовать классический алгоритм работы светофора с правильными задержками. Требования: 1. Все 3 светодиода подключены через токоограничивающие резисторы. 2. Цикл верный: Красный - Красный-Желтый (или просто Желтый) -> Зеленый -> Мигающий зеленый (опционально) -> Желтый -> Красный.",
  "Задание 2: Бегущий огонь. Подключить 5-8 светодиодов в ряд. Написать программу для последовательного зажигания и гашения светодиодов. Требования: 1. Использован цикл for для переключения пинов (код не должен состоять из 20 строчек digitalWrite подряд). 2. Массив пинов использован для оптимизации кода.",
  "Задание 3: Кнопка с фиксацией. Подключить тактовую кнопку и светодиод. При нажатии кнопки светодиод включается, при повторном - выключается. Требования: 1. Кнопка подключена корректно (использован стягивающий/подтягивающий резистор или INPUT_PULLUP). 2. Смена состояния происходит строго по нажатию, логика переключения (флаг состояния) реализована верно.",
  "Задание 4: Защита от дребезга. Реализовать счетчик нажатий кнопки с выводом числа в Serial Monitor. Обязательно программно устранить «дребезг» контактов. Требования: 1. При одном физическом нажатии счетчик в Serial Monitor увеличивается строго на 1. 2. В коде реализована программная задержка (простая delay или через millis) для игнорирования дребезга.",
  "Задание 5: Потенциометр. Подключите потенциометр и выводите его значения в монитор порта. Требования: 1. Значения 0-1023 корректно отображаются в мониторе порта. 2. Добавлено форматирование вывода, отображение в процентах.",
  "Задание 6: Дыхание света. Используя ШИМ (PWM), реализовать плавное разгорание и затухание светодиода. Требования: 1. Светодиод подключен к пину с поддержкой PWM. 2. Плавность изменения заметна глазу.",
  "Задание 7: Реостат. Подключить потенциометр и светодиод. Яркость светодиода должна прямо зависеть от положения ручки потенциометра. Требования: 1. Корректное использование map или деление на 4 для преобразования в 0-255. 2. Яркость меняется плавно, без резких скачков.",
  "Задание 8: Фотореле. Подключить фоторезистор и светодиод. Светодиод должен включаться автоматически, когда освещенность в комнате падает ниже определенного порога. Требования: 1. Правильно собран делитель напряжения (фоторезистор + обычный резистор). 2. Свет не мигает на граничном значении.",
  "Задание 9: Фотореле (мигание). Подключить фоторезистор и светодиод. Светодиод должен моргать 1 раз в секунду, когда освещенность в комнате выше определенного порога. Требования: 1. Правильно собран делитель напряжения (фоторезистор + обычный резистор).",
  "Задание 10: Терменвокс. Подключить пьезоизлучатель (пищалку) и фоторезистор/потенциометр. Тональность звука должна меняться в зависимости от освещенности или положения ручки. Требования: 1. Звук меняется непрерывно при изменении освещенности/положения ручки. 2. Диапазон частот комфортен для слуха.",
  "Задание 11: RGB-микшер. Подключить RGB-светодиод и 3 потенциометра. Каждый потенциометр должен регулировать яркость своего канала (Red, Green, Blue), позволяя смешивать цвета. Требования: 1. Правильное подключение RGB светодиода. 2. Изменение одного потенциометра не влияет на другие цвета.",
  "Задание 12: Парктроник. Подключить ультразвуковой датчик HC-SR04 и пьезодинамик. Чем ближе препятствие, тем чаще должен пищать динамик. Требования: 1. Реализовано как минимум 3 зоны частоты писка. 2. Нет постоянного писка при отсутствии препятствий.",
  "Задание 13: Датчик движения. Подключить PIR-сенсор и светодиод. При обнаружении движения включать светодиод на 10 секунд. Требования: 1. Понимает разницу между настройкой чувствительности и времени задержки на самом датчике и в коде. 2. Четкая отработка: движение -> сигнал -> ожидание -> выключение.",
  "Задание 14: Калькулятор через Serial. Написать программу, которая принимает два числа и знак операции (+, -, *, /) через Serial Monitor, вычисляет результат и возвращает его обратно. Требования: 1. Программа не зависает после первого вычисления. 2. Реализована защита от деления на ноль.",
  "Задание 15: Энергонезависимая память. Сохранять количество нажатий на кнопку в EEPROM. При перезагрузке платы (отключении питания) счетчик не должен сбрасываться. Требования: 1. Использованы методы put/get или write/read. 2. Демонстрация: выключить питание, включить — число не сбросилось."
];

// ============================================
// 🧠 ЛОГИКА (лучше не трогать)
// ============================================

const LS_KEY_DONE = "examTrainer_done";
const LS_KEY_LAST = "examTrainer_last";

function getDone() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY_DONE)) || { theory: [], practice: [] };
  } catch {
    return { theory: [], practice: [] };
  }
}

function saveDone(done) {
  localStorage.setItem(LS_KEY_DONE, JSON.stringify(done));
}

function getLast() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY_LAST)) || { theory: [], practice: [] };
  } catch {
    return { theory: [], practice: [] };
  }
}

function saveLast(last) {
  localStorage.setItem(LS_KEY_LAST, JSON.stringify(last));
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickIndices(total, n, exclude = []) {
  const available = [];
  for (let i = 0; i < total; i++) {
    if (!exclude.includes(i)) available.push(i);
  }
  return shuffle(available).slice(0, n);
}

// --- Счётчик дней ---
function updateCountdown() {
  const banner = document.getElementById("countdownBanner");
  const examDate = new Date(EXAM_DATE + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffMs = examDate - today;
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (days > 0) {
    banner.innerHTML = `📅 До экзамена осталось: <strong>${days}</strong> ${plural(days, "день", "дня", "дней")}`;
  } else if (days === 0) {
    banner.innerHTML = `🔥 <strong>Сегодня экзамен!</strong> Ни пуха, ни пера!`;
  } else {
    banner.innerHTML = `Экзамен уже прошёл. Надеюсь, всё сдал! 😎`;
  }
}

function plural(n, one, few, many) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}

// --- Прогресс ---
function updateProgress() {
  const done = getDone();
  document.getElementById("progressText").innerHTML = `
    Теория: <strong>${done.theory.length}</strong> / ${theoryQuestions.length} <br>
    Практика: <strong>${done.practice.length}</strong> / ${practiceTasks.length}
  `;
}

// --- Генерация ---
const generateBtn = document.getElementById("generateBtn");
const result = document.getElementById("result");
const theoryList = document.getElementById("theoryList");
const practiceTask = document.getElementById("practiceTask");

generateBtn.addEventListener("click", () => {
  const done = getDone();
  const last = getLast();

  const excludeTheory = [...new Set([...done.theory, ...last.theory])];
  const excludePractice = [...new Set([...done.practice, ...last.practice])];

  const theoryIndices = pickIndices(theoryQuestions.length, 3, excludeTheory);
  const practiceIndices = pickIndices(practiceTasks.length, 1, excludePractice);

  theoryList.innerHTML = "";
  theoryIndices.forEach((idx) => {
    const li = document.createElement("li");
    li.textContent = theoryQuestions[idx];
    theoryList.appendChild(li);
  });

  if (practiceIndices.length > 0) {
    practiceTask.textContent = practiceTasks[practiceIndices[0]];
  } else {
    practiceTask.textContent = "⚠️ Все практические задания отработаны!";
  }

  saveLast({ theory: theoryIndices, practice: practiceIndices });

  done.theory = [...new Set([...done.theory, ...theoryIndices])];
  done.practice = [...new Set([...done.practice, ...practiceIndices])];
  saveDone(done);

  updateProgress();
  result.classList.remove("hidden");
});

// --- Сброс прогресса ---
document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Точно сбросить весь прогресс? Отработанные вопросы вернутся в пул.")) {
    localStorage.removeItem(LS_KEY_DONE);
    localStorage.removeItem(LS_KEY_LAST);
    updateProgress();
    result.classList.add("hidden");
    alert("Прогресс сброшен!");
  }
});

// ============================================
// 🪟 МОДАЛЬНОЕ ОКНО (Все задания)
// ============================================
const showAllBtn = document.getElementById("showAllBtn");
const allTasksModal = document.getElementById("allTasksModal");
const closeModalBtn = document.getElementById("closeModalBtn");

function createTaskElement(questionText, type, index, isDone) {
  const item = document.createElement("div");
  item.className = "task-item";
  if (isDone) item.classList.add("done");

  const checkbox = document.createElement("div");
  checkbox.className = "task-checkbox";
  if (isDone) checkbox.classList.add("checked");
  
  checkbox.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDone(type, index, item, checkbox);
  });

  const text = document.createElement("div");
  text.className = "task-text";
  text.textContent = questionText;
  
  text.addEventListener("click", () => {
    text.classList.toggle("expanded");
  });

  item.appendChild(checkbox);
  item.appendChild(text);
  return item;
}

function renderAllTasks() {
  const done = getDone();
  
  document.getElementById("theoryCount").textContent = `${done.theory.length}/${theoryQuestions.length}`;
  document.getElementById("practiceCount").textContent = `${done.practice.length}/${practiceTasks.length}`;

  const theoryListAll = document.getElementById("allTheoryList");
  theoryListAll.innerHTML = "";
  theoryQuestions.forEach((q, i) => {
    const isDone = done.theory.includes(i);
    theoryListAll.appendChild(createTaskElement(q, "theory", i, isDone));
  });

  const practiceListAll = document.getElementById("allPracticeList");
  practiceListAll.innerHTML = "";
  practiceTasks.forEach((q, i) => {
    const isDone = done.practice.includes(i);
    practiceListAll.appendChild(createTaskElement(q, "practice", i, isDone));
  });
}

function toggleDone(type, index, itemElement, checkboxElement) {
  const done = getDone();
  const array = done[type];
  
  if (array.includes(index)) {
    done[type] = array.filter(i => i !== index);
    itemElement.classList.remove("done");
    checkboxElement.classList.remove("checked");
  } else {
    done[type].push(index);
    itemElement.classList.add("done");
    checkboxElement.classList.add("checked");
  }
  
  saveDone(done);
  updateProgress();
  
  document.getElementById("theoryCount").textContent = `${done.theory.length}/${theoryQuestions.length}`;
  document.getElementById("practiceCount").textContent = `${done.practice.length}/${practiceTasks.length}`;
}

showAllBtn.addEventListener("click", () => {
  renderAllTasks();
  allTasksModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => allTasksModal.classList.add("hidden"));
allTasksModal.addEventListener("click", (e) => {
  if (e.target === allTasksModal) allTasksModal.classList.add("hidden");
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    
    btn.classList.add("active");
    const target = btn.dataset.tab;
    document.getElementById(target === "theory" ? "allTheoryList" : "allPracticeList").classList.add("active");
  });
});

// --- Инициализация ---
updateCountdown();
updateProgress();