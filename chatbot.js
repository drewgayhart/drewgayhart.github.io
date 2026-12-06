
async function sendMessage() {

    const input = document.getElementById("userMessage");
    const message = input.value.trim();
    const chat = document.getElementById("chatWindow");
    const button = document.getElementById("sendButton");

    if (message === "") {
        alert("Please enter a question.");
        return;
    }

    addMessage("You: " + message);

    input.value = "";
    button.disabled = true;

    const loading = document.createElement("p");
    loading.textContent = "AI is thinking...";
    chat.appendChild(loading);

    try {

        const response = await fetch(
            "https://c17-chatbot.drewgayhart.workers.dev/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message
                }),
                signal: AbortSignal.timeout(40000)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed.");
        }

        addMessage("AI: " + data.reply);

    } catch (error) {

        addMessage("Error: " + error.message);

    } finally {

        loading.remove();
        button.disabled = false;
        chat.scrollTop = chat.scrollHeight;

    }
}

function addMessage(message) {

    const chat = document.getElementById("chatWindow");
    const paragraph = document.createElement("p");

    paragraph.textContent = message;

    chat.appendChild(paragraph);
    chat.scrollTop = chat.scrollHeight;
}

document.getElementById("userMessage")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter" &&
            !document.getElementById("sendButton").disabled) {
            sendMessage();
        }

    });
