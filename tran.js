export class Transaction {
    #amount;
    #description;
    #isCompleted;
    
    static #instances = new Set();

    constructor(amount = 0, description = '', isCompleted = false) {
        this.#amount = amount;
        this.#description = description;
        this.#isCompleted = isCompleted;
        Transaction.#instances.add(this);
    }

    get amount() {
        return this.#amount;
    }

    get description() {
        return this.#description;
    }

    get isCompleted() {
        return this.#isCompleted;
    }

    set amount(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#amount = value;
        } else {
            console.error('Сумма должна быть неотрицательным числом');
        }
    }

    set description(value) {
        if (typeof value === 'string') {
            this.#description = value;
        } else {
            console.error('Описания должно быть строкой');
        }
    }

    set isCompleted(value) {
        if (typeof value === 'boolean') {
            this.#isCompleted = value;
        } else {
            console.error('Статус завершенности транзакции должен быть булевым');
        }
    }

    show() {
        console.log('TДетали транзакции:');
        console.log(`Количество: ${this.#amount}`);
        console.log(`Описание: ${this.#description}`);
        console.log(`Статус завершенности: ${this.#isCompleted}`);
    }

    delete() {
        Transaction.#instances.delete(this);
        this.#amount = null;
        this.#description = null;
        this.#isCompleted = null;
        console.log('Транзакция удалена');
    }

    copy() {
        return this;
    }

    #processFee() {
        if (this.#amount > 1000) {
            this.#amount -= 10; 
            console.log('Оплата за обработку');
        }
    }

    applyFee() {
        this.#processFee();
    }

    static clone(transaction) {
        return new Transaction(
            transaction.#amount,
            transaction.#description,
            transaction.#isCompleted
        );
    }
}   