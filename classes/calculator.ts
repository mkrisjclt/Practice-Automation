export class Calculator {
  //methodName(argument1, argument2) : returnType
  add(number1: number, number2: number): number {
    return number1 + number2;
  }

  oddOrEven(num: number) : string {
    // if(condition) {
    //     action
    // }
    // modulus (%) = remainder
    
    if(num % 2 == 0)
        return "EVEN";
    else
        return "ODD";
  }

  fruits(letter: string) : string {
    if(letter == 'A') {
        return "Apple";
    }
    else if(letter == 'B') {
        return "Banana"
    }
    else {
        return "Not a fruit"
    }
  }

  exam(status: string) {
    switch(status) {
        case "passed":
            console.log("PASS")
            break;
        case "failed":
            console.log("FAILED")
            break;
        case "skipped":
            console.log("SKIPPED")
            break;
        default:
            console.log("NOT SPECIFIED");
    }
  }
}
