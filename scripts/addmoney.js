document.getElementById('add-money-btn').addEventListener('click', function(event){
    const bankAccount = getValueFromInput('add-money-bank');
    console.log(bankAccount);
    if(bankAccount == 'Select Bank'){
        alert('Please select a bank');
        return;
    }

    const accountNumber = getValueFromInput('bank-account-number');
    console.log(accountNumber);
    if(accountNumber.length != 11){
        alert('Invalid account number');
        return;
    }

    const addMoneyAmount = getValueFromInput('add-money-amount');
    console.log(addMoneyAmount);
    if(addMoneyAmount <= 0){
        alert('Invalid amount');
        return;
    }

    const currentBalance = getBalance();
    console.log(currentBalance);

    const newBalance = currentBalance + parseFloat(addMoneyAmount);
    console.log(newBalance);

    const addMoneyPin = getValueFromInput('add-money-pin');
    console.log(addMoneyPin);
    if(addMoneyPin == '1234'){
        alert(`Money added successfully. Your new balance is ${newBalance}`);
        setBalance(newBalance);
        
        // add transaction history
       const history = document.getElementById('history-container');

       const newHistoryItem = document.createElement('div');
       newHistoryItem.innerHTML = `
            <div class="transaction-card p-5 bg-base-100">
                Money added successfully, from ${bankAccount}, account number ${accountNumber}, amount: ${addMoneyAmount} at ${new Date()}
            </div>
       `

       history.append(newHistoryItem);



    } else {
        alert('Invalid pin');
        return;
    }
});