const form = document.getElementById("registrationForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
    // Скасовуємо стандартну поведінку форми
    event.preventDefault();

    // Отримуємо значення полів
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const passwordApproval = document.getElementById("passwordApproval").value;
    const dateB = document.getElementById("dateB").value;
    const country = document.getElementById("country").value;
    const abtSelf = document.getElementById("abtSelf").value;

    // Визначаємо обрану стать через getElementById()
    let gender = "Не вказано";
    if (document.getElementById("M").checked) {
        gender = document.getElementById("M").value;
    } else if (document.getElementById("F").checked) {
        gender = document.getElementById("F").value;
    }

    // Перевіряємо згоду з умовами
    const agreeYes = document.getElementById("y").checked;
    const agreeNo = document.getElementById("n").checked;

    // Перевірка умов: спочатку згода, потім збіг паролів
    if (!agreeYes || agreeNo) {
        result.style.color = "red";
        result.textContent = "Помилка: для реєстрації необхідно погодитися з умовами (оберіть лише «Так»).";
    } else if (password !== passwordApproval) {
        result.style.color = "red";
        result.textContent = "Помилка: паролі не збігаються!";
    } else {
        result.style.color = "green";
        result.textContent = 
            "Реєстрація успішна! Вітаємо, " + firstName + " " + lastName + "!\n" +
            "Електронна пошта: " + email + "\n" +
            "Дата народження: " + dateB + "\n" +
            "Стать: " + gender + "\n" +
            "Країна: " + country + "\n" +
            "Інформація про себе: " + (abtSelf ? abtSelf : "не вказано");
    }
});
