let chatOpen = false;
let responses = {};

async function loadResponses() {
    try {
        // Gunakan path relatif dari file HTML
        const res = await fetch('data/chatbot-responses.json');
        if (!res.ok) throw new Error('HTTP error: ' + res.status);
        responses = await res.json();
        console.log('Chatbot data loaded:', responses);
    } catch (err) {
        console.error('Gagal memuat data chatbot:', err);
    }
}

function openLiveChat() {
    document.getElementById('chat-window').classList.remove('hidden');
    chatOpen = true;
}

function closeLiveChat() {
    document.getElementById('chat-window').classList.add('hidden');
    chatOpen = false;
}

function handleKey(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();
    if (!message) return;

    addMessage('user', message);
    input.value = '';

    const reply = getResponse(message);
    setTimeout(() => addMessage('bot', reply), 500);
}

function addMessage(sender, text) {
    const chatBody = document.getElementById('chat-body');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('chat-message', sender);
    msgDiv.textContent = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function getResponse(message) {
    message = message.toLowerCase();

    // cari kecocokan dari data JSON
    for (let key in responses) {
        if (message.includes(key)) {
            return responses[key];
        }
    }
    return "Maaf, saya belum mengerti pertanyaan Anda 😅";
}

// Load data saat halaman siap
document.addEventListener('DOMContentLoaded', loadResponses);
