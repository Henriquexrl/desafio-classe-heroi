// Definindo a classe Heroi
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;
        
        // Estrutura de decisão para determinar o tipo de ataque
        switch (this.tipo) {
            case 'mago':
                ataque = 'usou magia';
                break;
            case 'guerreiro':
                ataque = 'usou espada';
                break;
            case 'monge':
                ataque = 'usou artes marciais';
                break;
            case 'ninja':
                ataque = 'usou shuriken';
                break;
            default:
                ataque = 'realizou um ataque indefinido';
        }

        // Exibindo a mensagem final
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando instâncias de heróis
let heroiMago = new Heroi('Merlin', 150, 'mago');
let heroiGuerreiro = new Heroi('Conan', 35, 'guerreiro');
let heroiMonge = new Heroi('Kenshin', 28, 'monge');
let heroiNinja = new Heroi('Hanzo', 25, 'ninja');

// Chamando o método atacar para cada herói
heroiMago.atacar();
heroiGuerreiro.atacar();
heroiMonge.atacar();
heroiNinja.atacar();

// Exemplo com um laço de repetição para demonstrar
const herois = [heroiMago, heroiGuerreiro, heroiMonge, heroiNinja];

console.log("\n--- Demonstração com laço de repetição ---");
for (let i = 0; i < herois.length; i++) {
    herois[i].atacar();
}