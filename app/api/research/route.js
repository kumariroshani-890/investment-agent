import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import axios from "axios";

export async function POST(req) {
  try {
    const { company } = await req.json();

    if (!company) {
      return Response.json(
        { success: false, error: "Company name is required." },
        { status: 400 }
      );
    }

    // Search with Serper
    const searchResponse = await axios.post(
      "https://google.serper.dev/search",
      {
        q: `${company} latest news financial performance competitors risks future growth`,
        num: 5,
      },
      {
        headers: {
          "X-API-KEY": process.env.SERPER_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    const searchResults = (searchResponse.data.organic || [])
      .map(
        (item) => `
Title: ${item.title}
Snippet: ${item.snippet}
URL: ${item.link}
`
      )
      .join("\n");

    const model = new ChatGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY,
      model: "gemini-2.5-flash",
      temperature: 0.3,
    });

    const prompt = `
You are a professional investment analyst.

Research this company:

${company}

Web Search Results:

${searchResults}

Write the report in exactly this format:

## 🏢 Company Overview

## 📊 Financial Health

## 🚀 Growth Catalysts

- Point 1
- Point 2

## ⚠️ Key Risks

- Point 1
- Point 2

## 🏆 Competitive Position

## 📰 Recent Developments

## 🎯 Investment Verdict

Decision: BUY / HOLD / PASS

Confidence: X/10

12-Month Outlook: Bullish / Neutral / Bearish

Reasoning:
`;

    const response = await model.invoke(prompt);

    return Response.json({
      success: true,
      company,
      analysis: response.content,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}