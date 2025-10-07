WScript.Echo("Olá, mundo! Este script está sendo executado em JScript nativo do Windows.");

var fso = new ActiveXObject("Scripting.FileSystemObject");
// não passa o terceiro parâmetro
var arquivo = fso.CreateTextFile("saida_cp1252.txt", true);
arquivo.WriteLine('variavel');
arquivo.Close();

var shell = new ActiveXObject("WScript.Shell");
shell.Run("notepad.exe");

/*
$objeto = New-Object -ComObject WScript.Shell  
$objeto | Get-Member 
*/

// número inteiro
var x = 10;

// string
var y = "Olá"; 

// número decimal
var z = 3.14;

WScript.Echo(x);
WScript.Echo(y);
WScript.Echo(z);

if (x == 10) {
    WScript.Echo("x é 10");
} else {
    WScript.Echo("x não é 10");
}

for (var i = 0; i < 5; i++) {
    WScript.Echo(i);
}


var n = 0;
while (n < 5) {
    WScript.Echo(n);
    n++;
}

function soma(a, b) {
    return a + b;
}

WScript.Echo(soma(2, 3));

var frutas = ["maçã", "banana", "laranja"];
WScript.Echo(frutas[0]);

var pessoa = {nome: "seu nome aqui", idade: 30};
WScript.Echo(pessoa["nome"]); // ou pessoa.nome

WScript.StdOut.Write("Digite seu nome: ");
var nome = WScript.StdIn.ReadLine();
WScript.Echo("Olá " + nome);
