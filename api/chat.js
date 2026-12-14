<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Astra AI</title>
<style>
body{margin:0;background:#101114;color:white;font-family:Arial}
header{padding:18px;border-bottom:1px solid #333;font-size:22px;font-weight:bold}
#chat{height:75vh;overflow:auto;padding:15px}
.msg{padding:13px;margin:12px 0;border-radius:12px;background:#25262b;white-space:pre-wrap}
.user{background:#343541}
footer{position:fixed;bottom:0;background:#101114;width:100%;padding:12px;box-sizing:border-box;display:flex;gap:8px}
input{flex:1;padding:15px;border-radius:12px;border:1px solid #555;background:#25262b;color:white}
button{background:#7770ed;color:white;border:0;border-radius:10px;padding:12px}
</style>
</head>
<body>
<header>✦ Astra AI</header>
<div id="chat">
<div class="msg">नमस्ते! मैं Astra AI हूँ। मुझसे कुछ भी पूछो।</div>
</div>
<footer>
<input id="q" placeholder="Message Astra AI..." />
<button onclick="send()">Send</button>
</footer>
<script>
async function send(){
const q=document.getElementById('q');
const chat=document.getElementById('chat');
if(!q.value.trim())return;
const message=q.value;
chat.innerHTML+='<div class="msg user"></div>';
chat.lastElementChild.textContent=message;
q.value='';
chat.innerHTML+='<div class="msg">सोच रहा हूँ...</div>';
const loading=chat.lastElementChild;
try{
const r=await fetch('/api/chat',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({message})
});
const data=await r.json();
loading.textContent=data.reply||data.error||'कोई जवाब नहीं मिला';
}catch(e){
loading.textContent='Backend अभी कनेक्ट नहीं है।';
}
}
</script>
</body>
</html>
