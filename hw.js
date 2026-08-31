/*
a.
Создай функцию-конструктор объектов Account(iban,owner, balance), 
которая возвращает объект с:
- номер счета (iban)
- именем владельца (owner)
- балансом (balance)  
методами:
- *deposit*(amount) — пополнение счёта
- *withdraw*(amount) — снятие денег (если хватает баланса)
- *getBalance*() — вывод текущего баланса

Создайте несколько объектов счетов. Создайте массив из
счетов. Выведите информацию `о всех счетах в консоль

b. напишите функцию, transfer, которая получает два счета, 
и выполняет перевод между счетами вызывая методы deposit и
withdraw соответственно. 

с. (чуть сложнее)
 В качестве результата функции transaer, в случае успешной 
операции, должен cформироваться объект: 
- account1 (счет списания), 
- account2 (счет зачисления),
- amount (сумма)
- transactionInfo() (функция, которая выводит информацию о транзакции)  

Если транзакция прошла неуспешно, объект должен содержать 
еще и поле error c информацией об ошибке. Естественно,
transactionInfo() должна в этом случае выводить информацию 
о неуспешной транзакции. В случае, если транзакция успешна, 
поля error не должно быть. */

function Account(iban, owner, balance) {
    this.iban = iban;
    this.owner = owner;
    this.balance = balance;

    this.deposit = function(amount) {
        this.balance+=amount;
    };

    this.withdraw = function(amount) {
        if (this.balance >= amount) {
            this.balance-=amount;
            return true;
        } else {
            return false;
        }
    }

    this.getBalance = function() {
        console.log("Balance:", this.balance); 
    }

}

const account1 = new Account("123422", "Or", 100);
const account2 = new Account("543543", "Avi", 1000);
const account3 = new Account("566776", "David", 400);

const accounts = [account1, account2, account3];

accounts.forEach((account => console.log(`IBAN: ${account.iban}, owner: ${account.owner}, balance: ${account.balance}`)));


function transfer(account1, account2, amount) {
    
    const result = account1.withdraw(amount);
    if (result) {
        account2.deposit(amount);

        const transaction = {
            account1,
            account2,
            amount,
            transactionInfo: function() {
                console.log(`Transfer from ${account1.owner} to ${account2.owner}: ${amount}`);    
            }
        }
        return transaction;
    } else {
        const transaction = {
            account1,
            account2,
            amount,
            error: "Insufficient funds", 
            transactionInfo: function() {
                console.log(this.error);    
            }
        }
        return transaction;
    }
}

const transaction1 = transfer(account1, account2, 50);
transaction1.transactionInfo();

account1.getBalance();
account2.getBalance();

const transaction2 = transfer(account1, account2, 1000);

transaction2.transactionInfo();

account1.getBalance();
account2.getBalance();