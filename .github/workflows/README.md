# CI/CD Pipeline Documentation

## Огляд

Цей проект використовує GitHub Actions для автоматизації CI/CD процесів.

## Workflows

### 1. `ci.yml` - Основний CI/CD Pipeline

Запускається при:
- Push до гілок `main` або `develop`
- Pull Request до гілок `main` або `develop`

**Jobs:**
- **lint-and-typecheck**: Перевіряє код на помилки лінтера та TypeScript
- **build**: Створює production build проекту
- **deploy**: Автоматично деплоїть на Vercel (тільки для `main` branch)

### 2. `pr-checks.yml` - Перевірки для Pull Requests

Запускається при створенні Pull Request до `main` або `develop`.

**Jobs:**
- **quality-checks**: Виконує всі перевірки якості коду без деплою

## Налаштування Secrets

Для роботи pipeline потрібно налаштувати наступні secrets в GitHub:

### Firebase Secrets (для білду):
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

### Vercel Secrets (для деплою):
- `VERCEL_TOKEN` - токен для Vercel CLI

## Як налаштувати Secrets

1. Перейдіть до вашого GitHub репозиторію
2. Settings → Secrets and variables → Actions
3. Додайте всі необхідні secrets

## Як отримати Vercel Token

1. Перейдіть до [Vercel Account Settings](https://vercel.com/account/tokens)
2. Створіть новий токен
3. Скопіюйте його та додайте як `VERCEL_TOKEN` secret

## Локальне тестування

Для локального тестування workflow використовуйте [act](https://github.com/nektos/act):

```bash
# Встановити act
brew install act  # macOS
# або
curl https://raw.githubusercontent.com/nektos/act/master/install.sh | sudo bash

# Запустити workflow локально
act push
```

## Troubleshooting

### Build fails через відсутність environment variables
- Переконайтеся, що всі Firebase secrets налаштовані в GitHub
- Для PR checks використовуються dummy значення, але build все одно може не пройти

### Deploy не запускається
- Перевірте, що ви знаходитесь на `main` branch
- Переконайтеся, що `VERCEL_TOKEN` налаштований правильно
- Перевірте, що Vercel проект пов'язаний з репозиторієм

