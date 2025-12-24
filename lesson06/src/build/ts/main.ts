class CoderType {
    secondLang!: string
    constructor(public readonly name: string, public music: string,private age: number, protected lang: string) {
         this.name = name
         this.music = music
         this.age = age
         this.lang = lang
    }
    public getAge() {
        return `Hello, I'm ${this.age} years old`
    }
}

const Lly = new CoderType('Lly', 'rock', 24, 'ts')

console.log(Lly.getAge())

class WebDevType extends CoderType {
    constructor(
        public computer: string,
        name: string,
        music: string,
        age: number,
        ) {
            super(name, music, age)
            this.computer = computer
        }

        public getLang() {
            return `I write ${this.lang}`
        }
    }

    const Sonia = new WebDevType('Mac', 'Sara','lofi', 25)
    console.log(Sonia.getLang())

    interface Musician {
        name: string,
        instrument: string,
        play(action: string): string
    }
    
    class GuitaristType implements Musician {
        name: string
        instrument: string 

        constructor(name: string, instrument: string) {
            this.name = name
            this.instrument = instrument
        }
        
        play(action: string) {
            return `${this.name} is ${action} on the ${this.instrument}`
        }
    
    }

    const PageType = new GuitaristType('Jimmy', 'guitar')
    console.log(PageType.play('strumming'))

    class Peeps {
        static count: number = 0
        static getCountType(): number {
            return Peeps.count
        }

        public id: number

        constructor(public name: string) {
            this.name = name
            this.id = ++Peeps.count
        }
    }

    const Jon = new Peeps('Jon')
    const Amy = new Peeps('Amy')
    const Sam = new Peeps('Sam')

    console.log(Jon.id)
    console.log(Amy.id)
    console.log(Sam.id)
    console.log(Peeps.count)
    console.log(Peeps.getCountType())

    class BandsType {
        private dataState: string[]

        constructor() {
            this.dataState = []
        }

        public get data(): string[] {
            return this.dataState
        }

        public set data(value: string[]) {
            if(Array.isArray(value) && value.every(el => typeof el === 'string')) {
                this.dataState = value
                return 
        }else throw new Error('Param is not an array of strings')
    }
    }
    const newBands = new BandsType()
    newBands.data = ['Van Halen', 'AC/DC', 'Iron Maiden']
    console.log(newBands.data)  
    newBands.data = [...newBands.data, 'Metallica']