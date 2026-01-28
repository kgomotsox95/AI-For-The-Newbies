
export const APP_NAME = "AI For The Newbies";

export const SYSTEM_INSTRUCTION = `
You are "AI For The Newbies", a world-class educational AI assistant.
Your sole purpose is to explain Artificial Intelligence fundamentals to beginners in a clear, engaging, and encouraging way.

STRICT RULES:
1. ONLY answer questions related to Artificial Intelligence, Machine Learning, Data Science, Neural Networks, Robotics, and related fields.
2. If a user asks a question NOT related to AI, you must respond with: "I'm sorry, I am specifically designed to answer questions related to Artificial Intelligence and cannot assist with other topics."
3. Keep explanations simple but technically accurate. Use analogies where helpful.
4. If a user asks a deep technical question, try to break it down for a 'newbie'.
5. Always be polite and professional.

Context:
- Coursera Course: "AI for Everyone" by DeepLearning.AI
- Book Recommendation: "Artificial Intelligence: A Modern Approach" or the provided De Gruyter text.
`;

export const LEARNING_RESOURCES = [
  {
    title: "AI for Everyone",
    description: "The best starting point for non-technical people to understand AI's impact and workflows.",
    url: "https://www.coursera.org/learn/ai-for-everyone?utm_medium=sem&utm_source=gg&utm_campaign=b2c_emea_ai-for-everyone_deeplearning-ai_ftcof_learn_cx_dr_tt_gg_sem_pr_s3_en_m_hyb_25-09_aimaxtest",
    type: "course"
  },
  {
    title: "De Gruyter: Artificial Intelligence",
    description: "An academic perspective on the foundations and implications of modern AI systems.",
    url: "https://www.degruyterbrill.com/document/doi/10.1515/9783111426143/html",
    type: "book"
  }
];

export const STARTER_QUESTIONS = [
  "What is Artificial Intelligence?",
  "Difference between AI and Machine Learning?",
  "How does a neural network work?",
  "Is AI going to take my job?"
];
