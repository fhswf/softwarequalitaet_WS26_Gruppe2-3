// TNKR

import { expect, test, type Page } from '@playwright/test';

async function addTodo(page: Page, text: string) {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill(text);
    await input.press('Enter');
}

test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
});

// Aufgabe 3.1 – Leere Eingaben abweisen
test('Leere Eingaben und reine Leerzeichen erzeugen keine Todos', async ({ page }) => {
    for (const text of ['', '   ']) {
        await addTodo(page, text);

        await expect(page.getByTestId('todo-item')).toHaveCount(0);
        await expect(page.locator('footer.footer')).toBeHidden();
    }
});

// Aufgabe 3.2 – Toggle All und Zähler-Synchronisation
test('Alle markieren und zurücksetzen aktualisiert Status und Zähler', async ({ page }) => {
    await addTodo(page, 'Einkaufen');
    await addTodo(page, 'Lernen');
    await addTodo(page, 'Aufräumen');

    const toggleAll = page.getByLabel('Mark all as complete');
    const items = page.getByTestId('todo-item');
    const count = page.getByTestId('todo-count');

    // Alle Todos als erledigt markieren
    await toggleAll.click();
    await expect(count).toHaveText('0 items left');
    await expect(items).toHaveClass([
        /completed/,
        /completed/,
        /completed/
    ]);

    // Alle Markierungen aufheben
    await toggleAll.click();
    await expect(count).toHaveText('3 items left');
    await expect(
        items.getByRole('checkbox', { checked: false })
    ).toHaveCount(3);
});

// Aufgabe 3.3 – Einzelnes Todo über Hover-Symbol löschen
test('Ein Todo lässt sich über das Löschsymbol beim Hover entfernen', async ({ page }) => {
    await addTodo(page, 'Einkaufen');

    const item = page.getByTestId('todo-item');

    await item.hover();
    await item.getByRole('button', { name: 'Delete' }).click();

    await expect(item).toHaveCount(0);
});

// Aufgabe 3.4 – Datenpersistenz im localStorage überprüfen
test('localStorage speichert beide Todos mit ihrem Erledigungsstatus', async ({ page }) => {
    await addTodo(page, 'Einkaufen');
    await addTodo(page, 'Lernen');

    await page.getByTestId('todo-item')
        .first()
        .getByRole('checkbox')
        .check();

    // Gespeicherte Daten auslesen und überprüfen
    await expect.poll(async () => {
        const storedData = await page.evaluate(() =>
            localStorage.getItem('react-todos')
        );

        return JSON.parse(storedData ?? '[]');
    }).toEqual([
        expect.objectContaining({
            title: 'Einkaufen',
            completed: true
        }),
        expect.objectContaining({
            title: 'Lernen',
            completed: false
        }),
    ]);
});
