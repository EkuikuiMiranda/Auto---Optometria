import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeTestResults(testData: any) {
  try {
    const prompt = `
      Você é um especialista em triagem visual assistido por IA. 
      Analise os seguintes dados de triagem de um usuário:
      
      Anamnese: ${JSON.stringify(testData.anamnesis)}
      Acuidade Visual: ${JSON.stringify(testData.acuity)}
      Testes de Comparação: ${JSON.stringify(testData.refraction)}
      
      Com base nesses dados, forneça:
      1. Uma breve análise dos padrões encontrados.
      2. Uma confirmação ou sugestão de condição visual (Miopia, Hipermetropia, Astigmatismo, Presbiopia ou Fadiga Visual).
      3. Um nível de confiabilidade estimado para a triagem.
      
      Importante: Inclua sempre um aviso legal dizendo que isso não é uma prescrição médica.
      Responda em JSON estruturado com os campos: "analysis", "suggestedCondition", "reliabilityScore", "disclaimer".
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    const text = response.text || "";
    
    // Attempt to parse JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return { 
      analysis: text, 
      suggestedCondition: "Indisponível", 
      reliabilityScore: 50, 
      disclaimer: "Este resultado não substitui consulta com optometrista." 
    };
  } catch (error) {
    console.error("Gemini AI Analysis Error:", error);
    return null;
  }
}
