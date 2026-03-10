
{
let ab: number = 505
let a: number[] = [1,6,4,5,2]

function go(b: number): string{
    return (b * 2).toString()
}
let result: string = go(5)

function show(): void{
    alert('shahriyor')
}

let ism = "Shahriyor"
let familya1 = 'Shahriyor'

let ismShahriyor = "Shahriyor"
let familya2 = ".."
let yosh = 15

alert(ismShahriyor + " " + familya1)

interface Oquvchilar{
    ism: string,
    yosh: number,
    yaxshiOqiydimi: boolean
}

let Otkir: Oquvchilar = {
    ism: "shahriyor",
    yosh: 15,
    yaxshiOqiydimi: true
}
let Shahriyor: Oquvchilar = {
    ism: "Shahriyor",
    yosh: 15,
    yaxshiOqiydimi: true
}

alert(Shahriyor.ism)
alert(Shahriyor.yosh)

}