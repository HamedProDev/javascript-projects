let notes = JSON.parse(localStorage.getItem('notes')) || [];
let currentIndex = null;

// -------- MODAL --------
function openEditor(index=null){
    document.getElementById('editor').classList.remove('hidden');

    if(index!==null){
        const n = notes[index];
        title.value = n.title;
        content.value = n.content;
        tags.value = n.tags.join(',');
        currentIndex = index;
    } else {
        currentIndex = null;
    }
}

function closeEditor(){
    document.getElementById('editor').classList.add('hidden');
    title.value = content.value = tags.value = '';
}

// -------- SAVE --------
function saveNote(){
    const t = title.value;
    const c = content.value;
    const tg = tags.value.split(',').map(x=>x.trim());
    const file = image.files[0];

    if(!t || !c) return alert("Fill fields");

    if(file){
        const reader = new FileReader();
        reader.onload = e => saveData(t,c,tg,e.target.result);
        reader.readAsDataURL(file);
    } else {
        saveData(t,c,tg,null);
    }
}

function saveData(t,c,tg,img){
    const note = {title:t, content:c, tags:tg, image:img};

    if(currentIndex!==null){
        notes[currentIndex] = note;
    } else {
        notes.push(note);
    }

    localStorage.setItem('notes', JSON.stringify(notes));
    renderAll();
    closeEditor();
}

// -------- DELETE --------
function deleteNote(i){
    notes.splice(i,1);
    localStorage.setItem('notes', JSON.stringify(notes));
    renderAll();
}

// -------- RENDER --------
function renderAll(){
    renderList();
    renderGrid();
}

function renderList(){
    note_list.innerHTML = '';

    notes.forEach((n,i)=>{
        const d=document.createElement('div');
        d.textContent=n.title;

        d.onclick=()=>{
            showNote(i);
            document.querySelectorAll('#note_list div').forEach(x=>x.classList.remove('active'));
            d.classList.add('active');
        };

        note_list.appendChild(d);
    });
}

function renderGrid(){
    grid.innerHTML='';

    notes.forEach((n,i)=>{
        const card=document.createElement('div');
        card.className='card';

        card.innerHTML=`
            <h4>${n.title}</h4>
            <p>${n.content.slice(0,50)}...</p>
            ${n.image ? `<img src="${n.image}">` : ''}
        `;

        card.onclick=()=>showNote(i);

        grid.appendChild(card);
    });
}

// -------- SHOW --------
function showNote(i){
    const n=notes[i];

    note_display.innerHTML =`
        <h2>${n.title}</h2>
        <p>${n.content}</p>
        <small>${n.tags.join(', ')}</small><br>
        ${n.image ? `<img src="${n.image}" width="300">` : ''}
        <br><br>
        <button onclick="openEditor(${i})">Edit</button>
        <button onclick="deleteNote(${i})">Delete</button>
    `;
}

// -------- SEARCH --------
search.addEventListener('input', e=>{
    const v=e.target.value.toLowerCase();

    const filtered=notes.filter(n=>
        n.title.toLowerCase().includes(v) ||
        n.content.toLowerCase().includes(v)
    );

    grid.innerHTML='';
    filtered.forEach(n=>{
        const c=document.createElement('div');
        c.className='card';
        c.innerHTML=`<h4>${n.title}</h4>`;
        grid.appendChild(c);
    });
});

// -------- INIT --------
renderAll();