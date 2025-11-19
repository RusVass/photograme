# Testing Guide

## Налаштування

Після встановлення залежностей (`npm install`), тести готові до використання.

## Запуск тестів

```bash
# Запустити всі тести
npm test

# Запустити тести в watch mode (автоматично перезапускає при змінах)
npm run test:watch

# Запустити тести з coverage звітом
npm run test:coverage
```

## Структура тестів

Тести розташовані поруч з кодом, який вони тестують:

```
src/
  components/
    ui/
      __tests__/
        button.test.tsx
        input.test.tsx
  lib/
    __tests__/
      utils.test.ts
```

Або можна використовувати формат `*.test.ts` / `*.spec.ts` в будь-якому місці.

## Написання тестів

### Приклад тесту для компонента

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../button';

describe('Button component', () => {
  it('should render button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('should handle click events', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    
    render(<Button onClick={handleClick}>Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    
    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Приклад тесту для утиліти

```typescript
import { cn } from '../utils';

describe('cn utility function', () => {
  it('should merge class names correctly', () => {
    const result = cn('class1', 'class2');
    expect(result).toContain('class1');
    expect(result).toContain('class2');
  });
});
```

## Тестування з Firebase

Для тестування компонентів, які використовують Firebase, потрібно мокувати Firebase модулі:

```typescript
jest.mock('@/firebaseConfig', () => ({
  db: {},
  auth: {},
  storage: {},
}));
```

## Coverage

Coverage звіт генерується в директорії `coverage/` після запуску `npm run test:coverage`.

Мінімальні пороги coverage налаштовані на 0% (можна змінити в `jest.config.js`).

## Best Practices

1. **Тестуйте поведінку, а не реалізацію** - фокусуйтеся на тому, що робить компонент, а не як він це робить
2. **Використовуйте доступні селектори** - `getByRole`, `getByLabelText` замість `getByTestId`
3. **Тестуйте user interactions** - використовуйте `@testing-library/user-event` для симуляції дій користувача
4. **Ізолюйте тести** - кожен тест повинен бути незалежним
5. **Назви тестів описові** - використовуйте `describe` та `it` для створення читабельних назв

## Troubleshooting

### Помилка "Cannot find module"
Перевірте, чи правильно налаштований `moduleNameMapper` в `jest.config.js` для ваших aliases.

### Помилки з ESM модулями
Jest налаштований для роботи з ESM через `ts-jest`. Якщо виникають проблеми, перевірте `jest.config.js`.

### Помилки з CSS модулями
CSS модулі мокуються через `identity-obj-proxy`. Якщо потрібні додаткові моки, додайте їх в `jest.config.js`.

