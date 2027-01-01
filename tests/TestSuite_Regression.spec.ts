import {test} from '@playwright/test';
import { General } from '../lib/General';

test.describe('Regression Test Suite', () => {
test('TC001 - Login and Logout', async ({ page }) => {
    const obj = new General(page);
    await obj.openApplication();
    await obj.login();
    await obj.logout();
});
test('Add new employee', async ({ page }) => {
    const obj = new General(page);
    await obj.openApplication();
    await obj.waitStatement();
    await obj.login();
    await obj.waitStatement();
    await obj.addNewEmployee();
    await obj.waitStatement();
    await obj.logout();
    await obj.waitStatement();
});
});