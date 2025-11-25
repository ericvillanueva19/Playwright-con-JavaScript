//@ts-check

const {test,expect}= require('@playwright/test');
const {FJ} = require('./Funciones_curso');
const tp= 300
var myArray = ['david.com', 'ericdavid191102@gmail.com', 'eric.do', 'krt.cpm'];
var rand = myArray[Math.random() * myArray.length | 0];
console.log(rand);



test('Demo POM', async ({ page }) => {
  const f = new FJ(page);
  await f.openURL('https://demoqa.com/automation-practice-form');
  await f.scroll(0,300);
  await f.texto_val("//input[@id='firstName']", "Eric")
  const valor = await f.valor_campo("//input[@id='firstName']")
  console.log(valor)
  if (valor == "Eric") {
    await f.texto_try("//input[@id='lastName']", "Villanueva", tp)
  } else if (valor == "David") {
    await f.texto_try("//input[@id='lastName']", "Paz", tp)
  } else if (valor == "Joel") {
    await f.texto_try("//input[@id='lastName']", "Perez", tp)
  } else {
    await f.texto_try("//input[@id='lastName']", "Prueba", tp)
  }
  await f.texto_try("//input[@id='userEmail']",rand,tp)
  await f.click("//label[@for='gender-radio-1']")
  await f.texto("//input[@id='userNumber']","8494065159")
  
  await f.click("//label[@for='hobbies-checkbox-3']")
  await f.click("//button[@id='submit']")
  await f.tiempo(1000);
});