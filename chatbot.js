function sendMessage() {
    let inputField = document.getElementById("user-input");
    let input = inputField.value.trim().toLowerCase();
    if (input === "") return;
    let chatLog = document.getElementById("chat-log");
    let userMsg = document.createElement("p");
    userMsg.textContent = "You: " + inputField.value;
    userMsg.classList.add("user-msg");
    chatLog.appendChild(userMsg);
    inputField.value = "";
    chatLog.scrollTop = chatLog.scrollHeight;
    let botResponse = getBotResponse(input);
    let botMsg = document.createElement("p");
    botMsg.textContent = "JewelryBot: " + botResponse;
    botMsg.classList.add("bot-msg");
    chatLog.appendChild(botMsg);
    chatLog.scrollTop = chatLog.scrollHeight;
}
function getBotResponse(input) {
    if (input.includes("hello") || input.includes("hi")) {
        return "Hi there cutiee! Looking for some sparkly jewels today?";
    } else if (input.includes("price") || input.includes("cost")||input.includes("yes")) {
        return "Our prices vary, but we have beautiful pieces starting from RS500!";
    } else if (input.includes("ring")) {
        return "What would you like to see?";
    } else if (input.includes("earrings")) {
        return "We have cute earrings in many styles. What's your favorite color?";
    } else if (input.includes("thank")) {
        return "You're welcome! Feel free to ask me anything about our collection.";
    } else {
        return "I'm not sure about that. Could you ask something else about our jewels?";
    }
}
document.getElementById("send-btn").addEventListener("click", sendMessage);
document.getElementById("user-input").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});
