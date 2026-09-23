import { test } from '@playwright/test';
import { SeleniumPlaygroundPage } from '../pages/SeleniumPlaygroundPage';
import { SliderPage } from '../pages/SliderPage';
import { testData } from '../test-data/testData';

test.describe('Scenario 2 - Drag & Drop Sliders', () => {
  test('should drag the slider from 15 to 95', async ({ page }) => {
    const playground = new SeleniumPlaygroundPage(page);
    const slider = new SliderPage(page);
    await playground.navigate();
    await playground.openDragDropSliders();
    await slider.verifyInitialValue(testData.slider.initialValue);
    await slider.dragToValue(testData.slider.targetValue);
    await slider.verifyValue(testData.slider.targetValue);
  });
});
