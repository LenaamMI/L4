import { Transaction } from './tran.js';

export class BankTransaction extends Transaction {
    #isInternational;

    constructor(amount = 0, description = '', isCompleted = false, isInternational = false) {
        super(amount, description, isCompleted);
        this.#isInternational = isInternational;
    }

    get isInternational() {
        return this.#isInternational;
    }

    set isInternational(value) {
        if (typeof value === 'boolean') {
            this.#isInternational = value;
        } else {
            console.error('Статус международности транзакции должен быть булевым');
        }
    }

    show() {
        console.log('Детали банковской транзакции:');
        console.log(`Количество: ${this.amount}`);
        console.log(`Описание: ${this.description}`);
        console.log(`Статус завершенности: ${this.isCompleted}`);
        console.log(`Статус международности: ${this.#isInternational}`);
    }

    delete() {
        super.delete();
        this.#isInternational = null;
        console.log('Банковская транзакция удалена');
    }

    copy() {
        return new BankTransaction(
            this.amount,
            this.description,
            this.isCompleted,
            this.#isInternational
        );
    }

    static clone(transaction) {
        return new BankTransaction(
            transaction.amount,
            transaction.description,
            transaction.isCompleted,
            transaction.isInternational
        );
    }
}