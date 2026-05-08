# Complete To-Do App Explanation (HTML + CSS + JavaScript)

This document explains the entire To-Do List application from scratch,
including structure, styling, and logic.

------------------------------------------------------------------------

# 1. HTML (Structure of the App)

``` html
<div class="container">
    <div class="todo-app">
        <h2>TO-DO List 🗒️</h2>

        <div class="row">
            <input type="text" id="input-box" placeholder="Enter your text">
            <button onclick="addTask()" id="btn">Add</button>
        </div>

        <ul id="list-container"></ul>
    </div>
</div>
```

## Explanation:

### Container

-   Wraps the entire app layout.
-   Helps center and style content.

### todo-app

-   Main card holding the app.

### Input box

``` html
<input type="text" id="input-box">
```

-   User types tasks here.

### Button

``` html
<button onclick="addTask()">
```

-   Calls JavaScript function `addTask()`.

### UL (task list)

``` html
<ul id="list-container"></ul>
```

-   Stores all tasks dynamically.

------------------------------------------------------------------------

# 2. CSS (Styling the App)

## 2.1 Task Item Style

``` css
ul li{
    list-style: none;
    font-size: 17px;
    padding: 12px 8px 12px 50px;
    user-select: none;
    cursor: pointer;
    position: relative;
}
```

### Explanation:

-   Removes bullet points (`list-style: none`)
-   Adds spacing and padding
-   Makes text unselectable
-   Cursor becomes pointer (clickable)

------------------------------------------------------------------------

## 2.2 Custom Circle (Checkbox UI)

``` css
ul li::before{
    content: '';
    position: absolute;
    height: 20px;
    width: 20px;
    background-color: #fff;
    border-radius: 50%;
    border: 1px solid black;
}
```

### Explanation:

-   Creates fake checkbox before text
-   No HTML needed
-   Styled as circle

------------------------------------------------------------------------

## 2.3 Checked Task Style

``` css
ul li.checked{
    color: #555;
    text-decoration: line-through;
}
```

### Explanation:

-   Grey color for completed tasks
-   Strike-through effect

------------------------------------------------------------------------

## 2.4 Checked Icon

``` css
ul li.checked::before{
    background-image: url(check.png);
}
```

### Explanation:

-   Replaces circle with check icon
-   Shows task is completed visually

------------------------------------------------------------------------

## 2.5 Delete Button

``` css
ul li span{
    position: absolute;
    right: 0;
    top: 5px;
    width: 40px;
    height: 40px;
}
```

### Explanation:

-   Positions × button on right
-   Acts as delete control

------------------------------------------------------------------------

# 3. JavaScript (App Logic)

------------------------------------------------------------------------

## 3.1 Selecting Elements

``` js
const inputBox = document.getElementById('input-box');
const ListContainer = document.getElementById('list-container');
```

### Explanation:

-   Connects JS with HTML elements
-   Allows manipulation of input and list

------------------------------------------------------------------------

# 3.2 Add Task Function

``` js
function addTask(){
    if(inputBox.value === ''){
        alert('You must write something');
    }
    else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        ListContainer.appendChild(li);

        let span = document.createElement('span');
        span.innerHTML = "×";
        li.appendChild(span);
    }

    inputBox.value = '';
    saveData();
}
```

## Step-by-step:

### 1. Input validation

-   Prevents empty tasks

### 2. Create task

``` js
document.createElement('li')
```

-   Makes new list item

### 3. Add text

``` js
li.innerHTML = inputBox.value;
```

### 4. Add to list

``` js
appendChild(li)
```

### 5. Add delete button

``` js
span.innerHTML = "×"
```

### 6. Clear input

-   Resets input box

### 7. Save data

-   Stores list in browser

------------------------------------------------------------------------

# 3.3 Click Event (Event Delegation)

``` js
ListContainer.addEventListener('click', function(e){
```

### Why this is used?

Instead of adding event to every task, we listen once on parent `<ul>`.

------------------------------------------------------------------------

## 3.3.1 Mark task complete

``` js
if(e.target.tagName === "LI"){
    e.target.classList.toggle('checked');
    saveData();
}
```

### Explanation:

-   Checks if LI clicked
-   Toggles "checked" class
-   Switches between done / not done

------------------------------------------------------------------------

## 3.3.2 Delete task

``` js
else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveData();
}
```

### Explanation:

-   Detects click on ×
-   Removes parent `<li>`
-   Deletes full task

------------------------------------------------------------------------

# 3.4 Save Data (Local Storage)

``` js
function saveData(){
    localStorage.setItem('data', ListContainer.innerHTML);
}
```

## Explanation:

### What is localStorage?

-   Browser memory storage
-   Keeps data after refresh

### What is stored?

-   Entire HTML of list

Example:

``` html
<li class="checked">Study<span>×</span></li>
```

------------------------------------------------------------------------

# 3.5 Load Data

``` js
function showTask(){
    ListContainer.innerHTML = localStorage.getItem('data');
}
showTask();
```

## Explanation:

-   Loads saved tasks
-   Restores UI after refresh

------------------------------------------------------------------------

# 4. Full App Flow

## Step 1:

User types task

## Step 2:

Clicks Add

## Step 3:

Task is created as `<li>`

## Step 4:

User can: - Click task → mark complete - Click × → delete task

## Step 5:

Every change is saved

## Step 6:

Refresh page → data restored

------------------------------------------------------------------------

# 5. Key Concepts Learned

-   DOM manipulation
-   Event delegation
-   classList.toggle()
-   createElement()
-   appendChild()
-   remove()
-   localStorage
-   pseudo-elements (::before, ::after)

------------------------------------------------------------------------

# 6. Final Summary

This To-Do app is a complete mini system that:

-   Creates tasks dynamically
-   Updates UI instantly
-   Handles user interaction efficiently
-   Stores data permanently in browser

It is a strong foundation for learning JavaScript frontend development.
