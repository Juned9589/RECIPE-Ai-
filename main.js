const apiKey = 'AIzaSyCjTVuXEfTf9tGfI9U_SBVBvM5yhzcHecM';

const chatBox = document.getElementById('chatBox');
const form = document.getElementById('chatForm');
const textarea = document.getElementById('Ingredients');

function appendMessage(sender, text, isTyping = false) {
  const msg = document.createElement('div');
  msg.className = sender === 'user'
    ? 'self-end bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3 rounded-2xl max-w-[75%] shadow-lg animate-fadeIn'
    : 'self-start bg-white/70 text-gray-800 px-4 py-3 rounded-2xl max-w-[75%] backdrop-blur-md shadow-md animate-fadeIn';

  if (isTyping) {
    msg.innerHTML = `
      <div class="typing-dots">
        <span></span><span></span><span></span>
      </div>
    `;
  } else {
    msg.innerText = text;
  }

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

async function generateContent(e) {
  e.preventDefault();
  const ingredients = textarea.value.trim();
  if (!ingredients) return;

  appendMessage('user', ingredients);
  const typingMsg = appendMessage('bot', '', true);

  try {
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: `I have the following ingredients: ${ingredients}. Suggest me some detailed Indian recipes with steps.` },
              ],
            },
          ],
        }),
      }
    );

    const data = await res.json();
    const botResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't find recipes.";
    
    typingMsg.remove();
    appendMessage('bot', botResponse);
  } catch (err) {
    typingMsg.remove();
    appendMessage('bot', '⚠️ Something went wrong. Try again.');
  }

  textarea.value = '';
}

form.addEventListener('submit', generateContent);
