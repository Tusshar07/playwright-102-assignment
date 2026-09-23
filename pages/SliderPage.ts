import { expect, Locator, Page } from '@playwright/test';

export class SliderPage {
  private readonly page: Page;
  private readonly slider: Locator;
  private readonly rangeOutput: Locator;

  constructor(page: Page) {
    this.page = page;

    // The assignment specifically requires the slider
    // with default value 15, which is slider3.
    this.slider = this.page.locator('#slider3 input[type="range"]');
    this.rangeOutput = this.page.locator('#slider3 output');
  }

  async verifyInitialValue(expectedValue: number): Promise<void> {
    await expect(this.slider).toHaveValue(String(expectedValue));
    await expect(this.rangeOutput).toHaveText(String(expectedValue));
  }

  async dragToValue(targetValue: number): Promise<void> {
    await this.slider.scrollIntoViewIfNeeded();

    const min = Number(await this.slider.getAttribute('min'));
    const max = Number(await this.slider.getAttribute('max'));

    if (Number.isNaN(min) || Number.isNaN(max)) {
      throw new Error('Unable to determine slider min/max values.');
    }

    const sliderBox = await this.slider.boundingBox();

    if (!sliderBox) {
      throw new Error('Unable to determine slider bounding box.');
    }

    const currentValue = Number(await this.slider.inputValue());

    const currentRatio =
      (currentValue - min) / (max - min);

    const targetRatio =
      (targetValue - min) / (max - min);

    const currentX =
      sliderBox.x + sliderBox.width * currentRatio;

    const targetX =
      sliderBox.x + sliderBox.width * targetRatio;

    const centerY =
      sliderBox.y + sliderBox.height / 2;

    // Real mouse drag
    await this.page.mouse.move(currentX, centerY);
    await this.page.mouse.down();

    await this.page.mouse.move(targetX, centerY, {
      steps: 50,
    });

    await this.page.mouse.up();

    // Correct any browser/slider pixel rounding.
    const actualValue = Number(await this.slider.inputValue());

    if (actualValue !== targetValue) {
      await this.slider.focus();

      const difference = targetValue - actualValue;
      const key = difference > 0 ? 'ArrowRight' : 'ArrowLeft';

      for (let index = 0; index < Math.abs(difference); index++) {
        await this.slider.press(key);
      }
    }
  }

  async verifyValue(expectedValue: number): Promise<void> {
    await expect(this.slider).toHaveValue(String(expectedValue));
    await expect(this.rangeOutput).toHaveText(String(expectedValue));
  }
}