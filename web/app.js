const chat=document.getElementById("chat");
function add(text,cls=""){const d=document.createElement("div");d.className="msg "+cls;d.textContent=text;chat.appendChild(d);chat.scrollTop=chat.scrollHeight}
async function send(e){e.preventDefault();const input=document.getElementById("prompt");const q=input.value.trim();if(!q)return;input.value="";add(q,"user");add("Web AI backend is not connected yet. The browser interface is ready.");}
function newChat(){chat.innerHTML='<div class="welcome"><h1>New chat</h1><p class="muted">Ready.</p></div>';document.getElementById("prompt").focus()}