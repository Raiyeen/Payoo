document.getElementById('login-btn').addEventListener('click', function(event){
    // console.log('hello form log in');

  const Contactnumber =  document.getElementById('input-login').value;
  console.log(Contactnumber);

  const pin =  document.getElementById('input-pin').value;
  console.log(pin);

  if(Contactnumber == '01234567899' && pin =='1234'){

    const test = document.getElementById('toaster');
    test.classList.remove('invisible');

    setTimeout(() => {
        test.classList.add('invisible');
    }, 3000);

    function changeLayout(){
        window.location.assign('./home.html');
    }

    setTimeout(changeLayout, 4000);
    
  } else{
    alert('login failed');
  }
})