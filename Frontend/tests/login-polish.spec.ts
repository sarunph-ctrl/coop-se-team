import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.clear();
    localStorage.setItem("coop.theme", "light");
  });
});

test("role selection works with the keyboard and announces the selected role", async ({ page }) => {
  await page.goto("/");
  const roles = page.getByRole("group", { name: "เลือกบทบาท" });
  await expect(roles.getByRole("button", { name: "นักศึกษา" })).toHaveAttribute("aria-pressed", "true");
  const teacher = roles.getByRole("button", { name: "อาจารย์" });
  await teacher.focus();
  await page.keyboard.press("Enter");
  await expect(teacher).toHaveAttribute("aria-pressed", "true");
  await expect(roles.getByRole("button", { name: "นักศึกษา" })).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".title .muted")).toHaveText("บทบาท: อาจารย์");
});

test("a pending sign-in keeps its role and prevents duplicate submission, then recovers from errors", async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>((resolve) => { release = resolve; });
  let requests = 0;
  await page.route("**/api/auth/signin", async (route) => {
    requests++;
    await pending;
    await route.fulfill({ status: 401, json: { message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" } });
  });
  await page.goto("/");
  await page.getByLabel("ชื่อผู้ใช้ (Username)").fill("student@kkumail.com");
  await page.getByLabel("รหัสผ่าน", { exact: true }).fill("incorrect");
  await page.getByRole("button", { name: "เข้าสู่ระบบ", exact: true }).click();
  await expect(page.locator("form")).toHaveAttribute("aria-busy", "true");
  await expect(page.getByRole("button", { name: "อาจารย์", exact: true })).toBeDisabled();
  await expect(page.locator("#username")).toBeDisabled();
  await page.locator("form").evaluate((form) => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
  release();
  await expect(page.locator("#login-feedback")).toContainText("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
  await expect(page.getByRole("button", { name: "เข้าสู่ระบบ", exact: true })).toBeEnabled();
  expect(requests).toBe(1);
});

for (const width of [320, 390, 768, 1440]) {
  test(`login fits ${width}px in light and dark themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") await page.getByRole("button", { name: "toggle dark mode" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.getByRole("button", { name: "เข้าสู่ระบบ", exact: true })).toBeVisible();
      const geometry = await page.evaluate(() => {
        const card = document.querySelector(".login-screen > .card")!;
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          padding: getComputedStyle(card).padding,
          hint: getComputedStyle(document.querySelector("#username-hint")!).color,
        };
      });
      expect(geometry.overflow).toBe(false);
      expect(geometry.padding).toBe("0px");
      if (theme === "dark") expect(geometry.hint).toBe("rgb(148, 163, 184)");
    }
  });
}
