//@ts-check

const {test,expect}= require('@playwright/test');
const {FJ} = require('./Funciones_curso');
const tp= 10000

const archivo= "C:/Users/Heriberto Villanueva/Desktop/ejemplo/texto.txt"
test('Demo POM', async ({ page }) => {
  const f = new FJ(page);
  await f.openURL('https://the-internet.herokuapp.com/dropdown');
  await f.scroll(0,600);
  await f.combo_Label("//select[@id='dropdown']","Option 1",tp);
  await f.combo_value("//select[@id='dropdown']","2",tp);
  await f.tiempo(1000);

});

test.only('Combox Multiples Dos', async ({ page }) => {
  page.setDefaultTimeout(8000);
  const f = new FJ(page);

  await f.openURL("https://demoqa.com/select-menu");
  await f.click("//option[@value='saab'][contains(.,'Saab')]", tp);
  await f.combo_multiples("#cars", ['volvo', 'audi', 'opel'], tp);
});

test.only('Opciones Over', async ({ page }) => {
  page.setDefaultTimeout(8000);
  const f = new FJ(page);
  await f.openURL("https://playwright.dev/docs/codegen-intro");
  await f.mouse_over("//a[@href='#'][contains(.,'Node.js')]", tp);
  await f.tiempo(3000);
  await f.click("//a[@href='/python/docs/codegen-intro'][contains(.,'Python')]", tp);
});

test('Opciones Click', async ({ page }) => {
  page.setDefaultTimeout(8000);
  const f = new FJ(page);

  await f.openURL("https://demoqa.com/buttons");
  // await f.click_dinamico("Click Me", tp);
  // await f.click_derecho_dinamico("Right Click Me", tp);
  // await f.dobleClick_dinamico("Double Click Me", tp);
  // await f.click("#Jhqp8", tp);
  // await f.click("button:text('Click Me')", tp);

  await f.click_dinamico("Click Me", tp);
  await f.click_derecho_dinamico("Right Click Me", tp);
  await f.dobleClick_dinamico("Double Click Me", tp);
});
test('Drag and Drop', async ({ page }) => {
    page.setDefaultTimeout(8000);
    const f = new FJ(page);

    await f.openURL("https://demoqa.com/droppable");
    
    await f.drag_drop(
        "//div[@id='draggable']",
        "//div[@id='simpleDropContainer']//div[@id='droppable']"
    );
    
    await f.tiempo(2000);
});
test('Copiar y Pegar Input', async ({ page }) => {
    page.setDefaultTimeout(8000);
    const f = new FJ(page);

    await f.openURL("https://demoqa.com/text-box");
    await f.texto("//input[@id='userName']", "eric", tp);
    await f.copiar_input("//input[@id='userName']", tp);
    await f.pegar_input("//textarea[@id='currentAddress']", tp);
    await f.tiempo(2000);
});
test('Upload files', async ({ page }) => {

    page.setDefaultTimeout(8000);
    const f = new FJ(page);

    await f.openURL("https://demoqa.com/automation-practice-form",tp);
    await f.scroll(0, 800);
    await f.tiempo(tp);

    await f.Upload_file("//input[@id='uploadPicture']", archivo, tp);
    await f.Mover_Upload_file("///input[@id='uploadPicture']", tp);
    await f.Upload_file("//input[@id='uploadPicture']", archivo, tp);

});





