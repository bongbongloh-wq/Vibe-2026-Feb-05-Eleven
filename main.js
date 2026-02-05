class TotoGenerator extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.numbers = [];
        this.bonus = null;
    }

    connectedCallback() {
        this.render();
        this.shadowRoot.querySelector('button').addEventListener('click', () => {
            this.generateNumbers();
            this.render();
        });
    }

    generateNumbers() {
        const numbers = new Set();
        while (numbers.size < 7) {
            numbers.add(Math.floor(Math.random() * 49) + 1);
        }
        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
        this.bonus = sortedNumbers.pop();
        this.numbers = sortedNumbers;
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                .wrapper {
                    text-align: center;
                    font-family: sans-serif;
                }
                h1 {
                    color: #333;
                }
                .numbers {
                    display: flex;
                    justify-content: center;
                    gap: 10px;
                    margin: 20px 0;
                }
                .number {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background-color: #f0f0f0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 1.2em;
                    font-weight: bold;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                }
                .bonus {
                    background-color: #ffdddd;
                }
                button {
                    padding: 10px 20px;
                    font-size: 1em;
                    cursor: pointer;
                    border: none;
                    border-radius: 5px;
                    background-color: #4CAF50;
                    color: white;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                }
            </style>
            <div class="wrapper">
                <h1>Toto Number Generator</h1>
                <div class="numbers">
                    ${this.numbers.map(n => `<div class="number">${n}</div>`).join('')}
                    ${this.bonus ? `<div class="number bonus">${this.bonus}</div>` : ''}
                </div>
                <button>Generate Numbers</button>
            </div>
        `;
    }
}

customElements.define('toto-generator', TotoGenerator);
