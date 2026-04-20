import axios from 'axios';

// 1. Updated Base URL for Gemini
const API_KEY = import.meta.env.VITE_AI_API_KEY;
console.log("Key Check:", import.meta.env.VITE_AI_API_KEY ? "Key Found!" : "Key Missing!");
// Ensure there are no extra spaces or missing colons
const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
export const generateSummary = async (topic) => {
  if (!API_KEY) {
    throw new Error('Missing Gemini API Key. Please add VITE_AI_API_KEY to your .env file.');
  }

  try {
    // 2. Gemini expects the key as a query parameter (?key=...)
    const response = await axios.post(`${BASE_URL}?key=${API_KEY}`, {
      contents: [{
        parts: [{ 
          text: `You are an RPG-themed educational assistant. Give a brief, helpful summary for the topic: ${topic}` 
        }]
      }]
    });

    // 3. Updated data path for the response
    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Mage's Library Error:", error);
    throw error;
  }
};

export const generateQuestions = async (topic) => {
  if (!API_KEY) {
    throw new Error('Missing Gemini API Key. Please add VITE_AI_API_KEY to your .env file.');
  }

  try {
    const response = await axios.post(`${BASE_URL}?key=${API_KEY}`, {
      contents: [{
        parts: [{ 
          text: `You are a Quest Master. Generate 3 practice questions for the student on the topic: ${topic}. Do not provide the answers immediately.` 
        }]
      }]
    });

    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Quest Failed:", error);
    throw error;
  }
};