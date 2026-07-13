const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const interviewReportSchema = {
  type: "object",
  properties: {
    matchScore: {
      type: "number",
      description:
        "Match score between the candidate and the job description (0-100)",
    },
    technicalQuestion: {
      type: "array",
      description: "Technical questions that can be asked in the interview",
      items: {
        type: "object",
        properties: {
          question: { type: "string", description: "The technical question" },
          intention: {
            type: "string",
            description: "The intention of interviewer behind asking this question",
          },
          answer: {
            type: "string",
            description: "How to answer this question",
          },
        },
        required: ["question", "intention", "answer"],
        additionalProperties: false,
      },
    },
    behavioralQuestion: {
      type: "array",
      description: "Behavioral questions that can be asked in the interview",
      items: {
        type: "object",
        properties: {
          question: { type: "string", description: "The behavioral question" },
          intention: {
            type: "string",
            description:
              "The intention of interviewer behind asking this question",
          },
          answer: {
            type: "string",
            description: "How to answer this question",
          },
        },
        required: ["question", "intention", "answer"],
        additionalProperties: false,
      },
    },
    skillGap: {
      type: "array",
      description: "Skill gaps identified in the candidate",
      items: {
        type: "object",
        properties: {
          skill: { type: "string", description: "The skill that is lacking" },
          severity: {
            type: "string",
            enum: ["low", "medium", "high"],
            description: "The severity of the skill gap",
          },
        },
        required: ["skill", "severity"],
        additionalProperties: false,
      },
    },
    preparationPlan: {
      type: "array",
      description: "7-day preparation plan for the interview",
      items: {
        type: "object",
        properties: {
          day: {
            type: "integer",
            description: "Day number 1-7, must be an integer not a string",
          },
          focus: {
            type: "string",
            description: "Main focus area for this day",
          },
          task: {
            type: "array",
            description: "List of specific tasks for this day",
            items: { type: "string" },
          },
        },
        required: ["day", "focus", "task"],
        additionalProperties: false,
      },
    },
    title: {
      type: "string",
      description: "Title of the job for which the interview report is generated",
    },
  },
  required: [
    "matchScore",
    "technicalQuestion",
    "behavioralQuestion",
    "skillGap",
    "preparationPlan",
    "title",
  ],
  additionalProperties: false,
};

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `You are an expert interview coach. Analyze the candidate's resume, self-description, and job description follows:

                        --- CANDIDATE RESUME ---
                        ${resume}

                        --- SELF DESCRIPTION ---
                        ${selfDescription}

                        --- JOB DESCRIPTION ---
                        ${jobDescription}`;

  const maxRetries = 3;
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await groq.chat.completions.create({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content:
              "You are an expert interview coach. Analyze resumes and job descriptions to generate structured interview preparation reports.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "interview_report",
            strict: true,
            schema: interviewReportSchema,
          },
        },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      console.log(JSON.stringify(result, null, 2));
      return result;
    } catch (error) {
      lastError = error;
      if (error.status === 503 || error.status === 400) {
        console.log(
          `Attempt ${attempt} failed (${error.status}). Retrying in ${attempt * 2}s...`,
        );
        await new Promise((res) => setTimeout(res, attempt * 2000));
      } else {
        throw error;
      }
    }
  }

  throw lastError;
}

module.exports = generateInterviewReport;
