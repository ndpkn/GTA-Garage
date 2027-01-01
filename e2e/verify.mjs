import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = "http://127.0.0.1:5173";
const out = "/tmp/gta-garage-e2e";
await mkdir(out, { recursive: true });

const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
page.setDefaultTimeout(90000);

const fixture = await context.newPage();
await fixture.setViewportSize({ width: 900, height: 520 });
await fixture.setContent(`<!doctype html>
<html><body style="margin:0;background:#101018;color:#f4f7ff;font-family:Arial,sans-serif">
  <div style="padding:48px">
    <div style="font-size:28px;letter-spacing:4px;color:#7cf">WAiNK SCAN</div>
    <div style="font-size:64px;font-weight:800;margin-top:24px">Grotti Cheetah</div>
    <div style="font-size:32px;margin-top:12px">'95 Grotti Cheetah</div>
  </div>
</body></html>`);
const fixturePath = `${out}/cheetah-screen.png`;
await fixture.screenshot({ path: fixturePath });
await fixture.close();

await page.goto(base, { waitUntil: "networkidle" });
await page.screenshot({ path: `${out}/01-garage-empty.png`, fullPage: true });
await page.getByRole("heading", { name: "Гараж" }).waitFor();
await page.getByText("Пока пусто").waitFor();

await page.getByRole("link", { name: "Скан", exact: true }).click();
await page.getByRole("heading", { name: "Скан" }).waitFor();
await page.locator('input[type="file"]').setInputFiles(fixturePath);
await page.getByText("Совпадения по фото").waitFor({ timeout: 90000 });
await page.screenshot({ path: `${out}/02-scan-match.png`, fullPage: true });
await page.getByRole("button", { name: /Cheetah/ }).first().click();

await page.getByRole("heading", { name: "Машина" }).waitFor();
await page.getByLabel("Название в гараже").fill("Розовая Cheetah");
await page.getByLabel("Номер").fill("VICE 95");
await page.getByLabel("Цвет").fill("розовый");
await page.getByLabel("Где стоит").fill("Shore Court");
await page.getByRole("button", { name: "Сохранить" }).click();
await page.screenshot({ path: `${out}/03-car-edited.png`, fullPage: true });

await page.getByRole("link", { name: "Гараж", exact: true }).click();
await page.getByText("Розовая Cheetah").waitFor();
await page.getByText("VICE 95").waitFor();
await page.screenshot({ path: `${out}/04-garage-list.png`, fullPage: true });

await page.reload({ waitUntil: "networkidle" });
await page.getByText("Розовая Cheetah").waitFor();

await page.getByRole("link", { name: "Каталог" }).click();
await page.getByPlaceholder("Модель, марка или класс").fill("Ganado");
await page.getByRole("button", { name: /Ganado/ }).click();
await page.getByLabel("Название в гараже").fill("Пикап Джейсона");
await page.getByRole("button", { name: "Сохранить" }).click();
await page.getByRole("link", { name: "Гараж", exact: true }).click();
await page.getByText("Пикап Джейсона").waitFor();
await page.getByText("Розовая Cheetah").waitFor();

await page.getByRole("link", { name: "Профиль" }).click();
await page.getByRole("heading", { name: "Вход в гараж" }).waitFor();
await page.getByLabel("Email").fill("e2e@example.com");
await page.getByLabel("Пароль").fill("password1");
await page.getByRole("button", { name: "Регистрация" }).click();
await page.getByLabel("Имя").fill("Денис");
await page.getByRole("button", { name: "Создать аккаунт" }).click();
await page.getByText("Денис").first().waitFor();
await page.screenshot({ path: `${out}/05-profile.png`, fullPage: true });

console.log("e2e ok");
await browser.close();
