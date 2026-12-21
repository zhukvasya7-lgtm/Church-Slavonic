const dictionary = [
    { w: "Абие", f: "Никогда, потом", t: "Тотчас, немедленно, сразу" },
    { w: "Агнец", f: "Жертва вообще", t: "Ягненок (также Святой Хлеб для Причастия)" },
    { w: "Алчба", f: "Жадность, корысть", t: "Голод, сильное желание" },
    { w: "Безвременный", f: "Преждевременный", t: "Вечный, вне времени (о Боге)" },
    { w: "Бездна", f: "Пропасть", t: "Океан, огромная толща воды; безграничность" },
    { w: "Безобразный", f: "Уродливый", t: "Не имеющий вида, бесформенный" },
    { w: "Безумный", f: "Сумасшедший", t: "Неразумный, отвергающий Бога" },
    { w: "Бесчинный", f: "Хулиганский", t: "Нарушающий порядок, нестройный" },
    { w: "Благий", f: "Блаженный, юродивый", t: "Добрый, хороший, полезный" },
    { w: "Благодарный", f: "Испытывающий признательность", t: "Щедрый, дарующий благо (иногда о Боге)" },
    { w: "Благословить", f: "Перекрестить", t: "Похвалить, пожелать добра, прославить" },
    { w: "Блажить", f: "Капризничать, сходить с ума", t: "Прославлять, называть счастливым" },
    { w: "Блуд", f: "Разврат", t: "Любое заблуждение, уклонение от истины" },
    { w: "Богатство", f: "Деньги, имущество", t: "Изобилие (часто духовных даров)" },
    { w: "Болезнь", f: "Недуг, хворь", t: "Боль, скорбь, сильное душевное страдание" },
    { w: "Брань", f: "Ругань", t: "Война, битва, духовная борьба" },
    { w: "Брение", f: "Бремя, тяжесть", t: "Грязь, глина, прах" },
    { w: "Буй", f: "Буйный, агрессивный", t: "Глупый, неразумный, дерзкий" },
    { w: "Бытие", f: "Жизнь, существование", t: "Происхождение, возникновение, сотворение" },
    { w: "Ваяти", f: "Лепить скульптуру", t: "Вырезать, гравировать (по дереву или камню)" },
    { w: "Ведро", f: "Емкость для воды", t: "Ясная, солнечная, тихая погода" },
    { w: "Велий", f: "Велел", t: "Великий, большой" },
    { w: "Вера", f: "Религия", t: "Доверие, верность, убежденность" },
    { w: "Вещь", f: "Предмет", t: "Дело, событие, сущность, природа" },
    { w: "Вина", f: "Проступок", t: "Причина, повод, основание" },
    { w: "Вкус", f: "Ощущение от еды", t: "Опыт, испытание («вкусите и видите» — испытайте)" },
    { w: "Власть", f: "Политическая сила", t: "Право, возможность, свобода выбора" },
    { w: "Воня", f: "Зловоние, дурной запах", t: "Запах вообще (чаще приятный — «воня благоухания»)" },
    { w: "Восхитить", f: "Вызвать восторг", t: "Украсть, похитить, поднять вверх" },
    { w: "Враг", f: "Неприятель (человек)", t: "Дьявол, сатана" },
    { w: "Врач", f: "Медик", t: "Колдун, шептун (в отрицательном смысле) или Целитель (о Христе)" }
];

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let mistakes = [];

function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr;
}

function startQuiz() {
    const requestedCount = parseInt(document.getElementById('question-count').value, 10);
    const actualCount = Math.min(requestedCount, dictionary.length);

    currentQuestions = shuffle(dictionary).slice(0, actualCount);
    currentIndex = 0;
    score = 0;
    mistakes = [];

    document.getElementById('setup-screen').classList.remove('active');
    document.getElementById('result-screen').classList.remove('active');
    document.getElementById('quiz-screen').classList.add('active');

    showQuestion();
}

function showQuestion() {
    const q = currentQuestions[currentIndex];
    document.getElementById('progress-text').textContent = 'Вопрос ' + (currentIndex + 1) + ' из ' + currentQuestions.length;
    document.getElementById('score-text').textContent = 'Счет: ' + score;
    document.getElementById('word-title').textContent = q.w;

    const feedbackEl = document.getElementById('feedback');
    feedbackEl.style.display = 'none';
    feedbackEl.innerHTML = '';

    const nextBtn = document.getElementById('next-btn');
    nextBtn.style.display = 'none';
    nextBtn.textContent = (currentIndex === currentQuestions.length - 1) ? 'Показать результаты' : 'Следующий вопрос';

    const otherPool = dictionary.filter(function(item) {
        return item.w !== q.w && item.t !== q.t && item.t !== q.f;
    });
    const randomTwo = shuffle(otherPool).slice(0, 2);

    const rawOptions = [
        { text: q.t, isCorrect: true, isFalseFriend: false },
        { text: q.f, isCorrect: false, isFalseFriend: true },
        { text: randomTwo[0].t, isCorrect: false, isFalseFriend: false },
        { text: randomTwo[1].t, isCorrect: false, isFalseFriend: false }
    ];

    const options = shuffle(rawOptions);
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    options.forEach(function(opt) {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.addEventListener('click', function() {
            handleAnswer(btn, opt, q);
        });
        container.appendChild(btn);
    });
}

function handleAnswer(selectedBtn, selectedOpt, questionObj) {
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(function(btn) {
        btn.disabled = true;
        if (btn.textContent === questionObj.t) {
            btn.classList.add('correct');
        }
    });

    const feedbackEl = document.getElementById('feedback');
    feedbackEl.style.display = 'block';

    if (selectedOpt.isCorrect) {
        score++;
        document.getElementById('score-text').textContent = 'Счет: ' + score;
        feedbackEl.innerHTML = '<strong>Верно!</strong> В современном русском языке это слово часто путают со значением «' + questionObj.f.toLowerCase() + '».';
    } else {
        selectedBtn.classList.add('wrong');
        mistakes.push(questionObj);
        const trapNote = selectedOpt.isFalseFriend ? 'Вы попались в ловушку «ложного друга переводчика»! ' : '';
        feedbackEl.innerHTML = '<strong>Неверно.</strong> ' + trapNote + 'В ЦСЯ слово <b>«' + questionObj.w + '»</b> означает: <b>' + questionObj.t.toLowerCase() + '</b>.';
    }

    document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-screen').classList.remove('active');
    document.getElementById('result-screen').classList.add('active');

    const total = currentQuestions.length;
    document.getElementById('final-score').textContent = score + ' / ' + total;

    const percent = Math.round((score / total) * 100);
    let msg = '';
    if (percent === 100) {
        msg = 'Безупречно! Вы отлично читаете церковнославянские тексты.';
    } else if (percent >= 70) {
        msg = 'Хороший результат! Большинство «ложных друзей» вас не обманули.';
    } else {
        msg = 'Неплохая тренировка! Стоит повторить слова из списка ниже.';
    }
    document.getElementById('result-message').textContent = msg;

    const mistakesContainer = document.getElementById('mistakes-container');
    if (mistakes.length === 0) {
        mistakesContainer.innerHTML = '';
    } else {
        let html = '<h3>Работа над ошибками:</h3>';
        mistakes.forEach(function(m) {
            html += '<div class="mistake-item">' +
                '<strong>' + m.w + '</strong><br>' +
                '✅ Настоящее значение: ' + m.t + '<br>' +
                '❌ Ложное значение: ' + m.f +
                '</div>';
        });
        mistakesContainer.innerHTML = html;
    }
}

function resetQuiz() {
    document.getElementById('result-screen').classList.remove('active');
    document.getElementById('setup-screen').classList.add('active');
}

document.getElementById('start-btn').addEventListener('click', startQuiz);
document.getElementById('next-btn').addEventListener('click', nextQuestion);
document.getElementById('reset-btn').addEventListener('click', resetQuiz);
