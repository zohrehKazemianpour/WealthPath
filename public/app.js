// Get elements
const messagesContainer = document.getElementById("messages");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// Function to add a message to the chat
function addMessage(text, isUser) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");
  messageDiv.classList.add(isUser ? "user-message" : "bot-message");
  messageDiv.textContent = text;

  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Function to handle sending a message
function sendMessage() {
  const message = userInput.value.trim();

  if (message === "") return;

  // Add user message
  addMessage(message, true);

  // Clear input
  userInput.value = "";

  // Call backend API
  fetch("http://localhost:3000/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: message }),
  })
    .then((response) => response.json())
    .then((data) => {
      addMessage(data.message, false);
    })
    .catch((error) => {
      console.error("Error:", error);
      addMessage("Sorry, something went wrong. Please try again.", false);
    });
}

// Event listeners
sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

// Welcome message
addMessage(
  "Hello! I'm WealthPath, your financial literacy companion. Ask me anything about money and finances!",
  false
);
