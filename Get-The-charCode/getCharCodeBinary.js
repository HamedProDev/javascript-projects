const charIn = document.getElementById('charIn');
const charCode = document.getElementById('charCodeOut');
const binOut = document.getElementById('binOut');

charIn.addEventListener('input', () => {
    const char = charIn.value;

    // if empty input
    if (char.length === 0) {
        charCode.value = "";
        binOut.value = "";
        return;
    }
    if(charIn.value.length > 1){
        charIn.value = charIn.value.slice(0,-1)
    }
    // take first character only
    const code = char.charCodeAt(0);

    // convert to binary
    const binary = code.toString(2);

    // output to inputs
    charCode.value = code;
    binOut.value = binary;
});