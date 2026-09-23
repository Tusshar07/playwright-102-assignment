import { expect, Locator, Page } from '@playwright/test';

export class SeleniumPlaygroundPage {
  private readonly page: Page;
  private readonly simpleFormDemoLink: Locator;
  private readonly dragDropSlidersLink: Locator;
  private readonly inputFormSubmitLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.simpleFormDemoLink = this.page.getByRole('link', {
      name: 'Simple Form Demo',
    });

    this.dragDropSlidersLink = this.page.getByRole('link', {
      name: 'Drag & Drop Sliders',
    });

    this.inputFormSubmitLink = this.page.getByRole('link', {
      name: 'Input Form Submit',
    });
  }

  async navigate(): Promise<void> {
    await this.page.goto('https://www.testmuai.com/selenium-playground/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openSimpleFormDemo(): Promise<void> {
    await this.simpleFormDemoLink.click();
  }

  async openDragDropSliders(): Promise<void> {
    await this.dragDropSlidersLink.click();
  }

  async openInputFormSubmit(): Promise<void> {
    await this.inputFormSubmitLink.click();
  }

  async verifySimpleFormUrl(): Promise<void> {
    await expect(this.page).toHaveURL(/simple-form-demo/);
  }
}