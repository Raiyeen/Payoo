document.getElementById('transfer-money-btn').addEventListener('click', function(event){
    const transferNumber =  getValueFromInput('transfer-money-number');
    console.log(transferNumber);

    if(transferNumber.length != 11){
        alert('Invalid contact number');
        return;
    }

    const transferAmount =  getValueFromInput('transfer-money-amount');
    console.log(transferAmount);

    const currentBalance = getBalance();
    console.log(currentBalance);

    const newBalance = currentBalance - parseFloat(transferAmount);
    console.log(newBalance);

    if(newBalance <0){
        alert('Insufficient balance');
        return;
    }

    console.log(newBalance);

    const transferPin = getValueFromInput('transfer-money-pin');
    console.log(transferPin);

    if(transferPin == '1234'){
        alert(`Money transferred successfully. Your new balance is ${newBalance}`);
        setBalance(newBalance);
        console.log(newBalance);
    } else {
        alert('Invalid pin');
        return;
    }  
});     