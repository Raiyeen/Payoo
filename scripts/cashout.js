document.getElementById('cashout-btn').addEventListener('click', function(){
    const cashoutNumber = getValueFromInput('cashout-number');
    console.log(cashoutNumber);

    if(cashoutNumber.length != 11){
        alert('Invalid contact number');
        return;
    }

    const cashoutAmount = getValueFromInput('cashout-amount');
    console.log(cashoutAmount);

    // const balance =  document.getElementById('balance').innerText;
    // console.log(balance);
    const balance = getBalance();

    const newBalance = balance - parseFloat(cashoutAmount);
    console.log(newBalance);

    if(newBalance < 0){
        alert('Insufficient balance');
        return;
    }

    const cashoutPin = getValueFromInput('cashout-pin');
    console.log(cashoutPin);

    if(cashoutPin == '1234'){
        alert('Cashout successful');
        setBalance(newBalance);
        

        // add transaction history
       const history = document.getElementById('history-container');

       const newHistoryItem = document.createElement('div');
       newHistoryItem.innerHTML = `
            <div class="transaction-card p-5 bg-base-100">
                Cashout successful, from ${cashoutNumber}, amount: ${cashoutAmount} at ${new Date()}
            </div>
       `

       history.append(newHistoryItem);
       
    } else {
        alert('Invalid pin');
        return;
    }

})


// document.getElementById('cashout-btn').addEventListener('click', function(event){
//     const cashoutnumber =  document.getElementById('cashout-number').value;
//     console.log(cashoutnumber);

//     if(cashoutnumber.length != 11){
//         alert('Invalid contact number');
//         return;
//     }

//     const cashoutAmount =  document.getElementById('cashout-amount').value;
//     console.log(cashoutAmount);

//     const currentBalance =  document.getElementById('balance').innerText;
//     console.log(currentBalance);

//     const newBalance = parseFloat(currentBalance) - parseFloat(cashoutAmount);
//     console.log(newBalance);

//     if(newBalance <0){
//         alert('Insufficient balance');
//         return;
//     }

//     console.log(newBalance);

//     const cashoutPin =  document.getElementById('cashout-pin').value;
//     console.log(cashoutPin);

//     if(cashoutPin == '1234'){
//         alert('Cashout successful');
//         document.getElementById('balance').innerText = newBalance;
//         console.log(newBalance);
//     } else {
//         alert('Invalid pin');
//     }
// });