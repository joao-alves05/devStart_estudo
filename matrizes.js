function notasTriplicadas(notas) {
  return notas.map(n => n * 3);
}

// Não modifique as linhas abaixo
console.log(notasTriplicadas([10, 20])) // [30, 60]
console.log(notasTriplicadas([5, 12, 20, 10])) // [15, 36, 60, 30]

// ------------------------------------------------------

function dobreNumeros(numeros) {
  return numeros.map(n => n * 2);
}

// Não modifique as linhas abaixo
console.log(dobreNumeros([10, 20])) // [20, 40]
console.log(dobreNumeros([5, 12, 20, 10])) // [10, 24, 40, 20]

// ------------------------------------------------------

function aumentarTemperaturasEm5(temperaturas) {
  return temperaturas.map(n => n + 5)
}

// Não modifique as linhas abaixo
console.log(aumentarTemperaturasEm5([-5, 12, -15, 18, 13])) // [0, 17, -10, 23, 18]
console.log(aumentarTemperaturasEm5([5, 20, 10])) // [10, 25, 15]

// ------------------------------------------------------

let notas = [10, 5, 15, 20]
// calcule o soma dessas notas com reduce

let soma = notas.reduce(function(total, atual) {
  return total + atual
})

// ------------------------------------------------------

function somaNumeros(numeros) {
  let soma2 = numeros.reduce(function(total, atual) {
    return total + atual
  })
  return soma2
}

// Não modifique as linhas abaixo:
console.log(somaNumeros([10, 20, 30])) // 60
console.log(somaNumeros([2, 4, 2, 10])) // 18

// ------------------------------------------------------

function multipliqueNumeros(numeros) {
  return numeros.reduce(function(total, atual) {
    return total * atual
  })
}

// Não modifique as linhas abaixo:
console.log(multipliqueNumeros([10, 20, 30])) // 6000
console.log(multipliqueNumeros([2, 4, 2, 10])) // 160

// ------------------------------------------------------

function adicionarNota(notas, nota) {
  notas.push(nota)
  return notas
}

function obterTotalDeNotas(notas) {
  return notas.length;
}

function obterPrimeiraNota(notas) {
  return notas[0]
}

function obterUltimaNota(notas) {
  return notas[notas.length - 1]
}

function obterSomaDasNotas(notas) {
  let soma1 = 0
  notas.forEach(function(nota) {
    soma1 += nota
  })
  return soma1
}

function obterMediaDasNotas(notas) {
  let tot = 0
  notas.forEach(function(nota) {
    tot += nota
  })
  return tot / notas.length
}

function obterNotasAumentadasEm2(notas) {
  let i = 0
  notas.forEach(function(nota) {
    notas[i] += 2
    i += 1
  })
  return notas
}

// ------------------------------------------------------

function verificarPresencaCaractere(caracteres, caractere) {
  let existe = caracteres.includes(caractere)
  if (existe) {
    return true
  }
  return false
}

// Não modifique as linhas abaixo:
console.log(verificarPresencaCaractere(["A", "B", "C", "D"], "A")) // true
console.log(verificarPresencaCaractere(["A", "B", "C", "D"], "F")) // false
console.log(verificarPresencaCaractere(["A", "B"], "B")) // true
console.log(verificarPresencaCaractere(["A", "B"], "C")) // false

// ------------------------------------------------------

function exportaCSV(usuarios) {
  return usuarios.join(", ")
}

// Não modifique as linhas abaixo
console.log(exportaCSV(["Alice", "Bruno", "Sara", "Augusto"])) // "Alice, Bruno, Sara, Augusto"
console.log(exportaCSV(["Samuel", "Alexandre", "Carla"])) // "Samuel, Alexandre, Carla"

// ------------------------------------------------------

function nomesEmMinusculas(nomes) {
  return nomes.map(function(nome) {
    return nome.toLowerCase()
  })
}

// Não modifique as linhas abaixo
console.log(nomesEmMinusculas(["Alice", "Bruno", "Samuel", "Augusto"])) // ["alice", "bruno", "samuel", "augusto"]
console.log(nomesEmMinusculas(["SAMARA", "ALEXANDRE", "CARLA"])) // ["samara", "alexandre", "carla"]

// ------------------------------------------------------

function obterIniciais(nomes) {
  return nomes.map(function(nome) {
    return nome[0]
  })
  
}

// Não modifique as linhas abaixo
console.log(obterIniciais(["Alice", "Bruno", "Samuel", "Augusto"])) // ["A", "B", "S", "A"]
console.log(obterIniciais(["samara", "alexandre", "carla"])) // ["s", "a", "c"]

// ------------------------------------------------------

function obterUltimoCaractere(nomes) {
  return nomes.map(function(nome) {
    return nome[nome.length - 1]
  })
}

// Não modifique as linhas abaixo
console.log(obterUltimoCaractere(["Alice", "Bruno", "Samuel", "Augusto"])) // ["e", "o", "l", "o"]
console.log(obterUltimoCaractere(["samara", "alexandre", "carla"])) // ["a", "e", "a"]

// ------------------------------------------------------

function adicionarItem(itens, item) {
  itens.push(item)
  return itens
}
 
function exportarMinusculasCSV(itens) {
    return itens.map(item => item.toLowerCase()).join(", ")
}

// ------------------------------------------------------