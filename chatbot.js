
async function sendMessage() {

    const apiKey = document.getElementById("apiKey").value.trim();
    const input = document.getElementById("userMessage");
    const message = input.value.trim();
    const chat = document.getElementById("chatWindow");
    const button = document.getElementById("sendButton");

    if (apiKey === "") {
        alert("Please enter your Gemini API key.");
        return;
    }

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
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },

                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: "You are an educational C-17 aircraft chatbot. Answer using publicly available information only. Keep your response brief and beginner-friendly. Question: " + message
                        }]
                    }]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error("API error: " + response.status);
        }

        const reply = data.candidates?.[0]?.content?.parts
            ?.filter(part => !part.thought)
            .map(part => part.text || "")
            .join("\n") || "No response was received.";

        addMessage("AI: " + reply);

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
