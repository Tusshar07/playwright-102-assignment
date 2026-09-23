import { test } from '@playwright/test';
import { SeleniumPlaygroundPage } from '../pages/SeleniumPlaygroundPage';
import { InputFormPage } from '../pages/InputFormPage';
import { testData } from '../test-data/testData';
import { SUCCESS_MESSAGES } from '../utils/constants';

test.describe('Scenario 3 - Input Form Submit', () => {
  test('should validate required fields and submit the completed form successfully', async ({ page }) => {
    const playground = new SeleniumPlaygroundPage(page);
    const inputForm = new InputFormPage(page);
    await playground.navigate();
    await playground.openInputFormSubmit();
    await inputForm.submitEmptyForm();
    await inputForm.verifyRequiredFieldValidation();
    await inputForm.fillForm(testData.inputForm);
    await inputForm.submit();
    await inputForm.verifySuccessMessage(SUCCESS_MESSAGES.inputForm);
  });
});
