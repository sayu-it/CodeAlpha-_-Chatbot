// FAQs about IT industry
const faqs = [
  { question: "what is artificial intelligence", answer: "Artificial Intelligence (AI) is the simulation of human intelligence in machines that are programmed to think and learn." },
  { question: "what is machine learning", answer: "Machine Learning is a subset of AI that enables systems to learn from data and improve performance without being explicitly programmed." },
  { question: "what is cloud computing", answer: "Cloud computing delivers computing services like storage, servers, and databases over the internet, allowing scalability and flexibility." },
  { question: "what is cybersecurity", answer: "Cybersecurity refers to protecting computer systems and networks from digital attacks or unauthorized access." },
  { question: "what is data science", answer: "Data Science is the study of data using scientific methods, algorithms, and systems to extract knowledge and insights." },
  { question: "what is the internet of things", answer: "IoT (Internet of Things) connects physical devices to the internet, enabling them to collect and exchange data." }
];

// 🧠 Function: Clean and tokenize text
function preprocess(text) {
  return text.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ");
}

// 🧮 Function: Calculate cosine similarity between two texts
function cosineSimilarity(text1, text2) {
  const words1 = preprocess(text1);
  const words2 = preprocess(text2);
  const allWords = Array.from(new Set([...words1, ...words2]));
  const v1 = allWords.map(word => words1.filter(w => w === word).length);
  const v2 = allWords.map(word => words2.filter(w => w === word).length);

  const dotProduct = v1.reduce((sum, val, i) => sum + val * v2[i], 0);
  const magnitude1 = Math.sqrt(v1.reduce((sum, val) => sum + val * val, 0));
  const magnitude2 = Math.sqrt(v2.reduce((sum, val) => sum + val * val, 0));

  return magnitude1 && magnitude2 ? dotProduct / (magnitude1 * magnitude2) : 0;
}

// 💬 Function: Find best answer
function findBestAnswer(userQuestion) {
  let bestMatch = { similarity: 0, answer: "Sorry, I don’t know the answer to that." };

  faqs.forEach(faq => {
    const sim = cosineSimilarity(userQuestion, faq.question);
    if (sim > bestMatch.similarity) {
      bestMatch = { similarity: sim, answer: faq.answer };
    }
  });

  return bestMatch.answer;
}

// 🗨️ Chat UI interaction
document.getElementById("send-btn").addEventListener("click", () => {
  const userInput = document.getElementById("user-input");
  const question = userInput.value.trim();
  if (question === "") return;

  const chatBox = document.getElementById("chat-box");

  // Display user message
  const userMsg = document.createElement("div");
  userMsg.classList.add("user-message");
  userMsg.textContent = question;
  chatBox.appendChild(userMsg);

  // Display bot response
  const answer = findBestAnswer(question);
  const botMsg = document.createElement("div");
  botMsg.classList.add("bot-message");
  botMsg.textContent = answer;
  chatBox.appendChild(botMsg);

  userInput.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
});
