/**
 * app.js - RITUALIS
 * Генератор персональных ритуалов с 200+ привычками и уникальными функциями
 */

// ==================== БАЗА РИТУАЛОВ (200+) ====================

const ritualDatabase = {
    // 🧠 МЕНТАЛЬНОЕ ЗДОРОВЬЕ (25)
    mind: [
        { title: "Медитация 5 минут", duration: "short", timeOfDay: "morning", description: "Сядь в тишине, сконцентрируйся на дыхании. Наблюдай за мыслями, не оценивая их.", intensity: "normal" },
        { title: "Медитация 15 минут", duration: "medium", timeOfDay: "any", description: "Практика осознанности. Следи за дыханием и ощущениями в теле.", intensity: "normal" },
        { title: "Медитация на благодарность", duration: "short", timeOfDay: "evening", description: "Подумай о 5 вещах, за которые ты благодарен сегодня. Почувствуй эту благодарность.", intensity: "normal" },
        { title: "Записать 3 благодарности", duration: "short", timeOfDay: "evening", description: "Напиши 3 вещи, за которые ты благодарен сегодня. Веди дневник благодарности.", intensity: "normal" },
        { title: "Дыхательная гимнастика 4-7-8", duration: "short", timeOfDay: "any", description: "Вдох на 4 счета, задержка на 7, выдох на 8. Повтори 5 раз. Успокаивает нервную систему.", intensity: "normal" },
        { title: "Дыхание по квадрату", duration: "short", timeOfDay: "any", description: "Вдох 4 сек, задержка 4, выдох 4, задержка 4. Повтори 5 циклов.", intensity: "normal" },
        { title: "Практика осознанности", duration: "medium", timeOfDay: "day", description: "Удели 15 минут полному присутствию в моменте. Ешь, пьешь или гуляй осознанно.", intensity: "normal" },
        { title: "Аффирмации на день", duration: "short", timeOfDay: "morning", description: "Повтори 5 позитивных утверждений о себе: 'Я сильный', 'Я способный', 'Я достоин успеха'.", intensity: "normal" },
        { title: "Дневник эмоций", duration: "medium", timeOfDay: "evening", description: "Запиши свои чувства за день и их причины. Что вызвало радость? Что огорчило?", intensity: "normal" },
        { title: "Цифровой детокс 1 час", duration: "medium", timeOfDay: "day", description: "Отложи телефон и проведи час без экранов. Почитай книгу или погуляй.", intensity: "hard" },
        { title: "Цифровой детокс до обеда", duration: "long", timeOfDay: "morning", description: "Не используй телефон до 12 дня. Займись полезными делами.", intensity: "hard" },
        { title: "Прогулка без телефона", duration: "medium", timeOfDay: "day", description: "Погуляй 20 минут, наслаждаясь моментом без музыки и соцсетей.", intensity: "normal" },
        { title: "Утренние страницы", duration: "medium", timeOfDay: "morning", description: "Напиши 3 страницы от руки всего, что приходит в голову. Освободи ум.", intensity: "normal" },
        { title: "Рефлексия дня", duration: "short", timeOfDay: "evening", description: "Задай себе 3 вопроса: Что я сделал хорошо? Что я мог сделать лучше? Чему я научился?", intensity: "normal" },
        { title: "Планирование дня с намерением", duration: "short", timeOfDay: "morning", description: "Сформулируй намерение на день: 'Сегодня я буду спокоен', 'Сегодня я буду продуктивен'.", intensity: "normal" },
        { title: "Упражнение 'Я есть'", duration: "short", timeOfDay: "any", description: "Повторяй про себя 'Я есть'. Почувствуй свое присутствие здесь и сейчас.", intensity: "normal" },
        { title: "Сканирование тела", duration: "medium", timeOfDay: "evening", description: "Проведи мысленно по телу от макушки до пяток, отмечая ощущения.", intensity: "normal" },
        { title: "Работа с внутренним критиком", duration: "medium", timeOfDay: "any", description: "Запиши, что говорит внутренний критик, и ответь ему словами поддержки.", intensity: "hard" },
        { title: "Упражнение 'Зеркало'", duration: "short", timeOfDay: "morning", description: "Посмотри в зеркало и скажи себе 3 комплимента. Улыбнись себе.", intensity: "normal" },
        { title: "Техника заземления 5-4-3-2-1", duration: "short", timeOfDay: "any", description: "Назови 5 вещей, которые видишь, 4 — которые слышишь, 3 — чувствуешь, 2 — запаха, 1 — вкус.", intensity: "normal" },
        { title: "Упражнение 'Лучший друг'", duration: "short", timeOfDay: "any", description: "Представь, что ты лучший друг себе. Что бы ты сказал себе в трудную минуту?", intensity: "normal" },
        { title: "Журнал счастливых моментов", duration: "short", timeOfDay: "evening", description: "Запиши один счастливый момент сегодняшнего дня.", intensity: "normal" },
        { title: "Отпускание контроля", duration: "medium", timeOfDay: "any", description: "Напиши список того, что ты не можешь контролировать, и отпусти это.", intensity: "hard" },
        { title: "Упражнение 'Мой идеальный день'", duration: "medium", timeOfDay: "morning", description: "Представь свой идеальный день и запиши его детали.", intensity: "normal" },
        { title: "Практика прощения", duration: "medium", timeOfDay: "evening", description: "Напиши письмо прощения себе или другому человеку. Не отправляй, просто напиши.", intensity: "hard" }
    ],
    
    // 💪 ТЕЛО И СПОРТ (25)
    body: [
        { title: "Зарядка 10 минут", duration: "short", timeOfDay: "morning", description: "Сделай простую разминку для всего тела: шея, плечи, руки, корпус, ноги.", intensity: "normal" },
        { title: "Зарядка 20 минут", duration: "medium", timeOfDay: "morning", description: "Полноценная утренняя зарядка с отжиманиями, приседаниями и прессом.", intensity: "normal" },
        { title: "Растяжка всего тела", duration: "medium", timeOfDay: "any", description: "Потянись, сделай растяжку всех групп мышц. Особое внимание спине и ногам.", intensity: "normal" },
        { title: "Растяжка перед сном", duration: "short", timeOfDay: "evening", description: "Легкая растяжка для расслабления: поза ребенка, кошка-корова, наклоны.", intensity: "normal" },
        { title: "Прогулка 15 минут", duration: "short", timeOfDay: "day", description: "Выйди на свежий воздух и пройдись быстрым шагом.", intensity: "normal" },
        { title: "Прогулка 30 минут", duration: "medium", timeOfDay: "day", description: "Пройди 3-4 км в хорошем темпе. Слушай подкаст или музыку.", intensity: "normal" },
        { title: "Прогулка 60 минут", duration: "long", timeOfDay: "day", description: "Длительная прогулка в парке или лесу. Наслаждайся природой.", intensity: "normal" },
        { title: "Тренировка 15 минут", duration: "short", timeOfDay: "any", description: "Короткая HIIT-тренировка: берпи, приседания, выпады, отжимания.", intensity: "hard" },
        { title: "Тренировка 30 минут", duration: "medium", timeOfDay: "any", description: "Полноценная тренировка: разминка, основная часть, заминка.", intensity: "hard" },
        { title: "Тренировка 45 минут", duration: "long", timeOfDay: "any", description: "Интенсивная тренировка с отягощением или без.", intensity: "hard" },
        { title: "Йога 15 минут", duration: "short", timeOfDay: "morning", description: "Комплекс асан для гибкости и бодрости: солнце, собака мордой вниз, планка.", intensity: "normal" },
        { title: "Йога 30 минут", duration: "medium", timeOfDay: "any", description: "Полный комплекс йоги: приветствие солнцу, балансы, прогибы, наклоны.", intensity: "normal" },
        { title: "Йога перед сном", duration: "short", timeOfDay: "evening", description: "Мягкая йога для расслабления: поза ребенка, ноги у стены, дыхание.", intensity: "normal" },
        { title: "Пить воду (1 литр)", duration: "short", timeOfDay: "day", description: "Выпей стакан воды каждые 2 часа. Всего 1 литр за день.", intensity: "normal" },
        { title: "Пить воду (2 литра)", duration: "short", timeOfDay: "day", description: "Выпей стакан воды каждые 1.5 часа. Всего 2 литра за день.", intensity: "normal" },
        { title: "Контрастный душ", duration: "short", timeOfDay: "morning", description: "Прими контрастный душ для бодрости: 30 сек горячей, 30 сек холодной.", intensity: "hard" },
        { title: "Холодный душ", duration: "short", timeOfDay: "morning", description: "Прими холодный душ 1-2 минуты для закаливания.", intensity: "hard" },
        { title: "Планка 1 минута", duration: "short", timeOfDay: "any", description: "Удерживай планку 1 минуту. Дыши ровно.", intensity: "normal" },
        { title: "Планка 3 минуты", duration: "short", timeOfDay: "any", description: "Удерживай планку 3 минуты. Сделай 3 подхода по 1 минуте.", intensity: "hard" },
        { title: "Приседания 50 раз", duration: "short", timeOfDay: "any", description: "Сделай 50 приседаний. Разбей на 5 подходов по 10.", intensity: "normal" },
        { title: "Приседания 100 раз", duration: "medium", timeOfDay: "any", description: "Сделай 100 приседаний. Это вызов! Разбей на 10 подходов по 10.", intensity: "hard" },
        { title: "Отжимания 20 раз", duration: "short", timeOfDay: "any", description: "Сделай 20 отжиманий. Если сложно — с колен.", intensity: "normal" },
        { title: "Отжимания 50 раз", duration: "medium", timeOfDay: "any", description: "Сделай 50 отжиманий за день. Разбей на подходы.", intensity: "hard" },
        { title: "Скандинавская ходьба", duration: "medium", timeOfDay: "day", description: "Погуляй 30-40 минут с палками. Отличная кардионагрузка.", intensity: "normal" },
        { title: "Бег 2 км", duration: "medium", timeOfDay: "any", description: "Пробеги 2 км в спокойном темпе. Разомнись перед этим.", intensity: "hard" }
    ],
    
    // 🌸 ДУША И ЭМОЦИИ (25)
    soul: [
        { title: "Послушать любимую музыку", duration: "short", timeOfDay: "any", description: "Удели время любимым трекам. Позволь себе насладиться музыкой.", intensity: "normal" },
        { title: "Создать плейлист для настроения", duration: "medium", timeOfDay: "any", description: "Собери плейлист для радости, грусти или вдохновения.", intensity: "normal" },
        { title: "Почитать книгу 10 минут", duration: "short", timeOfDay: "any", description: "Прочитай 10 страниц любимой книги для души.", intensity: "normal" },
        { title: "Почитать книгу 30 минут", duration: "medium", timeOfDay: "evening", description: "Уютный вечер с книгой. Завари чай, устройся поудобнее.", intensity: "normal" },
        { title: "Посмотреть фильм", duration: "long", timeOfDay: "evening", description: "Посмотри фильм, который давно хотел увидеть. Создай уютную атмосферу.", intensity: "normal" },
        { title: "Посмотреть сериал", duration: "long", timeOfDay: "evening", description: "Одна серия любимого сериала для отдыха.", intensity: "normal" },
        { title: "Арт-терапия", duration: "medium", timeOfDay: "any", description: "Вырази эмоции через рисунок, даже если не умеешь рисовать.", intensity: "normal" },
        { title: "Ведение дневника чувств", duration: "medium", timeOfDay: "evening", description: "Запиши, что чувствовал сегодня. Без оценки, просто факты.", intensity: "normal" },
        { title: "Письмо себе в будущее", duration: "medium", timeOfDay: "any", description: "Напиши письмо себе через год. Что ты хочешь сказать?", intensity: "normal" },
        { title: "Письмо из прошлого", duration: "medium", timeOfDay: "any", description: "Напиши письмо своему прошлому себе со словами поддержки.", intensity: "normal" },
        { title: "Зажечь свечу", duration: "short", timeOfDay: "evening", description: "Зажги свечу и просто посиди в тишине, глядя на огонь 5 минут.", intensity: "normal" },
        { title: "Ароматерапия", duration: "short", timeOfDay: "any", description: "Используй эфирные масла: лаванда для расслабления, цитрусы для бодрости.", intensity: "normal" },
        { title: "Ванна с солью", duration: "medium", timeOfDay: "evening", description: "Прими теплую ванну с морской солью. Расслабься.", intensity: "normal" },
        { title: "Массаж стоп", duration: "short", timeOfDay: "evening", description: "Сделай самомассаж стоп. Это очень расслабляет.", intensity: "normal" },
        { title: "Смотреть на звезды", duration: "short", timeOfDay: "evening", description: "Выйди на улицу и посмотри на звезды 10 минут. Почувствуй масштаб.", intensity: "normal" },
        { title: "Наблюдать за облаками", duration: "short", timeOfDay: "day", description: "Ляг на траву и смотри на облака. Фантазируй.", intensity: "normal" },
        { title: "Слушать звуки природы", duration: "short", timeOfDay: "any", description: "Послушай запись дождя, леса или океана.", intensity: "normal" },
        { title: "Сделать коллаж желаний", duration: "long", timeOfDay: "any", description: "Вырежи из журналов картинки своих желаний и наклей на ватман.", intensity: "normal" },
        { title: "Написать список желаний", duration: "medium", timeOfDay: "any", description: "Напиши 100 своих желаний. Не ограничивай себя.", intensity: "normal" },
        { title: "Практика 'Я люблю себя'", duration: "short", timeOfDay: "morning", description: "Повтори 10 раз 'Я люблю себя' перед зеркалом.", intensity: "normal" },
        { title: "Объятие дерева", duration: "short", timeOfDay: "any", description: "Найди дерево и обними его. Почувствуй его силу.", intensity: "normal" },
        { title: "Смехотерапия", duration: "short", timeOfDay: "any", description: "Посмотри 10 минут смешных видео. Смейся от души.", intensity: "normal" },
        { title: "Танцы под музыку", duration: "short", timeOfDay: "any", description: "Включи любимую музыку и потанцуй 10 минут как никто не видит.", intensity: "normal" },
        { title: "Пение", duration: "short", timeOfDay: "any", description: "Спой любимую песню. Даже если не умеешь — это полезно для души.", intensity: "normal" },
        { title: "Игра с животным", duration: "short", timeOfDay: "any", description: "Поиграй с питомцем 15 минут. Это поднимает настроение.", intensity: "normal" }
    ],
    
    // 📊 ПРОДУКТИВНОСТЬ (25)
    productivity: [
        { title: "Список задач на день", duration: "short", timeOfDay: "morning", description: "Составь список из 3 главных дел на сегодня. Сфокусируйся на них.", intensity: "normal" },
        { title: "Список задач на неделю", duration: "medium", timeOfDay: "day", description: "Спланируй ключевые задачи на предстоящую неделю.", intensity: "normal" },
        { title: "Метод Pomodoro 25/5", duration: "medium", timeOfDay: "day", description: "Работай 25 минут, отдыхай 5. Повтори 4 цикла.", intensity: "normal" },
        { title: "Метод Pomodoro 50/10", duration: "long", timeOfDay: "day", description: "Работай 50 минут, отдыхай 10. Для глубокой работы.", intensity: "hard" },
        { title: "Убрать на рабочем месте", duration: "short", timeOfDay: "morning", description: "Наведи порядок на столе. Чистое пространство — ясный ум.", intensity: "normal" },
        { title: "Разобрать компьютерный стол", duration: "medium", timeOfDay: "day", description: "Очисти рабочий стол компьютера, разбери папки.", intensity: "normal" },
        { title: "Сделать самое сложное дело", duration: "medium", timeOfDay: "morning", description: "Выполни самую важную и неприятную задачу первой.", intensity: "hard" },
        { title: "Разобрать почту", duration: "short", timeOfDay: "morning", description: "Очисти почтовый ящик: удали спам, ответь на важные письма.", intensity: "normal" },
        { title: "Планирование недели", duration: "medium", timeOfDay: "day", description: "Спланируй цели на неделю. Разбей большие задачи на маленькие шаги.", intensity: "normal" },
        { title: "Планирование месяца", duration: "long", timeOfDay: "day", description: "Составь план на месяц. Определи главные цели.", intensity: "normal" },
        { title: "Анализ прошедшего дня", duration: "short", timeOfDay: "evening", description: "Что сделано? Что можно улучшить? Чему научился?", intensity: "normal" },
        { title: "Анализ прошедшей недели", duration: "medium", timeOfDay: "day", description: "Подведи итоги недели. Что получилось? Что нет?", intensity: "normal" },
        { title: "Техника 'Eating the frog'", duration: "short", timeOfDay: "morning", description: "Сделай самое сложное дело первым утром. Остальное покажется легким.", intensity: "hard" },
        { title: "Техника '2 минуты'", duration: "short", timeOfDay: "any", description: "Если дело занимает меньше 2 минут — сделай его сразу.", intensity: "normal" },
        { title: "Убрать уведомления", duration: "short", timeOfDay: "morning", description: "Отключи уведомления в телефоне на время работы.", intensity: "normal" },
        { title: "Блокировка соцсетей", duration: "medium", timeOfDay: "day", description: "Используй приложение для блокировки соцсетей на 2 часа.", intensity: "hard" },
        { title: "Сортировка задач по приоритетам", duration: "short", timeOfDay: "morning", description: "Раздели задачи на важные/срочные по матрице Эйзенхауэра.", intensity: "normal" },
        { title: "Делегирование задачи", duration: "short", timeOfDay: "day", description: "Найди задачу, которую можно делегировать, и передай её.", intensity: "normal" },
        { title: "Правило 80/20", duration: "short", timeOfDay: "any", description: "Найди 20% задач, которые дают 80% результата. Сфокусируйся на них.", intensity: "normal" },
        { title: "Ведение трекера времени", duration: "medium", timeOfDay: "day", description: "Записывай, на что уходит время в течение дня.", intensity: "normal" },
        { title: "Создание шаблонов", duration: "medium", timeOfDay: "any", description: "Создай шаблоны для повторяющихся задач (письма, отчеты).", intensity: "normal" },
        { title: "Автоматизация", duration: "long", timeOfDay: "any", description: "Найди рутинную задачу и автоматизируй её.", intensity: "hard" },
        { title: "Утренняя рутина", duration: "short", timeOfDay: "morning", description: "Создай и выполни свою идеальную утреннюю рутину.", intensity: "normal" },
        { title: "Вечерняя рутина", duration: "short", timeOfDay: "evening", description: "Создай ритуал для спокойного завершения дня.", intensity: "normal" },
        { title: "Глубокая работа 2 часа", duration: "long", timeOfDay: "day", description: "Выдели 2 часа на работу без отвлечений. Выключи телефон.", intensity: "hard" }
    ],
    
    // 👥 СОЦИАЛЬНЫЕ СВЯЗИ (25)
    social: [
        { title: "Написать близкому человеку", duration: "short", timeOfDay: "any", description: "Отправь сообщение другу или родственнику. Спроси, как дела.", intensity: "normal" },
        { title: "Позвонить родителям", duration: "medium", timeOfDay: "any", description: "Позвони и поговори с родителями хотя бы 15 минут.", intensity: "normal" },
        { title: "Позвонить другу", duration: "medium", timeOfDay: "any", description: "Позвони другу, с которым давно не общался.", intensity: "normal" },
        { title: "Сделать комплимент", duration: "short", timeOfDay: "day", description: "Скажи комплимент коллеге, знакомому или прохожему.", intensity: "normal" },
        { title: "Написать благодарность", duration: "short", timeOfDay: "evening", description: "Напиши кому-то, кого хочешь поблагодарить. Отправь сообщение.", intensity: "normal" },
        { title: "Встретиться с другом", duration: "long", timeOfDay: "any", description: "Организуй встречу с другом в кафе или на прогулке.", intensity: "normal" },
        { title: "Семейный ужин", duration: "medium", timeOfDay: "evening", description: "Поужинай с семьей без телефонов. Поговорите о дне.", intensity: "normal" },
        { title: "Сходить в гости", duration: "long", timeOfDay: "any", description: "Пригласи друзей в гости или сходи сам.", intensity: "normal" },
        { title: "Пригласить на чай", duration: "medium", timeOfDay: "any", description: "Пригласи соседа или коллегу на чай.", intensity: "normal" },
        { title: "Волонтерство", duration: "long", timeOfDay: "day", description: "Помоги нуждающимся: в приюте, больнице или благотворительной организации.", intensity: "hard" },
        { title: "Помочь незнакомцу", duration: "short", timeOfDay: "day", description: "Помоги кому-то: подержи дверь, помоги с тяжелой сумкой.", intensity: "normal" },
        { title: "Написать отзыв", duration: "short", timeOfDay: "any", description: "Напиши хороший отзыв о месте или услуге, которые тебе понравились.", intensity: "normal" },
        { title: "Поздравить с праздником", duration: "short", timeOfDay: "any", description: "Поздравь знакомых с днем рождения или праздником.", intensity: "normal" },
        { title: "Сказать 'Спасибо'", duration: "short", timeOfDay: "day", description: "Скажи спасибо продавцу, таксисту, коллеге. Искренне.", intensity: "normal" },
        { title: "Улыбнуться прохожему", duration: "short", timeOfDay: "day", description: "Просто улыбнись незнакомцу. Это поднимает настроение обоим.", intensity: "normal" },
        { title: "Сходить на свидание", duration: "long", timeOfDay: "any", description: "Организуй свидание для себя или с партнером.", intensity: "normal" },
        { title: "Романтический вечер", duration: "long", timeOfDay: "evening", description: "Устрой романтический вечер для любимого человека.", intensity: "normal" },
        { title: "Совместный просмотр фильма", duration: "long", timeOfDay: "evening", description: "Посмотри фильм с близкими. Обсудите после.", intensity: "normal" },
        { title: "Настольные игры", duration: "long", timeOfDay: "evening", description: "Поиграй в настольные игры с семьей или друзьями.", intensity: "normal" },
        { title: "Совместная готовка", duration: "medium", timeOfDay: "any", description: "Приготовь что-то вместе с близкими.", intensity: "normal" },
        { title: "Поделиться достижением", duration: "short", timeOfDay: "any", description: "Расскажи близкому о своем успехе. Раздели радость.", intensity: "normal" },
        { title: "Спросить совет", duration: "short", timeOfDay: "any", description: "Попроси совета у человека, чье мнение уважаешь.", intensity: "normal" },
        { title: "Наставничество", duration: "long", timeOfDay: "any", description: "Поделись опытом с тем, кто в этом нуждается.", intensity: "hard" },
        { title: "Групповое хобби", duration: "long", timeOfDay: "any", description: "Займись хобби в компании единомышленников.", intensity: "normal" },
        { title: "Восстановить старую связь", duration: "medium", timeOfDay: "any", description: "Напиши человеку, с которым давно потерял связь.", intensity: "normal" }
    ],
    
    // 🎨 ТВОРЧЕСТВО (25)
    creativity: [
        { title: "Написать стихотворение", duration: "medium", timeOfDay: "any", description: "Напиши короткое стихотворение о том, что чувствуешь сейчас.", intensity: "normal" },
        { title: "Написать рассказ", duration: "long", timeOfDay: "any", description: "Напиши короткий рассказ. 500 слов о чем угодно.", intensity: "normal" },
        { title: "Сделать фото дня", duration: "short", timeOfDay: "day", description: "Сделай красивое фото. Ищи интересные ракурсы.", intensity: "normal" },
        { title: "Фотопроект", duration: "long", timeOfDay: "day", description: "Начни серию фотографий на одну тему.", intensity: "normal" },
        { title: "Нарисовать скетч", duration: "short", timeOfDay: "any", description: "Нарисуй что-то за 10 минут. Не важно как, важно сам процесс.", intensity: "normal" },
        { title: "Рисование по номерам", duration: "medium", timeOfDay: "any", description: "Раскрась часть картины по номерам.", intensity: "normal" },
        { title: "Создать коллаж", duration: "medium", timeOfDay: "any", description: "Сделай коллаж из вырезок журналов или цифровых фото.", intensity: "normal" },
        { title: "Записать идею", duration: "short", timeOfDay: "any", description: "Запиши любую творческую идею в блокнот.", intensity: "normal" },
        { title: "Мозговой штурм", duration: "medium", timeOfDay: "any", description: "Запиши 50 идей на любую тему.", intensity: "hard" },
        { title: "Сделать открытку руками", duration: "medium", timeOfDay: "any", description: "Сделай открытку для близкого человека.", intensity: "normal" },
        { title: "Скрапбукинг", duration: "long", timeOfDay: "any", description: "Создай страницу в альбоме с воспоминаниями.", intensity: "normal" },
        { title: "Вязание/рукоделие", duration: "long", timeOfDay: "any", description: "Провяжи несколько рядов. Создавай что-то своими руками.", intensity: "normal" },
        { title: "Лепка из глины", duration: "long", timeOfDay: "any", description: "Слепи что-то из глины или пластилина.", intensity: "normal" },
        { title: "Создать плейлист", duration: "medium", timeOfDay: "any", description: "Собери плейлист для конкретного настроения или занятия.", intensity: "normal" },
        { title: "Создать видео", duration: "long", timeOfDay: "any", description: "Сними и смонтируй короткое видео.", intensity: "hard" },
        { title: "Написать песню", duration: "long", timeOfDay: "any", description: "Попробуй сочинить свою песню. Даже если это просто слова.", intensity: "hard" },
        { title: "Импровизация на инструменте", duration: "medium", timeOfDay: "any", description: "Помузицируй на инструменте, даже если не умеешь.", intensity: "normal" },
        { title: "Каллиграфия", duration: "short", timeOfDay: "any", description: "Напиши красиво цитату. Удели внимание почерку.", intensity: "normal" },
        { title: "Буккроссинг", duration: "short", timeOfDay: "any", description: "Оставь книгу в общественном месте для другого человека.", intensity: "normal" },
        { title: "Сделать подарок руками", duration: "long", timeOfDay: "any", description: "Сделай подарок своими руками для близкого.", intensity: "normal" },
        { title: "Кулинарный эксперимент", duration: "long", timeOfDay: "any", description: "Приготовь новое блюдо по рецепту.", intensity: "normal" },
        { title: "Украсить комнату", duration: "medium", timeOfDay: "any", description: "Добавь элемент декора в свою комнату.", intensity: "normal" },
        { title: "Переставить мебель", duration: "long", timeOfDay: "any", description: "Измени расположение мебели для нового ощущения пространства.", intensity: "normal" },
        { title: "Создать мудборд", duration: "medium", timeOfDay: "any", description: "Собери вдохновляющие картинки на доске в Pinterest.", intensity: "normal" },
        { title: "Завести творческий дневник", duration: "short", timeOfDay: "any", description: "Начни дневник для творческих идей и зарисовок.", intensity: "normal" }
    ],
    
    // 📚 ЗНАНИЯ (25)
    knowledge: [
        { title: "Прочитать 10 страниц", duration: "short", timeOfDay: "day", description: "Прочитай 10 страниц книги. Выбери что-то полезное или вдохновляющее.", intensity: "normal" },
        { title: "Прочитать 20 страниц", duration: "medium", timeOfDay: "day", description: "Углубленное чтение 20 страниц. Делай заметки.", intensity: "normal" },
        { title: "Прочитать главу книги", duration: "medium", timeOfDay: "evening", description: "Прочитай полную главу. Осмысли прочитанное.", intensity: "normal" },
        { title: "Посмотреть образовательное видео", duration: "medium", timeOfDay: "any", description: "Найди и посмотри полезное видео на YouTube (TED, лекция).", intensity: "normal" },
        { title: "Выучить 5 новых слов", duration: "short", timeOfDay: "morning", description: "Выучи 5 слов на иностранном языке. Повтори их в течение дня.", intensity: "normal" },
        { title: "Выучить 10 новых слов", duration: "medium", timeOfDay: "any", description: "Выучи 10 слов на иностранном языке. Составь с ними предложения.", intensity: "normal" },
        { title: "Прослушать подкаст", duration: "medium", timeOfDay: "any", description: "Послушай образовательный подкаст 20-30 минут.", intensity: "normal" },
        { title: "Курс/лекция 15 минут", duration: "short", timeOfDay: "any", description: "Пройди короткий урок на онлайн-курсе.", intensity: "normal" },
        { title: "Курс/лекция 30 минут", duration: "medium", timeOfDay: "any", description: "Пройди полноценный урок на онлайн-курсе.", intensity: "normal" },
        { title: "Прочитать статью", duration: "short", timeOfDay: "any", description: "Найди и прочитай полезную статью по своей теме.", intensity: "normal" },
        { title: "Изучить новую тему", duration: "long", timeOfDay: "any", description: "Погрузись в новую тему. Сделай конспект.", intensity: "hard" },
        { title: "Записать конспект", duration: "medium", timeOfDay: "any", description: "Сделай конспект того, что узнал сегодня.", intensity: "normal" },
        { title: "Объяснить другому", duration: "medium", timeOfDay: "any", description: "Объясни кому-то то, что узнал. Это закрепляет знания.", intensity: "normal" },
        { title: "Решить задачу", duration: "medium", timeOfDay: "any", description: "Реши задачу по математике, логике или программированию.", intensity: "normal" },
        { title: "Пройти тест", duration: "short", timeOfDay: "any", description: "Пройди тест по недавно изученной теме.", intensity: "normal" },
        { title: "Написать эссе", duration: "long", timeOfDay: "any", description: "Напиши короткое эссе на интересующую тему.", intensity: "hard" },
        { title: "Посмотреть документальный фильм", duration: "long", timeOfDay: "evening", description: "Посмотри документальный фильм на интересную тему.", intensity: "normal" },
        { title: "Сходить на выставку", duration: "long", timeOfDay: "day", description: "Посети художественную или научную выставку.", intensity: "normal" },
        { title: "Сходить в музей", duration: "long", timeOfDay: "day", description: "Проведи время в музее. Выбери один зал для глубокого изучения.", intensity: "normal" },
        { title: "Изучить биографию", duration: "medium", timeOfDay: "any", description: "Прочитай биографию интересного человека.", intensity: "normal" },
        { title: "Изучить историческое событие", duration: "medium", timeOfDay: "any", description: "Узнай подробности о важном историческом событии.", intensity: "normal" },
        { title: "Изучить карту мира", duration: "short", timeOfDay: "any", description: "Найди на карте страну, о которой мало знаешь, и прочитай о ней.", intensity: "normal" },
        { title: "Выучить столицу", duration: "short", timeOfDay: "any", description: "Выучи столицу случайной страны.", intensity: "normal" },
        { title: "Изучить новое слово на русском", duration: "short", timeOfDay: "any", description: "Узнай значение редкого русского слова.", intensity: "normal" },
        { title: "Изучить цитату великого человека", duration: "short", timeOfDay: "morning", description: "Найди вдохновляющую цитату и подумай о её значении.", intensity: "normal" }
    ],
    
    // 🌿 ПРИРОДА (25)
    nature: [
        { title: "Покормить птиц", duration: "short", timeOfDay: "morning", description: "Покорми птиц во дворе или в парке.", intensity: "normal" },
        { title: "Погулять в парке", duration: "medium", timeOfDay: "day", description: "Сходи на прогулку в парк, насладись природой.", intensity: "normal" },
        { title: "Полить растения", duration: "short", timeOfDay: "morning", description: "Ухаживай за комнатными растениями, полей их.", intensity: "normal" },
        { title: "Наблюдать за закатом", duration: "short", timeOfDay: "evening", description: "Посмотри на закат 10 минут, насладись красотой.", intensity: "normal" },
        { title: "Наблюдать за рассветом", duration: "short", timeOfDay: "morning", description: "Встань пораньше и встреть рассвет.", intensity: "normal" },
        { title: "Посадить растение", duration: "medium", timeOfDay: "day", description: "Посади цветок, дерево или зелень.", intensity: "normal" },
        { title: "Сходить в лес", duration: "long", timeOfDay: "day", description: "Проведи время в лесу, насладись тишиной.", intensity: "normal" },
        { title: "Сходить к реке/озеру", duration: "long", timeOfDay: "day", description: "Проведи время у воды, послушай шум волн.", intensity: "normal" },
        { title: "Собрать букет полевых цветов", duration: "medium", timeOfDay: "day", description: "Собери букет полевых цветов для дома.", intensity: "normal" },
        { title: "Погулять босиком по траве", duration: "short", timeOfDay: "day", description: "Сними обувь и пройдись босиком по траве.", intensity: "normal" },
        { title: "Полежать на траве", duration: "short", timeOfDay: "day", description: "Ляг на траву и посмотри на небо 15 минут.", intensity: "normal" },
        { title: "Покормить бездомное животное", duration: "short", timeOfDay: "any", description: "Покорми кошку или собаку на улице.", intensity: "normal" },
        { title: "Сделать скворечник", duration: "long", timeOfDay: "day", description: "Сделай домик для птиц и повесь его.", intensity: "hard" },
        { title: "Собрать мусор в лесу/парке", duration: "medium", timeOfDay: "day", description: "Помоги природе — собери мусор в ближайшем парке.", intensity: "hard" },
        { title: "Вырастить микрозелень", duration: "long", timeOfDay: "any", description: "Посади и вырасти микрозелень на подоконнике.", intensity: "normal" },
        { title: "Сделать гербарий", duration: "medium", timeOfDay: "any", description: "Собери и засуши красивые листья и цветы.", intensity: "normal" },
        { title: "Наблюдать за птицами", duration: "medium", timeOfDay: "day", description: "Возьми бинокль и понаблюдай за птицами.", intensity: "normal" },
        { title: "Фотоохота на природу", duration: "medium", timeOfDay: "day", description: "Сделай 10 красивых фото природы.", intensity: "normal" },
        { title: "Рисовать на природе", duration: "medium", timeOfDay: "day", description: "Возьми альбом и нарисуй пейзаж с натуры.", intensity: "normal" },
        { title: "Собрать камни", duration: "short", timeOfDay: "any", description: "Собери несколько красивых камней для коллекции.", intensity: "normal" },
        { title: "Сделать кормушку для птиц", duration: "medium", timeOfDay: "day", description: "Сделай кормушку из подручных материалов.", intensity: "normal" },
        { title: "Изучить местные растения", duration: "medium", timeOfDay: "day", description: "Узнай названия растений в твоём районе.", intensity: "normal" },
        { title: "Посадить дерево", duration: "long", timeOfDay: "day", description: "Посади дерево в парке или на даче.", intensity: "hard" },
        { title: "Сделать компост", duration: "long", timeOfDay: "any", description: "Организуй компостную яму для органических отходов.", intensity: "hard" },
        { title: "Экономить воду", duration: "short", timeOfDay: "day", description: "Сегодня используй воду экономно. Заметишь разницу.", intensity: "normal" }
    ]
};

// ==================== ПЕРЕМЕННЫЕ ====================

let currentRituals = [];
let completedRituals = [];
let archive = [];
let streak = 0;
let bestStreak = 0;
let totalCompleted = 0;
let weeklyData = {};
let customRituals = [];
let savedPresets = [];
let soundEnabled = true;
let timerInterval = null;
let timerSeconds = 0;
let activeTimerRitual = null;

// ==================== ИНИЦИАЛИЗАЦИЯ ====================

function init() {
    loadData();
    initCategories();
    initEventListeners();
    initParticles();
    initWeather();
    setTodayDate();
    updateStats();
    displayAchievements();
    if (currentRituals.length === 0) {
        generateRituals();
    } else {
        displayRituals();
    }
}

function loadData() {
    const saved = localStorage.getItem('ritualis');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            streak = data.streak || 0;
            bestStreak = data.bestStreak || 0;
            totalCompleted = data.totalCompleted || 0;
            weeklyData = data.weeklyData || {};
            archive = data.archive || [];
            completedRituals = data.completedRituals || [];
            customRituals = data.customRituals || [];
            savedPresets = data.savedPresets || [];
            soundEnabled = data.soundEnabled !== false;
            updateSoundButton();
            checkNewDay();
        } catch(e) {}
    }
}

function saveData() {
    const data = {
        streak, bestStreak, totalCompleted, weeklyData, archive,
        completedRituals, customRituals, savedPresets, soundEnabled
    };
    localStorage.setItem('ritualis', JSON.stringify(data));
}

function checkNewDay() {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem('lastRitualDate');
    if (lastDate !== today) {
        completedRituals = [];
        localStorage.setItem('lastRitualDate', today);
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastDate !== yesterday.toDateString()) {
            streak = 0;
        }
        saveData();
        generateRituals();
    }
}

// ==================== КАТЕГОРИИ ====================

function initCategories() {
    const container = document.getElementById('categoryFilters');
    const categories = [
        { id: 'mind', name: '🧠 Ментальное здоровье', checked: true },
        { id: 'body', name: '💪 Тело и спорт', checked: true },
        { id: 'soul', name: '🌸 Душа и эмоции', checked: true },
        { id: 'productivity', name: '📊 Продуктивность', checked: true },
        { id: 'social', name: '👥 Социальные связи', checked: true },
        { id: 'creativity', name: '🎨 Творчество', checked: true },
        { id: 'knowledge', name: '📚 Знания', checked: true },
        { id: 'nature', name: '🌿 Природа', checked: true }
    ];
    
    container.innerHTML = categories.map(cat => `
        <label class="category-checkbox">
            <input type="checkbox" value="${cat.id}" ${cat.checked ? 'checked' : ''}>
            ${cat.name}
        </label>
    `).join('');
}

function getActiveCategories() {
    const checkboxes = document.querySelectorAll('.category-checkbox input:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

// ==================== ГЕНЕРАЦИЯ РИТУАЛОВ ====================

function generateRituals() {
    const count = parseInt(document.getElementById('ritualCount').textContent);
    const activeCategories = getActiveCategories();
    const includeHardMode = document.getElementById('includeHardMode').checked;
    const includeQuickRituals = document.getElementById('includeQuickRituals').checked;
    const morningOnly = document.getElementById('morningOnly').checked;
    const eveningOnly = document.getElementById('eveningOnly').checked;
    
    if (activeCategories.length === 0) {
        alert('Выберите хотя бы одну категорию ритуалов!');
        return;
    }
    
    let availableRituals = [];
    
    for (const category of activeCategories) {
        const rituals = ritualDatabase[category] || [];
        for (const ritual of rituals) {
            let valid = true;
            if (includeHardMode && ritual.intensity !== 'hard') valid = false;
            if (includeQuickRituals && ritual.duration !== 'short') valid = false;
            if (morningOnly && ritual.timeOfDay !== 'morning') valid = false;
            if (eveningOnly && ritual.timeOfDay !== 'evening') valid = false;
            if (valid) {
                availableRituals.push({
                    ...ritual,
                    id: Date.now() + Math.random(),
                    category: category,
                    completed: false
                });
            }
        }
    }
    
    for (const ritual of customRituals) {
        if (activeCategories.includes(ritual.category)) {
            let valid = true;
            if (includeQuickRituals && ritual.duration !== 'short') valid = false;
            if (morningOnly && ritual.timeOfDay !== 'morning') valid = false;
            if (eveningOnly && ritual.timeOfDay !== 'evening') valid = false;
            if (valid) {
                availableRituals.push({ ...ritual, completed: false });
            }
        }
    }
    
    availableRituals = shuffleArray(availableRituals);
    currentRituals = availableRituals.slice(0, count);
    
    displayRituals();
    saveData();
    playSound('generate');
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getRitualsByMood(mood) {
    const moodMapping = {
        energetic: ['body', 'productivity'],
        calm: ['mind', 'soul'],
        creative: ['creativity', 'soul'],
        focused: ['mind', 'productivity', 'knowledge'],
        social: ['social'],
        reflective: ['mind', 'soul', 'knowledge']
    };
    
    const categories = moodMapping[mood] || Object.keys(ritualDatabase);
    const allRituals = [];
    
    for (const cat of categories) {
        const rituals = ritualDatabase[cat] || [];
        allRituals.push(...rituals.map(r => ({ ...r, category: cat })));
    }
    
    return shuffleArray(allRituals);
}

// ==================== ОТОБРАЖЕНИЕ ====================

function displayRituals() {
    const container = document.getElementById('ritualsList');
    const emptyState = document.getElementById('emptyState');
    
    if (!container) return;
    
    if (currentRituals.length === 0) {
        container.style.display = 'none';
        emptyState.style.display = 'block';
        updateProgress();
        return;
    }
    
    container.style.display = 'flex';
    emptyState.style.display = 'none';
    
    const completedCount = currentRituals.filter(r => r.completed).length;
    const totalCount = currentRituals.length;
    updateProgress(completedCount, totalCount);
    
    container.innerHTML = currentRituals.map(ritual => `
        <div class="ritual-item ${ritual.completed ? 'completed' : ''}" data-id="${ritual.id}">
            <div class="ritual-checkbox" onclick="toggleRitual('${ritual.id}')">
                ${ritual.completed ? '✓' : ''}
            </div>
            <div class="ritual-content">
                <div class="ritual-title">${escapeHtml(ritual.title)}</div>
                <div class="ritual-description">${escapeHtml(ritual.description)}</div>
                <div class="ritual-meta">
                    <span class="ritual-category">${getCategoryEmoji(ritual.category)} ${getCategoryName(ritual.category)}</span>
                    <span class="ritual-duration">${getDurationIcon(ritual.duration)} ${getDurationName(ritual.duration)}</span>
                    <span class="ritual-time">${getTimeIcon(ritual.timeOfDay)} ${getTimeName(ritual.timeOfDay)}</span>
                </div>
            </div>
            <div class="ritual-actions">
                <button class="ritual-timer" onclick="startTimerForRitual('${ritual.id}')" title="Запустить таймер">⏱️</button>
                ${ritual.isCustom ? `<button class="ritual-delete" onclick="deleteCustomRitual('${ritual.id}')">🗑️</button>` : ''}
            </div>
        </div>
    `).join('');
}

function updateProgress(completed = null, total = null) {
    if (completed === null) {
        completed = currentRituals.filter(r => r.completed).length;
        total = currentRituals.length;
    }
    
    const percent = total > 0 ? (completed / total) * 100 : 0;
    const circumference = 2 * Math.PI * 26;
    const offset = circumference * (1 - percent / 100);
    
    const circle = document.getElementById('progressCircle');
    if (circle) {
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = offset;
    }
    
    const progressText = document.getElementById('progressText');
    if (progressText) {
        progressText.textContent = `${completed}/${total}`;
    }
}

function toggleRitual(id) {
    const ritual = currentRituals.find(r => r.id == id);
    if (!ritual) return;
    
    if (!ritual.completed) {
        ritual.completed = true;
        completedRituals.push(ritual);
        totalCompleted++;
        
        const today = new Date().toDateString();
        const lastDate = localStorage.getItem('lastRitualDate');
        if (lastDate === today) {
            streak++;
            if (streak > bestStreak) bestStreak = streak;
        } else {
            streak = 1;
        }
        localStorage.setItem('lastRitualDate', today);
        
        archive.unshift({ ...ritual, completedDate: new Date().toISOString() });
        if (archive.length > 100) archive.pop();
        
        const weekKey = getWeekKey();
        weeklyData[weekKey] = (weeklyData[weekKey] || 0) + 1;
        
        playSound('complete');
        showMotivation();
        checkAchievements();
    }
    
    displayRituals();
    updateStats();
    saveData();
}

function deleteCustomRitual(id) {
    if (confirm('Удалить этот ритуал?')) {
        customRituals = customRituals.filter(r => r.id != id);
        currentRituals = currentRituals.filter(r => r.id != id);
        saveData();
        displayRituals();
        playSound('delete');
    }
}

// ==================== ТАЙМЕР ====================

function startTimerForRitual(ritualId) {
    const ritual = currentRituals.find(r => r.id == ritualId);
    if (!ritual) return;
    
    activeTimerRitual = ritual;
    const durationMap = { short: 10 * 60, medium: 20 * 60, long: 30 * 60 };
    timerSeconds = durationMap[ritual.duration] || 10 * 60;
    
    const timerContainer = document.getElementById('timerContainer');
    const timerCurrentRitual = document.getElementById('timerCurrentRitual');
    
    timerCurrentRitual.innerHTML = `<strong>${escapeHtml(ritual.title)}</strong><br>${escapeHtml(ritual.description)}`;
    timerContainer.style.display = 'block';
    
    updateTimerDisplay();
    playSound('timerStart');
    
    document.getElementById('timerStartBtn').disabled = false;
    document.getElementById('timerPauseBtn').disabled = true;
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    document.getElementById('timerMinutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('timerSeconds').textContent = String(seconds).padStart(2, '0');
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
        } else {
            stopTimer();
            playSound('timerEnd');
            alert(`🎉 Отлично! Ритуал "${activeTimerRitual.title}" завершён! 🎉`);
            document.getElementById('timerContainer').style.display = 'none';
            if (activeTimerRitual && !activeTimerRitual.completed) {
                toggleRitual(activeTimerRitual.id);
            }
            activeTimerRitual = null;
        }
    }, 1000);
    
    document.getElementById('timerStartBtn').disabled = true;
    document.getElementById('timerPauseBtn').disabled = false;
    playSound('timerTick');
}

function pauseTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    document.getElementById('timerStartBtn').disabled = false;
    document.getElementById('timerPauseBtn').disabled = true;
    playSound('timerPause');
}

function resetTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    if (activeTimerRitual) {
        const durationMap = { short: 10 * 60, medium: 20 * 60, long: 30 * 60 };
        timerSeconds = durationMap[activeTimerRitual.duration] || 10 * 60;
        updateTimerDisplay();
    }
    document.getElementById('timerStartBtn').disabled = false;
    document.getElementById('timerPauseBtn').disabled = true;
    playSound('timerReset');
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// ==================== СТАТИСТИКА ====================

function updateStats() {
    document.getElementById('streakCount').textContent = streak;
    document.getElementById('bestStreak').textContent = bestStreak;
    document.getElementById('totalRituals').textContent = totalCompleted;
    document.getElementById('totalCompleted').textContent = totalCompleted;
    
    const weekKey = getWeekKey();
    const weeklyTotal = weeklyData[weekKey] || 0;
    const weeklyPercent = Math.min(100, Math.round((weeklyTotal / 35) * 100));
    document.getElementById('weeklyCompletion').textContent = `${weeklyPercent}%`;
    
    const motivationQuotes = [
        "Маленькие шаги ведут к большим изменениям ✨",
        "Каждый день — новая возможность 🌟",
        "Ты сильнее, чем думаешь 💪",
        "Сегодня — лучший день для начала 🚀",
        "Верь в себя! ❤️",
        "Один ритуал сегодня — привычка навсегда 🎯",
        "Ты делаешь это! 🔥",
        "Каждый выполненный ритуал меняет тебя 🌱"
    ];
    document.getElementById('motivationQuote').textContent = motivationQuotes[Math.floor(Math.random() * motivationQuotes.length)];
}

function showMotivation() {
    const motivationDiv = document.querySelector('.stat-card:last-child .stat-value');
    if (motivationDiv) {
        motivationDiv.textContent = '🎉';
        setTimeout(() => {
            motivationDiv.textContent = '✨';
        }, 2000);
    }
}

function getWeekKey() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const days = Math.floor((now - start) / (24 * 60 * 60 * 1000));
    return `week_${Math.ceil(days / 7)}`;
}

// ==================== ДОСТИЖЕНИЯ ====================

const achievements = [
    { id: 'first', title: 'Первый шаг', desc: 'Выполнить первый ритуал', icon: '🌱', condition: () => totalCompleted >= 1 },
    { id: 'streak3', title: 'Начало пути', desc: 'Серия 3 дня', icon: '🔥', condition: () => streak >= 3 },
    { id: 'streak7', title: 'Неделя привычек', desc: 'Серия 7 дней', icon: '⭐', condition: () => streak >= 7 },
    { id: 'streak30', title: 'Мастер ритуалов', desc: 'Серия 30 дней', icon: '🏆', condition: () => streak >= 30 },
    { id: 'rituals10', title: 'Десятка', desc: 'Выполнить 10 ритуалов', icon: '🎯', condition: () => totalCompleted >= 10 },
    { id: 'rituals50', title: 'Пятидесятник', desc: 'Выполнить 50 ритуалов', icon: '💪', condition: () => totalCompleted >= 50 },
    { id: 'rituals100', title: 'Сотня', desc: 'Выполнить 100 ритуалов', icon: '🌟', condition: () => totalCompleted >= 100 },
    { id: 'allCategories', title: 'Универсал', desc: 'Выполнить ритуалы из всех категорий', icon: '🌈', condition: () => {
        const categories = new Set(completedRituals.map(r => r.category));
        return categories.size >= 8;
    }},
    { id: 'hardMode', title: 'Экстремал', desc: 'Выполнить 10 сложных ритуалов', icon: '⚡', condition: () => completedRituals.filter(r => r.intensity === 'hard').length >= 10 },
    { id: 'earlyBird', title: 'Жаворонок', desc: 'Выполнить 10 утренних ритуалов', icon: '🌅', condition: () => completedRituals.filter(r => r.timeOfDay === 'morning').length >= 10 },
    { id: 'nightOwl', title: 'Сова', desc: 'Выполнить 10 вечерних ритуалов', icon: '🌙', condition: () => completedRituals.filter(r => r.timeOfDay === 'evening').length >= 10 },
    { id: 'master', title: 'Мастер ритуалов', desc: 'Выполнить 500 ритуалов', icon: '👑', condition: () => totalCompleted >= 500 }
];

function checkAchievements() {
    let unlocked = 0;
    achievements.forEach(achievement => {
        if (achievement.condition()) unlocked++;
    });
    document.getElementById('achievementsCount').textContent = `${unlocked}/${achievements.length}`;
    displayAchievements();
}

function displayAchievements() {
    const container = document.getElementById('achievementsGrid');
    if (!container) return;
    
    container.innerHTML = achievements.map(ach => {
        const unlocked = ach.condition();
        return `
            <div class="achievement-card ${unlocked ? 'unlocked' : ''}">
                <div class="achievement-icon">${ach.icon}</div>
                <div class="achievement-title">${ach.title}</div>
                <div class="achievement-desc">${ach.desc}</div>
            </div>
        `;
    }).join('');
}

// ==================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ====================

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function getCategoryEmoji(category) {
    const emojis = { mind: '🧠', body: '💪', soul: '🌸', productivity: '📊', social: '👥', creativity: '🎨', knowledge: '📚', nature: '🌿' };
    return emojis[category] || '✨';
}

function getCategoryName(category) {
    const names = { mind: 'Ментальное', body: 'Тело', soul: 'Душа', productivity: 'Продуктивность', social: 'Социальное', creativity: 'Творчество', knowledge: 'Знания', nature: 'Природа' };
    return names[category] || category;
}

function getDurationIcon(duration) {
    return { short: '⏱️', medium: '⏰', long: '🐘' }[duration] || '⏱️';
}

function getDurationName(duration) {
    return { short: 'Быстрый', medium: 'Средний', long: 'Долгий' }[duration] || duration;
}

function getTimeIcon(time) {
    return { morning: '🌅', day: '☀️', evening: '🌙', any: '🕒' }[time] || '🕒';
}

function getTimeName(time) {
    return { morning: 'Утро', day: 'День', evening: 'Вечер', any: 'Любое' }[time] || time;
}

// ==================== ЗВУКИ ====================

function playSound(type) {
    if (!soundEnabled) return;
    const sounds = {
        generate: new Audio('data:audio/wav;base64,U3RlYWQ='),
        complete: new Audio('data:audio/wav;base64,U3RlYWQ='),
        delete: new Audio('data:audio/wav;base64,U3RlYWQ='),
        timerStart: new Audio('data:audio/wav;base64,U3RlYWQ='),
        timerTick: new Audio('data:audio/wav;base64,U3RlYWQ='),
        timerPause: new Audio('data:audio/wav;base64,U3RlYWQ='),
        timerReset: new Audio('data:audio/wav;base64,U3RlYWQ='),
        timerEnd: new Audio('data:audio/wav;base64,U3RlYWQ=')
    };
    const audio = sounds[type];
    if (audio) audio.play().catch(() => {});
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    updateSoundButton();
    saveData();
}

function updateSoundButton() {
    const btn = document.getElementById('soundToggleBtn');
    if (btn) {
        btn.innerHTML = soundEnabled ? '🔊' : '🔇';
        btn.title = soundEnabled ? 'Выключить звуки' : 'Включить звуки';
    }
}

// ==================== ПОГОДА ====================

function initWeather() {
    const weatherInfo = document.getElementById('weatherInfo');
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            try {
                const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&current_weather=true`);
                const data = await response.json();
                const temp = Math.round(data.current_weather.temperature);
                const weatherCode = data.current_weather.weathercode;
                const weatherIcon = getWeatherIcon(weatherCode);
                document.getElementById('weatherTemp').textContent = `${temp}°C`;
                document.querySelector('.weather-icon').textContent = weatherIcon;
            } catch(e) {
                document.getElementById('weatherTemp').textContent = '--°C';
            }
        }, () => {
            document.getElementById('weatherTemp').textContent = '--°C';
        });
    }
}

function getWeatherIcon(code) {
    if (code === 0) return '☀️';
    if (code <= 3) return '⛅';
    if (code <= 49) return '🌫️';
    if (code <= 59) return '🌧️';
    if (code <= 69) return '❄️';
    if (code <= 79) return '🌨️';
    if (code <= 99) return '⛈️';
    return '🌡️';
}

// ==================== ДАТА И МАНТРА ====================

function setTodayDate() {
    const today = new Date();
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    document.getElementById('todayDate').textContent = today.toLocaleDateString('ru-RU', options);
    
    const weekdays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    document.getElementById('weekdayName').textContent = weekdays[today.getDay()];
    
    const mantras = [
        "Сегодня я выбираю осознанность и спокойствие",
        "Каждый мой ритуал делает меня сильнее",
        "Я благодарен за этот день и его возможности",
        "Мои привычки формируют моё будущее",
        "Сегодня я буду добр к себе",
        "Я открыт новым возможностям и изменениям",
        "Мой день начинается с благодарности",
        "Я способен на большее, чем думаю"
    ];
    document.querySelector('.mantra-text').textContent = mantras[today.getDate() % mantras.length];
}

// ==================== АНИМАЦИИ ====================

function initParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = 'rgba(255,255,255,0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `floatParticle ${3 + Math.random() * 5}s linear infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(particle);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% { transform: translateY(0px) translateX(0px); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// ==================== ПРЕСЕТЫ ====================

function saveCurrentPreset() {
    const presetName = prompt('Введите название пресета:');
    if (!presetName) return;
    
    const preset = {
        name: presetName,
        count: parseInt(document.getElementById('ritualCount').textContent),
        categories: getActiveCategories(),
        hardMode: document.getElementById('includeHardMode').checked,
        quickRituals: document.getElementById('includeQuickRituals').checked,
        morningOnly: document.getElementById('morningOnly').checked,
        eveningOnly: document.getElementById('eveningOnly').checked
    };
    
    savedPresets.push(preset);
    saveData();
    alert(`Пресет "${presetName}" сохранён!`);
}

// ==================== АРХИВ ====================

function toggleArchive() {
    const archiveList = document.getElementById('archiveList');
    const toggle = document.querySelector('.archive-toggle');
    if (archiveList.style.display === 'none') {
        archiveList.style.display = 'flex';
        toggle.textContent = '▲';
        displayArchive();
    } else {
        archiveList.style.display = 'none';
        toggle.textContent = '▼';
    }
}

function displayArchive() {
    const container = document.getElementById('archiveList');
    if (!container) return;
    
    if (archive.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding:20px; color:var(--gray);">Пока ничего не выполнено</div>';
        return;
    }
    
    container.innerHTML = archive.slice(0, 50).map(item => `
        <div class="archive-item">
            <span>${getCategoryEmoji(item.category)} ${escapeHtml(item.title)}</span>
            <span class="archive-date">${new Date(item.completedDate).toLocaleDateString()}</span>
        </div>
    `).join('');
}

// ==================== ШАРИНГ ====================

function shareProgress() {
    const text = `Я выполнил ${totalCompleted} ритуалов в RITUALIS! 🔥 Серия: ${streak} дней подряд! Присоединяйся! ✨`;
    if (navigator.share) {
        navigator.share({ title: 'Мой прогресс в RITUALIS', text: text });
    } else {
        navigator.clipboard.writeText(text);
        alert('Текст скопирован в буфер обмена!');
    }
}

// ==================== ОЧИСТКА ====================

function resetAll() {
    if (confirm('Сбросить все данные? Это действие нельзя отменить.')) {
        localStorage.clear();
        location.reload();
    }
}

// ==================== ИНИЦИАЛИЗАЦИЯ СОБЫТИЙ ====================

function initEventListeners() {
    document.getElementById('generateBtn').onclick = () => generateRituals();
    document.getElementById('resetAllBtn').onclick = () => resetAll();
    document.getElementById('shareBtn').onclick = () => shareProgress();
    document.getElementById('soundToggleBtn').onclick = () => toggleSound();
    document.getElementById('savePresetBtn').onclick = () => saveCurrentPreset();
    document.getElementById('quickStartBtn').onclick = () => generateRituals();
    
    document.getElementById('decreaseCount').onclick = () => {
        let val = parseInt(document.getElementById('ritualCount').textContent);
        if (val > 1) document.getElementById('ritualCount').textContent = val - 1;
    };
    document.getElementById('increaseCount').onclick = () => {
        let val = parseInt(document.getElementById('ritualCount').textContent);
        if (val < 15) document.getElementById('ritualCount').textContent = val + 1;
    };
    
    document.getElementById('randomBtn').onclick = () => {
        const randomRitual = getRandomRitual();
        if (randomRitual) {
            alert(`${randomRitual.title}\n\n${randomRitual.description}`);
        }
    };
    
    document.getElementById('moodGenerateBtn').onclick = () => {
        const activeMood = document.querySelector('.mood-segment.active');
        if (!activeMood) {
            alert('Выберите настроение!');
            return;
        }
        const mood = activeMood.dataset.mood;
        const rituals = getRitualsByMood(mood);
        const count = parseInt(document.getElementById('ritualCount').textContent);
        currentRituals = rituals.slice(0, count).map(r => ({ ...r, id: Date.now() + Math.random(), completed: false }));
        displayRituals();
        playSound('generate');
    };
    
    document.querySelectorAll('.mood-segment').forEach(segment => {
        segment.onclick = () => {
            document.querySelectorAll('.mood-segment').forEach(s => s.classList.remove('active'));
            segment.classList.add('active');
        };
    });
    
    document.getElementById('timerStartBtn').onclick = () => startTimer();
    document.getElementById('timerPauseBtn').onclick = () => pauseTimer();
    document.getElementById('timerResetBtn').onclick = () => resetTimer();
    document.getElementById('timerCloseBtn').onclick = () => {
        stopTimer();
        document.getElementById('timerContainer').style.display = 'none';
        activeTimerRitual = null;
    };
    
    const modalClose = document.querySelectorAll('.modal .close');
    modalClose.forEach(btn => {
        btn.onclick = () => {
            btn.closest('.modal').style.display = 'none';
        };
    });
    
    window.onclick = (e) => {
        document.querySelectorAll('.modal').forEach(modal => {
            if (e.target === modal) modal.style.display = 'none';
        });
    };
    
    const customRitualForm = document.getElementById('customRitualForm');
    if (customRitualForm) {
        customRitualForm.onsubmit = (e) => {
            e.preventDefault();
            const newRitual = {
                id: Date.now(),
                title: document.getElementById('customTitle').value,
                category: document.getElementById('customCategory').value,
                duration: document.getElementById('customDuration').value,
                timeOfDay: document.getElementById('customTimeOfDay').value,
                description: document.getElementById('customDescription').value || 'Нет описания',
                intensity: 'normal',
                isCustom: true
            };
            customRituals.push(newRitual);
            saveData();
            generateRituals();
            document.getElementById('customRitualModal').style.display = 'none';
            alert('Ритуал добавлен!');
        };
    }
    
    document.getElementById('addCustomRitual')?.addEventListener('click', () => {
        document.getElementById('customRitualModal').style.display = 'flex';
    });
}

function getRandomRitual() {
    const allRituals = [];
    for (const cat in ritualDatabase) {
        allRituals.push(...ritualDatabase[cat].map(r => ({ ...r, category: cat })));
    }
    return allRituals[Math.floor(Math.random() * allRituals.length)];
}

// ==================== ЗАПУСК ====================

document.addEventListener('DOMContentLoaded', init);