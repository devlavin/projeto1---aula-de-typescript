export function handleFileUpload(file: any) {
    console.log(`Nome: ${file.name}`);
    console.log(`Tamanho: ${file.zise}`); // o ts n acusa erro, só vai estourar em modo de excecução. Any n é muito recomendado
}

const file = {
    name: 'lista_de_funcionarios.txt',
    size: 456123789,
};
handleFileUpload(file);