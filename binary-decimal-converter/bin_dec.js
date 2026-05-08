

let DecInp = document.getElementById('dec_inp');
let BinInp = document.getElementById('bin_inp');
let ErrorMsg = document.getElementById('err_msg');

// convert decimal to binary

DecInp.addEventListener("input",() =>{

    let DecValue = parseInt(DecInp.value);

    BinInp.value = DecValue.toString(2);

});

// convert binary to decimal

BinInp.addEventListener('input',()=>{
    let binValue = BinInp.value; 
    if(binValidator(binValue)){
        DecInp.value = parseInt(binValue,2);
        ErrorMsg.textContent = "";

    }
    else{
        ErrorMsg.textContent="Please Enter a valid binary number "

    }

    // function to check if binary number is valid 

    function binValidator(num){
        for(let i=0; i< num.length; i++){
            if(num[i]!="0" && num[i]!= "1"){
                return false
            }
        }
        return true
    }
})