import {test , expect} from '@Playwright/test'
test('ToDoApp' , async({page})=>{
  await page.goto(' https://todomvc.com/examples/react/dist/')
  const toDos = ['wake up' , 'Go to Gym' , 'Eat Breakfast' , 'Go to Office']
  const toDoinput = page.getByTestId('text-input')
  for(const todo of toDos){
    await toDoinput.fill(todo)
    await toDoinput.press('Enter')
    await expect(page.getByText(todo)).toBeVisible()
    }
  await expect(page.getByTestId('todo-item'))
  .toHaveCount(toDos.length);
  await page.getByRole('listitem').filter({hasText : 'wake up'}).getByTestId('todo-item-toggle').check()
  await page.getByRole('listitem').filter({hasText : 'Go to Gym'}).getByTestId('todo-item-toggle').check()
  await page.getByRole('link', {name: 'Active'}).click()
  await page.getByRole('button', {name: 'Clear completed'}).click();
  await expect(page.getByTestId('todo-item')).toHaveCount(2);
  await page.close();
})

