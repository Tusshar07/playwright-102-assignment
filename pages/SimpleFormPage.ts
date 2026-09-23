import { expect, Locator, Page } from '@playwright/test';

export class SimpleFormPage {
  private readonly page: Page;
  private readonly messageInput: Locator;
  private readonly getCheckedValueButton: Locator;
  private readonly displayedMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.messageInput = this.page.locator('input#user-message');
    this.getCheckedValueButton = this.page.locator('#showInput');
    this.displayedMessage = this.page.locator('#message');
  }

  async enterMessage(message: string): Promise<void> {
    await this.messageInput.fill(message);
  }

  async clickGetCheckedValue(): Promise<void> {
    // added this wait for 1 second because of app inconsistency
    await this.page.waitForTimeout(1000)
    await this.getCheckedValueButton.click();
  }

  async verifyDisplayedMessage(expectedMessage: string): Promise<void> {
    await expect(this.displayedMessage).toHaveText(expectedMessage);
  }
}