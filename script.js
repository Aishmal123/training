const signInBtn=document.querySelector('#signInBtn');
const signUpBtn=document.querySelector('#signUpBtn');
const inputName =document.querySelector('#input-name');
const inputPassword=document.querySelector('#input-password');
const formData =document.querySelector('form');
formData.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name = inputName.value;
    const password = inputPassword.value;
    console.log(name,password);
    if(name !== '' && password !== ''){
        console.log('form submitted',name,password);
    }else{
        console.log('please fill the form');
    }
});

signInBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    // document.body.classList.remove('sign-up-mode');
   console.log('button clicked');
   signInBtn.innerHTML='Loading...';
   setTimeout(()=>{
    signInBtn.innerHTML='SignIn';

   },3000);
});
// inputName.addEventListener('input',(e)=>{
//     console.log(e.target.value);
// }); 
// inputPassword.addEventListener('input',(e)=>{
//     console.log(e.target.value);
// });
signUpBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    console.log('button clicked');
    signUpBtn.innerHTML='loading...';
    setTimeout(()=>{
        signUpBtn.innerHTML='SignUp';
    }, 3000);
});