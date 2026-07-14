import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Введите корректный email").max(254),
  password: z.string().min(8, "Минимум 8 символов").max(128),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Укажите имя").max(80),
    organizationName: z.string().trim().min(2, "Укажите название компании").max(120),
    email: z.string().trim().email("Введите корректный email").max(254),
    password: z
      .string()
      .min(10, "Минимум 10 символов")
      .max(128)
      .regex(/[A-ZА-Я]/, "Добавьте заглавную букву")
      .regex(/[0-9]/, "Добавьте цифру"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });
