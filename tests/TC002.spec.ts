import { test } from '@playwright/test';
import { General } from '../lib/General';

test('@Regression_TC002 - Add new employee', async ({ page }) => {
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