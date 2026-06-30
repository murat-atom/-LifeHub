// ===== LifeHub =====

const greeting = document.getElementById("greeting");
const todayDate = document.getElementById("todayDate");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const streak = document.getElementById("streak");

const weekLeft = document.getElementById("weekLeft");
const monthLeft = document.getElementById("monthLeft");
const yearLeft = document.getElementById("yearLeft");

const taskList = document.getElementById("taskList");
const addButton = document.getElementById("addButton");

let tasks = JSON.parse(localStorage.getItem("lifehub_tasks")) || [];

function updateGreeting(){

    const hour = new Date().getHours();

    if(hour < 12){
        greeting.innerHTML = "Доброе утро 👋";
    }else if(hour < 18){
        greeting.innerHTML = "Добрый день 👋";
    }else{
        greeting.innerHTML = "Добрый вечер 👋";
    }

}

function updateDate(){

    const now = new Date();

    todayDate.innerHTML =
        now.toLocaleDateString(
            "ru-RU",
            {
                weekday:"long",
                day:"numeric",
                month:"long",
                year:"numeric"
            });

}

function updateTimeCard(){

    const now = new Date();

    const weekDay = (now.getDay()+6)%7+1;

    weekLeft.innerHTML =
        "Осталось " + (7-weekDay) + " из 7";

    const daysInMonth =
        new Date(
            now.getFullYear(),
            now.getMonth()+1,
            0
        ).getDate();

    monthLeft.innerHTML =
        "Осталось " +
        (daysInMonth-now.getDate()) +
        " из " +
        daysInMonth;

    const start =
        new Date(now.getFullYear(),0,1);

    const dayOfYear =
        Math.floor(
            (now-start)/86400000
        )+1;

    yearLeft.innerHTML =
        "Осталось " +
        (365-dayOfYear) +
        " из 365";

}

function renderTasks(){

    taskList.innerHTML = "";

    let done = 0;

    tasks.forEach((task,index)=>{

        if(task.done) done++;

        const div = document.createElement("div");

        div.className = "task";

        div.innerHTML = `
<label style="display:flex;align-items:center;gap:12px;">
<input type="checkbox"
${task.done ? "checked":""}>
<span style="
flex:1;
${task.done ? "text-decoration:line-through;color:#88aa99;" : ""}
">${task.text}</span>
</label>
`;

        div.querySelector("input")
        .onchange = function(){

            tasks[index].done =
                this.checked;

            save();

        }

        taskList.appendChild(div);

    });

    const percent =
        tasks.length===0
        ?0
        :Math.round(done/tasks.length*100);

    progressFill.style.width =
        percent+"%";

    progressText.innerHTML =
        done+" из "+
        tasks.length+
        " · "+
        percent+"%";

    streak.innerHTML =
        "🔥 Серия: "+
        done+
        " дней";

}

function save(){

    localStorage.setItem(
        "lifehub_tasks",
        JSON.stringify(tasks)
    );

    renderTasks();

}

addButton.onclick = function(){

    const text =
        prompt("Введите задачу");

    if(!text) return;

    tasks.push({

        text:text,

        done:false

    });

    save();

}

updateGreeting();

updateDate();

updateTimeCard();

renderTasks();