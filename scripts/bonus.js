document.getElementById('bonus-btn').addEventListener('click', function(event){
    const bonusCode = getValueFromInput('bonus-coupon');
    console.log(bonusCode);
    if(bonusCode == 'PAYOO2024'){
        const currentBalance = getBalance();
        console.log(currentBalance);

        const newBalance = currentBalance + 100;
        console.log(newBalance);

        alert(`Bonus applied successfully. Your new balance is ${newBalance}`);
        setBalance(newBalance);
        console.log(newBalance);
    } else {
        alert('Invalid bonus code');
        return;
    }
});