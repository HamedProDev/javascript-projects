# 📘 Gusobanura Code ya Binary ↔ Decimal Converter (JavaScript + HTML)

Iyi document isobanura mu buryo burambuye uko code yawe ikora, uburyo ihuza HTML na JavaScript, ndetse na logic ikoreshwa mu guhindura nimero za Decimal na Binary. Buri gice gisobanuwe mu buryo bwimbitse mu Kinyarwanda.

---

# 1. 🔗 Gufata DOM Elements (HTML → JavaScript Connection)

```js
let DecInp = document.getElementById('dec_inp');
let BinInp = document.getElementById('bin_inp');
let ErrorMsg = document.getElementById('err_msg');
```

## 📌 Ibisobanuro birambuye:
Iyi ni intambwe ya mbere muri JavaScript iyo dushaka gukora application ikorana na HTML. DOM (Document Object Model) ni uburyo browser itegura HTML mu buryo JavaScript ishobora kuyifata no kuyihindura.

### 🔹 DecInp
Iyi variable ifata input ya decimal. Ni ho user yandikira nimero zisanzwe (base 10) nk’10, 25, 100, 999. JavaScript iyifata kugira ngo ibashe kuyisoma no kuyihindura binary.

### 🔹 BinInp
Iyi ifata input ya binary. Ni aho user yandikira 0 na 1 gusa. JavaScript ikoresha iyi element mu gusoma binary no kuyihindura decimal.

### 🔹 ErrorMsg
Iyi element ifata paragraph (<p>) ikoreshwa mu kugaragaza amakosa. Niba user yanditse binary itari yo, message igaragara hano.

## 🧠 Logic nyamukuru:
JavaScript ntishobora gukorana na HTML itabanje kuyifata muri DOM. Niyo mpamvu dukoresha getElementById. Ibi bituma dushobora:
- gusoma input
- guhindura input
- kugaragaza messages

---

# 2. 🔢 Decimal → Binary Conversion Logic

```js
DecInp.addEventListener("input", () => {
    let DecValue = parseInt(DecInp.value);
    BinInp.value = DecValue.toString(2);
});
```

## 📌 Ibisobanuro:
Iyi part ikora conversion kuva decimal ijya muri binary mu buryo bwa real-time (ako kanya user anditse).

### 🔹 addEventListener("input")
Ibi bivuze ko buri gihe user yanditse cyangwa ahinduye input, function irahita ikora.

### 🔹 parseInt()
Ihindura string input ikayigira integer nyayo. Urugero: "10" → 10.

### 🔹 toString(2)
Iyi ni function ikomeye ya JavaScript ihindura number ikayijyana muri base 2 (binary system).

## 🧠 Logic y’ukuri:
Decimal system ikoresha base 10 (0-9), ariko binary ikoresha base 2 (0 na 1 gusa). JavaScript ifite built-in method yo gukora conversion:
- 10 → 1010
- 5 → 101
- 8 → 1000

Ibi bituma conversion iba automatic nta complicated math code.

---

# 3. 🔁 Binary → Decimal Conversion + Validation

```js
BinInp.addEventListener('input', () => {
    let binValue = BinInp.value;

    if (binValidator(binValue)) {
        DecInp.value = parseInt(binValue, 2);
        ErrorMsg.textContent = "";
    } else {
        ErrorMsg.textContent = "Please Enter a valid binary number";
    }
```

## 📌 Ibisobanuro:
Iyi part ikora conversion iva muri binary ijya muri decimal ariko mbere igasuzuma niba input ari valid.

### 🔹 Gusoma input
JavaScript ifata ibyo user yanditse muri binary input.

### 🔹 Validation check
Before conversion, code ireba niba input ari 0 na 1 gusa.

### 🔹 Conversion
parseInt(binValue, 2) ihindura binary ikayijyana muri decimal.

## 🧠 Logic:
Binary system ni system igoye kurusha decimal kuko ifite rules zikomeye. Niba harimo 2, 3, 4 cyangwa indi number, ntabwo iba binary.

Urugero:
- 1010 → 10
- 111 → 7
- 1001 → 9

Niba invalid input:
- error message iragaragara

---

# 4. ✅ Binary Validator Function (Logic y’ukuri)

```js
function binValidator(num){
    for(let i=0; i< num.length; i++){
        if(num[i]!="0" && num[i]!= "1"){
            return false
        }
    }
    return true
}
```

## 📌 Ibisobanuro:
Iyi function igenzura niba input ari binary nyayo.

### 🔹 Loop (for)
Itera buri character mu string ya input imwe ku yindi.

### 🔹 Condition check
Ireba niba character atari 0 cyangwa 1.

### 🔹 Return false
Niba habonetse ikosa, function ihita ihagarara.

### 🔹 Return true
Niba byose ari 0 na 1, input ni valid.

## 🧠 Logic:
Binary system ifite rules strict:
- allowed: 0, 1
- forbidden: 2,3,4,...9

Niyo mpamvu validation ari important kugirango conversion itagira error.

---

# 5. 🌐 HTML Structure + How It Connects

```html
<input type='number' id='dec_inp'>
<input type='number' id='bin_inp'>
<p id='err_msg'></p>
<script src='bin_dec.js'></script>
```

## 📌 Ibisobanuro:
HTML ni interface user akoresha, JavaScript ni logic engine.

### 🔹 Inputs
- dec_inp → decimal input
- bin_inp → binary input

### 🔹 Error message
<p> ikoresha kugaragaza errors.

### 🔹 Script placement
Script iri hasi kugira ngo HTML elements zibe zarabanje kuboneka.

## 🧠 Logic:
Browser isoma HTML kuva hejuru ijya hasi. Niba script iri hejuru ya elements, JavaScript ibura elements → null error.

---

# 6. 🔄 Overall System Flow

## 📌 Uko system ikora:

1. User yandika decimal
2. JavaScript ihita ihindura binary

OR

1. User yandika binary
2. Validator ireba niba ari valid
3. Niba ari valid → ihinduka decimal
4. Niba atari valid → error message igaragara

## 🧠 Final Logic:
Iyi project ni example ya:
- event-driven programming
- real-time conversion
- input validation system
- number system conversion logic

---

# 🚀 Conclusion
Iyi converter ni simple ariko ikomeye kuko ikoresha:
- DOM manipulation
- event listeners
- number system conversion
- validation logic

Ni foundation nziza yo kwiga JavaScript applications zikora real-time interaction hagati ya user na system.

