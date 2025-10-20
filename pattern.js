// Patrón solicitado para n = 5
function printPattern(n) {
  for (let i = n; i >= 1; i--) {
    let left = '';
    for (let j = 1; j <= i; j++) left += j;
    let spaces = ' '.repeat(n - i);
    let right = '';
    for (let j = i - 1; j >= 1; j--) right += j;
    console.log(left + spaces + right);
  }
}

// Ejecutar con n = 5
printPattern(5);
