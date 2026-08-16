const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI with API key from environment
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @desc    Generate professional resume summary using AI
// @route   POST /api/ai/summary
const generateSummary = async (req, res) => {
  try {
    const { role, skills, experience } = req.body;

    if (!role && !skills) {
      return res.status(400).json({ message: 'Please provide role or skills' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `Generate a short professional resume summary for a ${role || 'professional'} with these skills: ${skills || 'general skills'}. 
${experience ? `Experience level: ${experience}.` : ''}
Keep it 3-4 lines. Make it concise, professional, and beginner-friendly. Do not use bullet points. Return only the summary text.`;

    const result = await model.generateContent(prompt);
    const summary = result.response.text().trim();

    res.json({ summary });
  } catch (error) {
    console.error('AI Summary Error:', error.message);
    res.status(500).json({ message: 'Failed to generate summary. Check your Gemini API key.' });
  }
};

// @desc    Generate resume bullet points using AI
// @route   POST /api/ai/bullets
const generateBullets = async (req, res) => {
  try {
    const { details, type } = req.body;

    if (!details) {
      return res.status(400).json({ message: 'Please provide project/experience details' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const isProject = (type || '').toLowerCase().includes('project');

    const prompt = isProject
      ? `Generate 4 ATS-friendly resume bullet points for this software project using the details below.
${details}
Requirements:
- Start each bullet with a strong action verb.
- Focus on implementation, features, APIs, database, authentication, UI, and deployment where relevant.
- Mention the tech stack naturally.
- Use the date range only to infer recency/duration if relevant; do not print raw dates in the bullets.
- Do not include the GitHub URL or live link text directly in the bullets - they are context only, not content to quote.
- Keep each bullet under 22 words.
- Do not write a paragraph description.
- Do not invent fake metrics, companies, or users.
Return only the bullet points, one per line, without numbering or dashes.`
      : `Generate 3 strong resume bullet points for this ${type || 'project/experience'} using the details below.
${details}
Keep them concise, action-oriented, and beginner-friendly. Start each bullet with a strong action verb.
Use the location and dates only as context for scope/duration; do not print raw dates or location text in the bullets.
Return only the 3 bullet points, one per line, without numbering or dashes.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Split response into individual bullet points
    const bullets = text
      .split('\n')
      .map((line) => line.replace(/^[-•*\d.)\s]+/, '').trim())
      .filter((line) => line.length > 0);

    res.json({ bullets });
  } catch (error) {
    console.error('AI Bullets Error:', error.message);
    res.status(500).json({ message: 'Failed to generate bullet points. Check your Gemini API key.' });
  }
};

module.exports = { generateSummary, generateBullets };
