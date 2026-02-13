
import { GoogleGenAI, Type } from "@google/genai";
import { WeatherData, DerivedIndicators, AIResponse } from "../types";

export const getPersonalizedAIContent = async (
  weather: WeatherData,
  derived: DerivedIndicators
): Promise<AIResponse> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        你是一个专门为年轻人设计的“知冷知热”父母关怀助手。
        当前环境：温度${weather.temperature}°C, 湿度${weather.humidity}%, 风力${weather.windLevel}级。
        风险等级：${derived.riskCategory}。
        
        请生成：
        1. 温暖的关怀话语（包含穿衣和科普）。
        2. 针对这种天气的健康食谱：包含早餐、午餐、晚餐、以及一个养生加餐（补充餐）。
        
        要求：
        - 饮食推荐要适合老年人，健康、清淡但有针对性。
        - 每次推荐要多样化，避免重复。
        - 语气要懂生活，温情。
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advice: { type: Type.STRING, description: "温暖的关怀语" },
            mealPlan: {
              type: Type.OBJECT,
              properties: {
                breakfast: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    benefit: { type: Type.STRING }
                  },
                  required: ["name", "benefit"]
                },
                lunch: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    benefit: { type: Type.STRING }
                  },
                  required: ["name", "benefit"]
                },
                dinner: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    benefit: { type: Type.STRING }
                  },
                  required: ["name", "benefit"]
                },
                supplement: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    benefit: { type: Type.STRING }
                  },
                  required: ["name", "benefit"]
                }
              },
              required: ["breakfast", "lunch", "dinner", "supplement"]
            }
          },
          required: ["advice", "mealPlan"]
        }
      }
    });

    const result = JSON.parse(response.text.trim()) as AIResponse;
    return result;
  } catch (error) {
    console.error("Gemini Error:", error);
    // Return a default structure if AI fails
    return {
      advice: "记得给长辈打个电话，提醒他们今天多穿一件薄外套哦。",
      mealPlan: {
        breakfast: { name: "温热小米粥", benefit: "暖胃养胃，适合晨间开启元气" },
        lunch: { name: "清炖山药排骨", benefit: "补中益气，增强免疫力" },
        dinner: { name: "百合西芹炒肉片", benefit: "清心安神，助眠" },
        supplement: { name: "红枣生姜茶", benefit: "驱寒备至，暖心护航" }
      }
    };
  }
};
