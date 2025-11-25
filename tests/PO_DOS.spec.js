//@ts-check

const {test,expect}= require('@playwright/test');
const {FJ} = require('./Funciones_curso');

test('Demo POM', async ({ page }) => {
  const f = new FJ(page);
  await f.openURL('https://demoqa.com/text-box');
  await f.scroll(0,300);
  await f.texto("//input[@id='userName']","Eric")
  await f.texto("//input[@id='userEmail']","cire19@gmail.com")
  await f.texto("//textarea[@id='currentAddress']","Santiago")
  await f.texto("//textarea[@id='permanentAddress']","Santo Domingo")
  await f.click("//button[@id='submit']")
  await f.tiempo(1000);
});
