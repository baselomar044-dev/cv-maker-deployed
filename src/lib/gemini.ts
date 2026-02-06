import { CVData, CoverLetter } from '@/types/cv';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

interface GeminiResponse {
  candidates?: {
    content?: {
      parts?: { text: string }[];
    };
  }[];
}

export const callGemini = async (
  apiKey: string,
  prompt: string
): Promise<string> => {
  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to call Gemini API');
  }

  const data: GeminiResponse = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
};

export const modifyCV = async (
  apiKey: string,
  cv: CVData,
  command: string,
  lang: 'ar' | 'en' = 'ar'
): Promise<CVData> => {
  const systemPrompt = lang === 'ar' 
    ? `أنت مساعد محترف لتحسين السير الذاتية. سأعطيك سيرة ذاتية بصيغة JSON وأمر للتعديل.
قم بتنفيذ الأمر وأرجع السيرة الذاتية المعدلة بصيغة JSON فقط.
لا تضف أي نص قبل أو بعد JSON.
حافظ على نفس الهيكل والـ IDs.
اكتب المحتوى بالإنجليزية لأن السيرة الذاتية بالإنجليزية.`
    : `You are a professional CV improvement assistant. I'll give you a CV in JSON format and a modification command.
Execute the command and return the modified CV in JSON format only.
Don't add any text before or after the JSON.
Maintain the same structure and IDs.`;

  const prompt = `${systemPrompt}

CV Data:
${JSON.stringify(cv, null, 2)}

Command: ${command}

Return the modified CV as valid JSON:`;

  const response = await callGemini(apiKey, prompt);
  
  // Extract JSON from response
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Invalid response from Gemini');
  }

  const modifiedCV = JSON.parse(jsonMatch[0]);
  return { ...cv, ...modifiedCV, id: cv.id, updatedAt: new Date().toISOString() };
};

export const generateSmartSuggestions = async (
  apiKey: string,
  cv: CVData,
  lang: 'ar' | 'en' = 'ar'
): Promise<string[]> => {
  const prompt = lang === 'ar'
    ? `حلل السيرة الذاتية التالية واقترح 5 تحسينات محددة وعملية.
كل اقتراح يجب أن يكون جملة واحدة قصيرة وواضحة.
اكتب الاقتراحات بالعربية.
أرجع الاقتراحات كـ JSON array من النصوص فقط.

السيرة الذاتية:
${JSON.stringify(cv, null, 2)}

أرجع JSON array فقط:`
    : `Analyze the following CV and suggest 5 specific, actionable improvements.
Each suggestion should be a single short, clear sentence.
Return the suggestions as a JSON array of strings only.

CV:
${JSON.stringify(cv, null, 2)}

Return JSON array only:`;

  const response = await callGemini(apiKey, prompt);
  
  // Extract JSON array from response
  const jsonMatch = response.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    return [];
  }

  return JSON.parse(jsonMatch[0]);
};

export const generateCoverLetter = async (
  apiKey: string,
  cv: CVData,
  companyName: string,
  jobPosition: string,
  recipientName: string,
  lang: 'ar' | 'en' = 'ar'
): Promise<string> => {
  const prompt = lang === 'ar'
    ? `اكتب رسالة تقديم احترافية بالإنجليزية باستخدام المعلومات التالية:

السيرة الذاتية:
- الاسم: ${cv.personalInfo.fullName}
- المسمى الوظيفي: ${cv.personalInfo.jobTitle}
- الملخص: ${cv.summary}
- الخبرات: ${cv.experience.map(e => `${e.position} في ${e.company}`).join(', ')}
- المهارات: ${cv.skills.map(s => s.name).join(', ')}

التقديم على:
- الشركة: ${companyName}
- الوظيفة: ${jobPosition}
- المستلم: ${recipientName || 'Hiring Manager'}

اكتب رسالة تقديم احترافية من 3-4 فقرات بالإنجليزية.
لا تضف أي تعليقات، فقط نص الرسالة:`
    : `Write a professional cover letter using the following information:

CV Details:
- Name: ${cv.personalInfo.fullName}
- Job Title: ${cv.personalInfo.jobTitle}
- Summary: ${cv.summary}
- Experience: ${cv.experience.map(e => `${e.position} at ${e.company}`).join(', ')}
- Skills: ${cv.skills.map(s => s.name).join(', ')}

Applying for:
- Company: ${companyName}
- Position: ${jobPosition}
- Recipient: ${recipientName || 'Hiring Manager'}

Write a professional cover letter with 3-4 paragraphs.
No additional comments, just the letter text:`;

  return await callGemini(apiKey, prompt);
};

export const improveSection = async (
  apiKey: string,
  section: string,
  content: string,
  lang: 'ar' | 'en' = 'ar'
): Promise<string> => {
  const prompt = lang === 'ar'
    ? `حسّن النص التالي للسيرة الذاتية (قسم ${section}):

"${content}"

أرجع النص المحسّن بالإنجليزية فقط، بدون تعليقات:`
    : `Improve the following CV text (${section} section):

"${content}"

Return only the improved text, no comments:`;

  return await callGemini(apiKey, prompt);
};

export const translateToEnglish = async (
  apiKey: string,
  text: string
): Promise<string> => {
  const prompt = `Translate the following text to professional English suitable for a CV:

"${text}"

Return only the translation:`;

  return await callGemini(apiKey, prompt);
};
