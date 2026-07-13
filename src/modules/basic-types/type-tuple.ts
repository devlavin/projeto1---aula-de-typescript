let filmArray: (number | string | boolean)[] = [1, 'Guerra Civil', true]
let filmTuple: [number, string, boolean] = [
    2,
    'Um lugar Silencioso: Dia',
    false
]; // posiçoes

//boolean opcional
let filmTupleOpcionalPosition: [number, string, boolean?, string?] = [
    2,
    'Um lugar Silencioso: Dia',
];

//
const [idArr, titleArr, availableArr] = filmArray
const [id, title, available] = filmTuple

console.log(id);