# De Python para JScript

De-para básico entre Python e JScript (JavaScript no WSH), focado nos conceitos de sintaxe, tipos e estruturas básicas.

## 1. Variáveis e tipos

### Python:

```Python
x = 10
y = "Olá"
z = 3.14
```

### JScript:

```JavaScript
// número inteiro
var x = 10;

// string
var y = "Olá"; 

// número decimal
var z = 3.14;
```

### Observações:

JScript tem tipagem dinâmica, mas todos os números são tratados como Number (float de precisão dupla).

Sempre use var (ou let/const se estiver em Node ou navegador moderno), no WSH o var é mais seguro.


## 2. Condicional

### Python:

```Python
if x == 10:
    print("x é 10")
else:
    print("x não é 10")
```

### JScript:

```JavaScript
if (x == 10) {
    WScript.Echo("x é 10");
} else {
    WScript.Echo("x não é 10");
}
```

### Observações:

== compara valores (como em Python ==).

=== existe em JS moderno para comparar valor e tipo, mas JScript do WSH não suporta muito bem.

Blocos precisam de { }.


## 3. Loop for

### Python:

```Python
for i in range(5):
    print(i)
```

### JScript:

```JavaScript
for (var i = 0; i < 5; i++) {
    WScript.Echo(i);
}
```

### Observações:

Não existe range() em JScript; usamos a sintaxe clássica for (inicial; condição; incremento).


## 4. Loop while

### Python:

```Python
n = 0
while n < 5:
    print(n)
    n += 1
```

### JScript:

```JavaScript
var n = 0;
while (n < 5) {
    WScript.Echo(n);
    n++;
}
```

### Observações:

A lógica é idêntica, apenas a sintaxe muda.


## 5. Funções

### Python:

```Python
def soma(a, b):
    return a + b

print(soma(2, 3))
```

### JScript:

```JavaScript
function soma(a, b) {
    return a + b;
}

WScript.Echo(soma(2, 3));
```

### Observações:

function define funções, parâmetros não têm tipo declarado.

O return funciona igual.


## 6. Listas / Arrays

### Python:

```Python
frutas = ["maçã", "banana", "laranja"]
print(frutas[0])
```

### JScript:

```JavaScript
var frutas = ["maçã", "banana", "laranja"];
WScript.Echo(frutas[0]);
```

### Observações:

JScript usa Array literal [].

Métodos nativos são diferentes (push, pop, length, join, etc.).

## 7. Dicionários / Objetos

### Python:

```Python
pessoa = {"nome": "seu nome aqui", "idade": 30}
print(pessoa["nome"])
```

### JScript:

```JavaScript
var pessoa = {nome: "seu nome aqui", idade: 30};
WScript.Echo(pessoa["nome"]); // ou pessoa.nome
```

### Observações:

Objetos em JScript funcionam como dicionários.

Acessar com obj.chave ou obj["chave"].

## 8. Entrada do usuário

### Python:

```Python
nome = input("Digite seu nome: ")
print("Olá", nome)
```

### JScript:

```JavaScript
WScript.StdOut.Write("Digite seu nome: ");
var nome = WScript.StdIn.ReadLine();
WScript.Echo("Olá " + nome);
```

### Observações:

WScript.StdIn e WScript.StdOut simulam input() e print().

Funciona somente com cscript.exe, não com wscript.exe (que é GUI).
