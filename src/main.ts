import { EvenBetterSdk } from '@jappyjan/even-better-sdk'

const appRoot = document.querySelector<HTMLDivElement>('#app')

if (!appRoot) {
  throw new Error('Missing #app')
}

appRoot.innerHTML = `
  <header>
    <h1 class="page-title">Hello World</h1>
  </header>
`

const sdk = new EvenBetterSdk();

const page = sdk.createPage('helloworld-page');
page
  .addTextElement('HelloWorld from Even Better SDK')
  .setPosition(position => position.setX(12).setY(20))
  .setSize(size => size.setWidth(320).setHeight(60));

await page.render();