function analyzeEmail(){

let email=document.getElementById("emailInput").value.toLowerCase();

let flags=[];

if(email.includes("urgent"))
flags.push("⚠️ Uses urgent language.");

if(email.includes("verify"))
flags.push("⚠️ Requests account verification.");

if(email.includes("password"))
flags.push("⚠️ Requests your password.");

if(email.includes("otp"))
flags.push("⚠️ Requests OTP.");

if(email.includes("bank"))
flags.push("⚠️ Mentions bank details.");

if(email.includes("click here"))
flags.push("⚠️ Asks you to click a link.");

if(email.includes("http://"))
flags.push("⚠️ Uses an unsecured HTTP link.");

if(email.includes(".ru"))
flags.push("⚠️ Suspicious website domain.");

let status=document.getElementById("status");
let list=document.getElementById("redFlags");

list.innerHTML="";

if(flags.length===0){

status.innerHTML="✅ Safe Email";
status.style.color="limegreen";

let li=document.createElement("li");
li.textContent="No phishing indicators detected.";
list.appendChild(li);

}
else if(flags.length<=2){

status.innerHTML="🟡 Suspicious Email";
status.style.color="orange";

flags.forEach(flag=>{
let li=document.createElement("li");
li.textContent=flag;
list.appendChild(li);
});

}
else{

status.innerHTML="🔴 Malicious Email";
status.style.color="red";

flags.forEach(flag=>{
let li=document.createElement("li");
li.textContent=flag;
list.appendChild(li);
});

}

}