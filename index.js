const STORAGE_KEY = "studyPlanner";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Elements
const taskList = document.getElementById("taskList");
const title = document.getElementById("title");
const subject = document.getElementById("subject");
const deadline = document.getElementById("deadline");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const quoteBox = document.getElementById("quoteBox");
const modeToggle = document.getElementById("modeToggle");
const exportBtn = document.getElementById("exportBtn");
const calendarBox = document.getElementById("calendarBox");

// Quotes
const quotes = [
  "Small steps every day lead to big results.",
  "Focus on progress, not perfection.",
  "Study hard, success will follow.",
  "Consistency beats intensity.",
  "Dream big, start small, act now."
];

// Show random quote
quoteBox.textContent = quotes[Math.floor(Math.random()*quotes.length)];

// Render tasks
function render() {
  taskList.innerHTML = "";
  tasks.forEach((t,i)=>{
    const div=document.createElement("div");
    div.className=`task ${t.priority}`;
    div.innerHTML=`
      <div>
        <b>${t.title}</b> (${t.subject||"General"})<br>
        <small>Due: ${t.deadline||"No date"}</small>
      </div>
      <div>
        <button onclick="toggleComplete(${i})">${t.completed?"✅":"⬜"}</button>
        <button onclick="deleteTask(${i})">🗑</button>
      </div>`;
    if(t.completed) div.style.textDecoration="line-through";
    taskList.appendChild(div);
  });
  updateProgress();
  updateCalendar();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Add task
addBtn.onclick = ()=>{
  if(!title.value.trim()) return alert("Enter task title!");
  tasks.push({
    title:title.value,
    subject:subject.value,
    deadline:deadline.value,
    priority:priority.value,
    completed:false
  });
  title.value=subject.value=deadline.value="";
  priority.value="med";
  render();
};

// Toggle complete
function toggleComplete(i){
  tasks[i].completed=!tasks[i].completed;
  render();
}

// Delete
function deleteTask(i){
  tasks.splice(i,1);
  render();
}

// Progress
function updateProgress(){
  const total=tasks.length;
  const done=tasks.filter(t=>t.completed).length;
  const percent= total? Math.round(done/total*100):0;
  progressFill.style.width=percent+"%";
  progressText.textContent=`${done} of ${total} tasks completed`;
}

// Calendar
function updateCalendar(){
  calendarBox.innerHTML="";
  tasks.forEach(t=>{
    if(t.deadline){
      const p=document.createElement("p");
      p.textContent=`${t.deadline}: ${t.title}`;
      calendarBox.appendChild(p);
    }
  });
}

// Dark/Light Mode
modeToggle.onclick=()=>{
  document.body.classList.toggle("light-mode");
  modeToggle.textContent=document.body.classList.contains("light-mode")?"☀️":"🌙";
};

// Export to PDF
exportBtn.onclick=()=>{
  const doc = window.open("","_blank");
  doc.document.write("<h1>Study Planner</h1>");
  tasks.forEach(t=>{
    doc.document.write(`<p>${t.title} (${t.subject}) - ${t.deadline} - ${t.priority}</p>`);
  });
  doc.print();
};

render();

