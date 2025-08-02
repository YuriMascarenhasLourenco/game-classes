class Hero {
    public name: string;
    public age: number;
    public style: string;

    constructor(name: string, age: number, style: string) {
        this.name = name;
        this.age = age;
        this.style = style;
    }

    public attack(): string {
        if (this.style === 'guerreiro') {
            return `${this.name} atacou com a espada`;
        } else if (this.style === 'mago') {
            return `${this.name} atacou usando magia`;
        } else if (this.style === 'monge') {
            return `${this.name} atacou usando artes marciais`;
        } else if (this.style === 'ninja') {
            return `${this.name} atacou usando shurikens`;
        } else {
            return `${this.name} não tem um estilo de ataque definido`;
        }
    }
}
