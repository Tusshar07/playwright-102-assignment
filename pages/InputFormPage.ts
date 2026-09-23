import { expect, Locator, Page } from '@playwright/test';

export class InputFormPage {
  private readonly page: Page;
  private readonly nameInput: Locator;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly companyInput: Locator;
  private readonly websiteInput: Locator;
  private readonly countrySelect: Locator;
  private readonly cityInput: Locator;
  private readonly address1Input: Locator;
  private readonly address2Input: Locator;
  private readonly stateInput: Locator;
  private readonly zipCodeInput: Locator;
  private readonly submitButton: Locator;
  private readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.nameInput = this.page.getByRole('textbox', { name: 'Name' });
    this.emailInput = this.page.getByRole('textbox', { name: 'Email*' });
    this.passwordInput = this.page.getByRole('textbox', { name: 'Password*' });
    this.companyInput = this.page.getByRole('textbox', { name: 'Company' });
    this.websiteInput = this.page.getByRole('textbox', { name: 'Website' });
    this.countrySelect = this.page.locator('select[name="country"]');
    this.cityInput = this.page.getByRole('textbox', { name: 'City', exact: true });
    this.address1Input = this.page.getByRole('textbox', { name: 'Address 1' });
    this.address2Input = this.page.getByRole('textbox', { name: 'Address 2' });
    this.stateInput = this.page.getByRole('textbox', { name: 'City* State*' });
    this.zipCodeInput = this.page.getByRole('textbox', { name: 'Zip Code*' });
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });
    this.successMessage = this.page.locator('.success-msg');
  }

  async submitEmptyForm(): Promise<void> {
    await this.submitButton.click();
  }

  async verifyRequiredFieldValidation(
    field: Locator = this.nameInput
  ): Promise<void> {
    await expect
      .poll(async () =>
        field.evaluate(
          (element: HTMLInputElement) => element.validationMessage
        )
      )
      .toMatch(/Please fill/i);
  }

  async fillForm(data: {
    name: string;
    email: string;
    password: string;
    company: string;
    website: string;
    country: string;
    city: string;
    address1: string;
    address2: string;
    state: string;
    zipCode: string;
  }): Promise<void> {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.companyInput.fill(data.company);
    await this.websiteInput.fill(data.website);
    await this.countrySelect.selectOption({ label: data.country });
    await this.cityInput.fill(data.city);
    await this.address1Input.fill(data.address1);
    await this.address2Input.fill(data.address2);
    await this.stateInput.fill(data.state);
    await this.zipCodeInput.fill(data.zipCode);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async verifySuccessMessage(expectedMessage: string): Promise<void> {
    await expect(this.successMessage).toContainText(expectedMessage);
  }
}