// import axios from "axios";

// export async function askAI(question) {
//   const response = await axios.post(
//     `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
//     {
//       contents: [{ parts: [{ text: question }] }]
//     }
//   );

//   return response.data.candidates[0].content.parts[0].text.split(" ")[0];
// }
import axios from "axios";

export async function askAI(question) {
  try {
    if (typeof question !== "string" || question.trim() === "") {
      return "Invalid";
    }

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: question }]
          }
        ]
      },
      { timeout: 5000 }
    );

    const text =
      response?.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) return "Unavailable";

    // single-word response
    return text.trim().split(/\s+/)[0];

  } catch (err) {
    // NEVER throw, NEVER crash
    return "Unavailable";
  }
}
