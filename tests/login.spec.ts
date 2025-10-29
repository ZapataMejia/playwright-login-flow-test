import { test, expect } from '@playwright/test';

test.describe('Login Flow Tests', () => {
  const validCredentials = {
    username: 'tomsmith',
    password: 'SuperSecretPassword!'
  };

  const invalidCredentials = {
    username: 'invaliduser',
    password: 'wrongpassword'
  };

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('Login exitoso con credenciales válidas', async ({ page }) => {
    await page.fill('#username', validCredentials.username);
    await page.fill('#password', validCredentials.password);
    await page.click('button[type="submit"]');
    
    // Verificar redirección y elementos de éxito
    await expect(page).toHaveURL('/secure');
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    await expect(page.locator('a[href="/logout"]')).toBeVisible();
  });

  test('Login fallido con credenciales incorrectas', async ({ page }) => {
    await page.fill('#username', invalidCredentials.username);
    await page.fill('#password', invalidCredentials.password);
    await page.click('button[type="submit"]');
    
    // Verificar que permanece en login y muestra error
    await expect(page).toHaveURL('/login');
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');
  });

  test('Login fallido con usuario vacío', async ({ page }) => {
    await page.fill('#password', validCredentials.password);
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('/login');
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');
  });

  test('Login fallido con contraseña vacía', async ({ page }) => {
    await page.fill('#username', validCredentials.username);
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('/login');
    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });

  test('Flujo completo de logout', async ({ page }) => {
    // Login exitoso
    await page.fill('#username', validCredentials.username);
    await page.fill('#password', validCredentials.password);
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('/secure');
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    
    // Logout
    await page.click('a[href="/logout"]');
    
    // Verificar logout exitoso
    await expect(page).toHaveURL('/login');
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
  });

  test('Verificar elementos de la página de login', async ({ page }) => {
    await expect(page).toHaveTitle(/The Internet/);
    await expect(page.locator('#username')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    await expect(page.locator('label[for="username"]')).toContainText('Username');
    await expect(page.locator('label[for="password"]')).toContainText('Password');
  });

  test('Verificar elementos de la página segura después del login', async ({ page }) => {
    // Login primero
    await page.fill('#username', validCredentials.username);
    await page.fill('#password', validCredentials.password);
    await page.click('button[type="submit"]');
    
    // Verificar elementos de la página segura
    await expect(page.locator('h2')).toContainText('Secure Area');
    await expect(page.locator('h4')).toContainText('Welcome to the Secure Area');
    await expect(page.locator('a[href="/logout"]')).toContainText('Logout');
    await expect(page.locator('#flash')).toBeVisible();
  });
});
