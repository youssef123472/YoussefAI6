async function sendMessage(){
const input=document.getElementById('userInput');
const box=document.getElementById('chatBox');
const msg=input.value;
box.innerHTML+=`<div>👤 ${msg}</div>`;
input.value='';
const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:msg})});
const data=await res.json();
box.innerHTML+=`<div>🤖 ${data.reply}</div>`;
}
