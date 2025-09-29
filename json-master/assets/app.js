

let chatbotData =[];
let data = await fetch("chatbot.json")
let response = await data.json();
chatbotData = response.chatbot

 let btn = document.getElementById("btn");
 let input = document.getElementById("input")


 function sendMessage(){
    let message = document.getElementById("message")
    let userText = input.value.trim().toLowerCase()

    if(!userText) return
    message.innerHTML += `<div class="text-end"><span>${userText}</span></div>`

    let botreply = "sorry i did not find"
    for (let text of chatbotData){
if (text.question.toLowerCase() === userText){

    botreply = text.answer;
    break;

}

    }
    message.innerHTML += `<div class="text-start"><span>${botreply}</span></div>`
    input.value ="";
    message.scrollTop = message.scrollHeight



 }
 btn.addEventListener("click" , sendMessage)

 input.addEventListener("keyup", function(e){
    if(e.key === "Enter"){
        sendMessage();
    }

 })


