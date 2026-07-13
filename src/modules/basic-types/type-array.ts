let films = ['Duna: Parte 2', "Divertidamente 2"];

//convencional
//let films: string[] = ['Duna: Parte 2', "Divertidamente 2"];
//let numbers: number[] = [1, 3, 5, 2];

//interface
/*let films: Array<string> = ['Duna: Parte 2', "Divertidamente 2"];
let numbers: Array<number>[] = [1, 3, 5, 2];*/

export function toUpperCaseStrings(arr: Array<string>){
    return arr.map(value => value.toLocaleUpperCase());
}

console.log(toUpperCaseStrings(films));
