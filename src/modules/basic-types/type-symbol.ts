export const bootstrap = (): void => {
  /*const title: symbol = Symbol('NOME');
  const pageTitle: symbol = Symbol('NOME');

  if (title === pageTitle) {
    console.log('Sim, NOME é igual a NOME');
  }*/

  const titleSymbol: symbol = Symbol('title');
  const Page = {
    title: 'Nome',
    [titleSymbol]: 'Pagina principal',
  };
  console.log(Page.title);
  console.log(Page[titleSymbol]);

  console.log(Page)
};
