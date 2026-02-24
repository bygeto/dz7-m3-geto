class User {
  constructor(login, password, username) {
    this.login = login;
    this.password = password;
    this.username = username;
  }
}

var users = [
  new User("admin", "1234", "Администратор"),
  new User("umar", "1111", "Умар"),
  new User("test", "0000", "Тестовый пользователь"),
  new User("Evgeniy", "6767", "Евгений Дмитриевич"),
];

var loginInput = document.getElementById("login");
var passwordInput = document.getElementById("password");
var button = document.getElementById("loginBtn");

button.addEventListener("click", function () {
  var foundUser = users.find(function (user) {
    return (
      user.login === loginInput.value && user.password === passwordInput.value
    );
  });

  if (foundUser) {
    Swal.fire({
      icon: "success",
      title: "Успешно",
      text: "Добро пожаловать, " + foundUser.username,
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Ошибка",
      text: "Неверный логин или пароль",
    });
  }
});

//спасибо за все уроки!!!///
