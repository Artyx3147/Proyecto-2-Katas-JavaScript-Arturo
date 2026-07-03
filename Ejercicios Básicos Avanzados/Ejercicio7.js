function greaterNumber(numberOne , numberTwo) {
    if (numberOne > numberTwo) {
        return numberOne
    }else if (numberTwo > numberOne){
        return numberTwo
    }else{
        return "Son iguales"
    }
}

console.log(greaterNumber(10, 7))
console.log(greaterNumber(7, 10))
console.log(greaterNumber(7, 7))