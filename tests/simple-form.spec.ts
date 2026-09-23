import { test } from '@playwright/test';
import { SeleniumPlaygroundPage } from '../pages/SeleniumPlaygroundPage';
import { SimpleFormPage } from '../pages/SimpleFormPage';
import { testData } from '../test-data/testData';

test.describe('Scenario 1 - Simple Form Demo', () => {
  test('should display the same message entered by the user', async ({ page }) => {
    const playground = new SeleniumPlaygroundPage(page);
    const simpleForm = new SimpleFormPage(page);
    await playground.navigate();
    await playground.openSimpleFormDemo();
    await playground.verifySimpleFormUrl();
    const message = testData.simpleForm.message;
    await simpleForm.enterMessage(message);
    await simpleForm.clickGetCheckedValue();
    await simpleForm.verifyDisplayedMessage(message);
  });
});
