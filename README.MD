# AQA Course Project – Playwright (TypeScript)

## 📌 Опис проєкту
Цей репозиторій містить курсовий проєкт з автоматизованого тестування, реалізований на **TypeScript** з використанням **Playwright Test**.

Проєкт демонструє повний підхід до автоматизації тестування:
- API тестування
- UI (E2E) тестування
- Інтеграційне тестування (API → UI)
- Генерацію HTML-звітів
- Автоматичний запуск тестів у CI/CD (GitHub Actions)

Як тестовий ресурс використовується вебзастосунок:  
👉 **https://new.fophelp.pro**

---

## 🧪 Типи тестів у проєкті

### 🔹 API Tests
API тести покривають:
- авторизацію (login / logout)
- перевірку доступу неавторизованого користувача
- роботу з витратами (expenses)
- роботу з доходами (incomes)

---

### 🔹 UI Tests
UI тести перевіряють:
- навігацію між сторінками
- коректне відображення компонентів сторінки у браузері

---

### 🔹 Integration Tests (API → UI)
Інтеграційні тести перевіряють звʼязок між API та UI:
- дані створюються через API
- після цього перевіряється їх відображення в UI

---

## 🛠 Використані технології

- **TypeScript**
- **Playwright Test**
- **Node.js**
- **GitHub Actions (CI/CD)**
- **HTML Reporter**
- **dotenv**

---

## 📂 Структура проєкту

```text
src/
 ├─ api/
 │   ├─ clients/
 │   └─ helpers/
 |─ pages/
 |─ components/

tests/
 ├─ api/
 │   ├─ auth/
 │   ├─ expenses/
 │   └─ incomes/
 ├─ ui/
 └─ integration/

.github/
 └─ workflows/
     └─ playwright.yml

playwright.config.ts
package.json
README.md
.env.example
```


### ▶️ Запуск тестів та налаштування проєкту

### Встановлення

- ```git clone https://github.com/ValiuhaV/aqa_course_project.git```
- ```cd aqa_course_project```
- ```npm install```
- ```cp .env.example .env```
- Відредагувати файл .env (Встановити змінні оточення)

### Запуск
- API тести
    - ```npx playwright test --project=api```

- UI (E2E) тести
    - ```npx playwright test --project=ui```

- Інтеграційні тести (API → UI)
    - ```npx playwright test --project=integration```

- Запуск усіх тестів
    - ```npx playwright test```

### Відкрити звіт
```npx playwright show-report```