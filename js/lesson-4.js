// // 1 - отримай body елемент і виведи його в консоль;
// const body = document.querySelector('body');
// console.log(body);

// // 2 - отримай елемент id="title" і виведи його в консоль;
// const title = document.querySelector('#title');
// console.log(title);

// // 3 - отримай елемент class="list" і виведи його в консоль;
// const list = document.querySelector('.list');
// console.log(list);

// // 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;
// const topic = document.querySelectorAll('[data-topic]');
// console.log(topic);

// // 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// console.log(topic[0]);

// // 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
// console.log(topic[topic.length - 1]);

// // 7 - який елемент є сусідом для h1? Знайти і виведи його в консоль;
// const h1 = document.querySelector('h1');
// console.log(h1.nextElementSibling);

// // 8 - по тегу h3 знайти всі заголовки та виведи їх у консоль;
// const titles = document.querySelectorAll('h3');
// titles.forEach(title => console.log(title));

// // 9 - для кожного елмента h3 додай class="active", який змінить колір заголовка на червоний колір
// titles.forEach(title => title.classList.add('active'));

// // 10 - знайти елемент li який має атрибут data-topic з значенням "navigation" і виведи його в консоль;
// const li = document.querySelector('li[data-topic="navigation"]');
// console.log(li);

// // 11 - додай для знайденого елемента data-topic="navigation" атрибут style і зроби його backgroundColor жовтим
// li.setAttribute('style', 'background: yellow');

// // 12 - у елемента data-topic="navigation" знайди елемент р і зміни його текст на "Я змінив тут текст!".
// const text = li.querySelector('p');
// text.textContent = 'Я змінив тут текст!';

// // 13 - створи const currentTopic = "manipulation";
// //      після цього знайди елемент у якогоо атрибут data-topic має значення, яке зберігається у змінній currentTopic і виведи його в консоль;
// const currentTopic = 'manipulation';
// const currentTopicEl = document.querySelector(`[data-topic="${currentTopic}"]`);
// console.log(currentTopicEl);

// // 14 - додай до знайденого елемента атрибут style і зроби його backgroundColor блакитним;
// currentTopicEl.setAttribute('style', 'background-color: blue');

// // 15 - знайти в документі заголовок, який має class="completed" і виведи його в консоль;
// const completed = document.querySelector('.completed');
// console.log(completed);

// // 16 - видали елемент li в якому знаходиться заголовок, який має class="completed"
// const textDeleite = document.querySelector('li .completed');
// const parentLi = textDeleite.closest('li');
// console.dir(parentLi);
// parentLi.remove();
// console.dir(parentLi);

// // 17 - після заголовка h1 (перед списком) додай новий елемент p і задай йому наступний текст: "Об'єктна модель документа (Document Object Model)"
// const newText = document.createElement('p');
// newText.textContent = "Об'єктна модель документа (Document Object Model)";
// h1.insertAdjacentElement('afterend', newText);

// // 18 - додай новий елемент списку у кінець списка,
// //      його заголовок це - "Властивість innerHTML" а опис (р) - "Ще один спосіб створити DOM-елементи і помістити їх в дерево
// //      - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу".
// //      тобто, потрібно створити елемент LI потім наповнити H3 та P і готову LI закинути у кінець списку
// const lishku = document.querySelector('ul');
// const li = document.createElement('li');
// li.innerHTML = `<li>
//           <h3>Властивість innerHTML</h3>
//           <p>
//             Ще один спосіб створити DOM-елементи і помістити їх в дерево - це
//             використовувати рядки з тегами і дозволити браузеру зробити всю
//             важку роботу
//           </p>
//         </li>`;
// lishku.append(li);

// // 19 - зроби це саме, але використовуй шаблонні рядки та метод insertAdjacentHTML()
// lishku.insertAdjacentHTML('beforeend', li);

// // 20 - очисти список
// lishku.innerHTML = '';

//-------------------------------------------------------------------------------------

// Створіть контейнер div (з класом number-container) в HTML-документі
// та динамічно створіть 100 блоків (з класом number) наповнивши їх рандомними
// числами від 1 до 100 і додайте їх до контейнера div(numberContainer).
// Парні числа повинні мати зелений фон (додати клас even),
// Непарні числа - жовтий фон (додати клас odd).

// const randomNumber = () => Math.floor(Math.random() * 100) + 1;

// const container = document.createElement('div');
// container.classList.add('number-container');

// document.body.append(container);

// for (let i = 0; i <= 100; i++) {
//   const block = document.createElement('div');
//   block.classList.add('number');
//   const number = randomNumber();
//   block.textContent = number;

//   if (block.textContent % 2 === 0) {
//     block.classList.add('even');
//   } else {
//     block.classList.add('odd');
//   }

//   container.append(block);
// }

//-------------------------------------------------------------------------------------

// // Form Events, Input, Focus, Blur and Submit.

// // Використовуй шаблон форми з файлу html.

// const form = document.querySelector('.js-contact-form');
// form.addEventListener('input', onFormInput);
// const { userName } = form;
// const nameOutput = form.querySelector('.js-username-output');

// // 1 - При події `input`, якщо користувач ввів в поле більше
// // 6 символів то додати клас `success`. Якщо ж символів менше аніж 6,
// // то клас `error`

// function onFormInput() {
//   const userNameValue = userName.value.trim();

//   if (userNameValue.length >= 6) {
//     userName.classList.remove('error');
//     userName.classList.add('success');
//     nameOutput.textContent = userNameValue;
//   } else {
//     userName.classList.remove('success');
//     userName.classList.add('error');
//     nameOutput.textContent = 'Anonymous';
//   }
// }

// // 2 - При події `focus` зроби перевірку на пустоту поля інпута,
// // якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// // якщо при фокусі поле непусте, то `outline` => `'3px solid green'`

// form.addEventListener('focusin', onFormFocusAndBlur);

// function onFormFocusAndBlur() {
//   const userNameValue = userName.value.trim();

//   if (!(userNameValue === '') && userNameValue.length >= 6) {
//     userName.style.outline = '3px solid green';
//   } else {
//     userName.style.outline = '3px solid red';
//   }
// }

// // 3 - При події `blur` зроби перевірку на пустоту поля інпута,
// // якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// // якщо при фокусі поле непусте, то `outline` => `'3px solid lime'`

// form.addEventListener('focusout', onFormFocusAndBlur);

// // 4 - При події `submit`. Відміни поведінку браузера по змовчуванню.
// // Дістань данні з інпуту і чек боксу, зроби перевірку,
// // що інпут не порожній, також, що нажатий чек бокс у положення true,
// // якщо користувач все виконав вірно, збери данні (userName)
// // у обьект і виведи у консоль. У разі, якщо користувач не виконав
// // одну із умов, виведи повідомлення.
// // Також при події інпут реалізуй додавання ім`я користувача у span, замість слова "Anonymous".
// // Якщо користувач ввів ім`я, а потім видалив, зроби так,
// // щоб на місце повернулось дефолтне знаяення "Anonymous".
// // При відправці форми, очисти інпут, верни чек бокс у положення
// // false, верни дефолтне значення "Anonymous" у span.

// form.addEventListener('submit', onFormSubmit);

// function onFormSubmit(event) {
//   event.preventDefault();

//   const { accept: checkbox } = event.currentTarget.elements;
//   const userNameValue = userName.value.trim();

//   if (userNameValue.length >= 6 && checkbox.checked) {
//     const userData = {
//       name: userNameValue,
//     };

//     console.log(userData);
//   } else {
//     alert('Fill your name and agrre to the confidential politics!!!');
//   }

//   event.currentTarget.reset();
//   nameOutput.textContent = 'Anonymous';
//   userName.classList.remove('success', 'error');
//   userName.style.outline = 'none';
// }

//-------------------------------------------------------------------------------------

// Використовуй шаблон розмітки з файлу html та напиши наступний функціонал:
// При кліку на кнопку "Зменшити" квадрат стає меньшим на 20 пікселів,
// При кліку на кнопку "Збільшити" - квадрат стає більшим на 20 пікселів.

// const box = document.querySelector('.box');
// const decrease = document.querySelector('.js-decrease');
// const increase = document.querySelector('.js-increase');

// let boxWidth = 40;
// let boxHeight = 40;

// box.style.width = boxWidth + 'px';
// box.style.height = boxHeight + 'px';

// decrease.addEventListener('click', toDecrease);
// increase.addEventListener('click', toIncrease);

// function toDecrease() {
//   boxWidth -= 20;
//   boxHeight -= 20;

//   if (boxWidth < 20) boxWidth = 20;
//   if (boxHeight < 20) boxHeight = 20;

//   box.style.width = boxWidth + 'px';
//   box.style.height = boxHeight + 'px';
// }

// function toIncrease() {
//   boxWidth += 20;
//   boxHeight += 20;

//   box.style.width = boxWidth + 'px';
//   box.style.height = boxHeight + 'px';
// }
