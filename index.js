import { BankTransaction } from './bankTran.js';

const transactions = [
    new BankTransaction(1500, 'Выплата зарплаты', true, false),
    new BankTransaction(500, 'Международный трансфер', false, true)
];

console.log('Первая транзакция:');
transactions[0].show();

console.log('\nВторая транзакция:');
transactions[1].show();

console.log('\nИзменяем сумму первой транзакции:');
transactions[0].amount = 2000;
console.log(`Новая сумма: ${transactions[0].amount}`);

console.log('\nСоздаем копию транзакции:');
const copiedTransaction = transactions[1].copy();
copiedTransaction.show();

console.log('\nСравнение оригинальной транзакции и копии:');
console.log('Оригинал === Копия:', transactions[1] === copiedTransaction);

console.log('\nСоздаем клон через статический метод:');
const clonedTransaction = BankTransaction.clone(transactions[0]);
clonedTransaction.show();

console.log('\nПрименяем комиссию к первой транзакции:');
transactions[0].applyFee();
transactions[0].show();