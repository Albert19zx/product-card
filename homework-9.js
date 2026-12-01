import { comments } from "./comments.js";

// 2. Создаём массив чисел от 1 до 10.
// Оставляем числа, которые больше или равны 5.
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const filteredNumbers = numbers.filter(number => number >= 5);

console.log("2. Числа от 5:", filteredNumbers);


// 3. Создаём массив фильмов и проверяем наличие фильма.
const movies = ["Гладиатор", "Храброе сердце", "13 воин"];

const hasMovie = movies.includes("Гладиатор");

console.log("3. Есть ли Гладиатор:", hasMovie);


// 4. Создаём функцию, которая переворачивает массив.
function reverseArray(array) {
  return array.reverse();
}

// Переворачиваем оба исходных массива.
reverseArray(numbers);
reverseArray(movies);

console.log("4. Числа наоборот:", numbers);
console.log("4. Фильмы наоборот:", movies);


// 5–6. Массив comments создан и экспортирован в comments.js.
// Его импорт находится в первой строке этого файла.


// 7. Оставляем комментарии, у которых email содержит ".com".
const comComments = comments.filter(comment =>
  comment.email.includes(".com")
);

console.log("7. Комментарии с почтой .com:", comComments);


// 8. Если id <= 5, устанавливаем postId: 2.
// Если id > 5, устанавливаем postId: 1.
const commentsWithNewPostId = comments.map(comment => {
  return {
    ...comment,
    postId: comment.id <= 5 ? 2 : 1
  };
});

console.log("8. Комментарии с новым postId:", commentsWithNewPostId);


// 9. Оставляем в каждом объекте только id и name.
const commentsWithIdAndName = comments.map(comment => {
  return {
    id: comment.id,
    name: comment.name
  };
});

console.log("9. Только id и name:", commentsWithIdAndName);


// 10. Добавляем свойство isInvalid.
// Если body длиннее 180 символов — true.
// Если длина 180 символов или меньше — false.
const commentsWithValidation = comments.map(comment => {
  return {
    ...comment,
    isInvalid: comment.body.length > 180
  };
});

console.log("10. Комментарии с isInvalid:", commentsWithValidation);


// 11. Получаем массив почт с помощью reduce.
const emailsWithReduce = comments.reduce((emails, comment) => {
  emails.push(comment.email);
  return emails;
}, []);

console.log("11. Почты через reduce:", emailsWithReduce);

// Получаем такой же массив с помощью map.
const emailsWithMap = comments.map(comment => comment.email);

console.log("11. Почты через map:", emailsWithMap);


// 12. Превращаем массив почт в строку с помощью toString.
const emailsWithToString = emailsWithMap.toString();

console.log("12. Строка через toString:", emailsWithToString);

// Превращаем массив почт в строку с помощью join.
// Между почтами будут запятая и пробел.
const emailsWithJoin = emailsWithMap.join(", ");

console.log("12. Строка через join:", emailsWithJoin);