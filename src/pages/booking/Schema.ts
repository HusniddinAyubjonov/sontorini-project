import * as yup from "yup";

export const schema = yup.object({
  name: yup
    .string()
    .required("Имя обязательно для заполнения")
    .min(3, "Имя должно содержать не менее 3 символов")
    .max(20, "Имя должно содержать не более 20 символов"),
  phone: yup
    .string()
    .required("Телефон обязателен для заполнения")
    .matches(/^\+?\d{6,15}$/, "Введите корректный номер телефона"),
  checkIn: yup.string().required("Дата заезда обязательна"),
  checkOut: yup
    .string()
    .required("Дата выезда обязательна")
    .test(
      "checkOutAfterCheckIn",
      "Дата выезда должна быть позже даты заезда",
      function (value) {
        const { checkIn } = this.parent;
        return !checkIn || !value || new Date(value) > new Date(checkIn);
      }
    ),
  adults: yup.string().required("Выберите количество взрослых"),
  children: yup.string().required("Выберите количество детей"),
  roomType: yup.string().required("Выберите тип номера"),
  agree: yup
    .boolean()
    .oneOf([true], "Вы должны принять Политику конфиденциальности"),
});