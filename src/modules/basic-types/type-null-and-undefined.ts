export const bootstrap = (): void => {
  console.log('Null and Undefined');

  // NUll
  let title = null;
  console.log('Title:', title);
  console.log('Title if:', title ? 'verdadeiro' : 'falso');
  console.log('Tipo null:', typeof title);

  //UNDEFINED
  let subtitle = undefined;
  console.log('Subtitle:', subtitle);
  console.log('Subtitle if:', subtitle ? 'verddadeiro' : 'falso');
  console.log('Tipo undefined:', typeof subtitle);

  type Page = {
    title: string;
    subtitle?: string;
    handlerPage?: () => void;
  };

  const page: Page = {
    title: 'Curso de TypeScript',
  };

  page.handlerPage = (): void => {
    console.log('Executou a função');
  };

  console.log('Page subtitle:', page.subtitle);
  console.log('Page handlerPage:', page.handlerPage);
  console.log('Page handlerPage:', page.handlerPage());
};
