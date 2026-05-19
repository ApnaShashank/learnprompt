const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please define the MONGODB_URI environment variable inside .env.local');
  process.exit(1);
}

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
});

const PromptSchema = new mongoose.Schema({
  title: { type: String, required: true },
  preview: { type: String },
  content: { type: String, required: true },
  image: { type: String },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: String }],
  model: { type: String, required: true, default: 'GPT-4o' },
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  upvotes: { type: Number, default: 0 },
  forks: { type: Number, default: 0 },
  isDynamic: { type: Boolean, default: false },
  isPremium: { type: Boolean, default: false }
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Prompt = mongoose.models.Prompt || mongoose.model('Prompt', PromptSchema);

const newPrompts = [
  // 1. Digital Business Prompts
  {
    title: "Zero to One Business Idea",
    preview: "Suggest 5 online business ideas you can start with no money and basic internet access.",
    content: "Suggest 5 online business ideas I can start with no money and basic internet access.",
    tags: ["Other", "Marketing"],
    model: "GPT-4o"
  },
  {
    title: "Audience Building Blueprint",
    preview: "Grow a targeted audience from scratch in 90 days without running ads.",
    content: "How can I grow a targeted audience from scratch in 90 days without running ads?",
    tags: ["Marketing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Niche Finder",
    preview: "Find a profitable niche based on your interests and market demand.",
    content: "Help me find a profitable niche based on my interests and market demand.",
    tags: ["Marketing", "Analytics"],
    model: "GPT-4o"
  },
  {
    title: "Skill Up & Sell",
    preview: "High-demand skills you can learn in 30 days and start monetizing online.",
    content: "What high-demand skill can I learn in 30 days and start monetizing online?",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Mini Digital Product Generator",
    preview: "5 mini digital products you can create in 1 week to start earning online.",
    content: "Give me 5 mini digital products I can create in 1 week to start earning online.",
    tags: ["Other", "Marketing"],
    model: "GPT-4o"
  },
  {
    title: "One-Person Business Plan",
    preview: "Simple 30-day plan for a one-person online business running from home.",
    content: "Create a simple 30-day plan for a one-person online business that runs from home.",
    tags: ["Other", "Marketing"],
    model: "GPT-4o"
  },
  {
    title: "Service to Product Pivot",
    preview: "Turn a service you offer (like writing or coaching) into a scalable digital product.",
    content: "How can I turn a service I offer (like writing or coaching) into a digital product?",
    tags: ["Other", "Writing"],
    model: "GPT-4o"
  },
  {
    title: "Recurring Income Architect",
    preview: "Strategies to build recurring income streams with digital content or memberships.",
    content: "Give me strategies to build recurring income streams with digital content or memberships.",
    tags: ["Marketing", "Other"],
    model: "GPT-4o"
  },

  // 2. Daily Work Automation Prompts
  {
    title: "Turn Messy Info Into Clean Output",
    preview: "Clean, structure, and format raw noisy information into a clear summary with bullets.",
    content: "Here is raw information. Clean it, structure it, and format it into a clear summary with bullets. Remove noise. Output only the final version.\n\n[Paste content]",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Auto-Draft Replies",
    preview: "Write a short, polite, and clear reply covering all points of a message.",
    content: "I am sharing a message. Write a short reply that is polite, clear, and covers all points.\n\n[Paste message]",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Convert Meeting Notes Into Tasks",
    preview: "Turn meeting minutes and notes into clean action items with owners, deadlines, and dependencies.",
    content: "Turn these notes into action items. Add owners, deadlines, and dependencies.\n\n[Paste notes]",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Create Ready-To-Send Emails",
    preview: "Write a complete email for any given situation, kept short and direct.",
    content: "Write a complete email for this situation. Keep it short and direct.\nContext, goal, tone: [describe]",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Auto-Generate Reports",
    preview: "Create a full report about a topic, including key insights, trends, examples, and recommendations.",
    content: "I need a full report about [topic]. Include key insights, trends, examples, and recommendations. Use bullets and short sentences.",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Turn Long Text Into Slides",
    preview: "Convert long texts into a slide-wise outline for presentations with titles and bullets.",
    content: "Convert this long text into a slide-wise outline for a presentation.\nBreak into sections. Add titles and bullet points only.\n\n[Paste text]",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Build Templates",
    preview: "Create reusable templates with variables for future tasks.",
    content: "Create a reusable template for [task]. Include variables I can change for future use.",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Summarize PDFs Instantly",
    preview: "Extract main points, deadlines, decisions, and risks from a PDF document.",
    content: "Summarize this PDF. Extract main points, deadlines, decisions, and risks.\n\n[Upload PDF]",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Batch Content Creation",
    preview: "Create 20 short content ideas with titles and one-line angles for any topic.",
    content: "Create 20 short content ideas for [topic]. Each idea must have a title and one-line angle.",
    tags: ["Marketing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Task Breakdown",
    preview: "Break any complex task into simple and executable steps.",
    content: "Break this task into clear steps. Make each step simple and executable.\n\n[Describe task]",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Convert Data to Insights",
    preview: "Extract 5 key insights and 3 action items from a data summary.",
    content: "Here is my data summary. Give me 5 key insights and 3 actions.\n\n[Paste data]",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Weekly Planner",
    preview: "Plan your week with daily goals, priorities (High, Medium, Low), and buffers.",
    content: "Plan my week. Break down tasks into daily goals. Add priority labels: High, Medium, Low. Include buffers.",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Document Writer",
    preview: "Write a detailed document with bullets, examples, and steps with short sentences.",
    content: "Write a detailed document about [topic]. Add bullets, examples, and steps. Keep sentences short.",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Code Helper",
    preview: "Fix errors, improve performance, and explain changes for any given code.",
    content: "I have this code. Fix errors, improve performance, and explain the changes.\n\n[Paste code]",
    tags: ["Coding", "Other"],
    model: "GPT-4o"
  },
  {
    title: "SOP Builder",
    preview: "Write step-by-step SOPs including triggers, steps, tools, checks, and expected outcomes.",
    content: "Write a step-by-step SOP for [process]. Include triggers, steps, tools, checks, and expected outcome.",
    tags: ["Analytics", "Other"],
    model: "GPT-4o"
  },

  // 3. Personal Branding Prompts
  {
    title: "LinkedIn Profile Audit",
    preview: "Get detailed positioning feedback on who you serve and headline clarity.",
    content: "Here is my LinkedIn profile. Give me detailed feedback on: (a) who I appear to serve, (b) whether my value is clear in the headline and about section, (c) what a confused visitor might think I do, and (d) 3 ways I can tighten my positioning without sounding salesy or robotic.",
    tags: ["Marketing", "Writing"],
    model: "GPT-4o"
  },
  {
    title: "Content Calendar Creation",
    preview: "Draft a 4-week LinkedIn content calendar including emotional, authority, and engagement posts.",
    content: "I want a 4-week LinkedIn content calendar for a [creator/founder/service provider/job seeker] building a personal brand. Each week should include 2 emotional/story-driven posts, 1 authority post, and 1 audience engagement post. Add prompts, not finished posts. I want to write in my own voice.",
    tags: ["Marketing", "Writing"],
    model: "GPT-4o"
  },
  {
    title: "Niche & Audience Clarity",
    preview: "10 high-level questions to define your niche and unique positioning statement.",
    content: "Ask me 10 high-level questions that will force me to define my niche, clarify my audience, and articulate what makes my perspective unique without relying on buzzwords like ‘authentic’ or ‘value-driven.’ Then summarize the answers into one clear positioning statement.",
    tags: ["Marketing", "Writing"],
    model: "GPT-4o"
  },
  {
    title: "Thought Structure for Posts",
    preview: "Turn a messy brain dump into a structured outline (hook -> context -> insight -> CTA).",
    content: "Here’s a messy brain dump for a LinkedIn post. Help me turn this into a structured outline: hook → context → insight → relatable example → CTA. Do NOT write the post. Just help me make my point more clear and tight.",
    tags: ["Marketing", "Writing"],
    model: "GPT-4o"
  },
  {
    title: "Content Performance Analysis",
    preview: "Analyze 5 posts to find the strongest hook, credibility, and emotional resonance.",
    content: "Here are 5 LinkedIn posts I’ve written. Analyze each and tell me (a) which had the strongest hook, (b) which one built the most credibility, (c) which one lacked emotional resonance, and (d) how I can combine the strengths into future posts.",
    tags: ["Marketing", "Writing"],
    model: "GPT-4o"
  },
  {
    title: "Personal Story Reframing",
    preview: "Find the universal business/life lesson in your personal story without sounding salesy.",
    content: "Here’s a personal story I want to tell, but I’m not sure how to make it valuable for others. Help me find the universal insight, a business/life lesson angle, and one way to tie it back to what I do without making it a pitch.",
    tags: ["Marketing", "Writing"],
    model: "GPT-4o"
  },
  {
    title: "Lead Magnet Development",
    preview: "Suggest 3 high-value, fast-to-build lead magnets to solve audience pain points.",
    content: "Based on my brand and audience (here’s who I serve), suggest 3 lead magnet ideas that: (a) solve a real pain point fast, (b) position me as someone who ‘gets it,’ and (c) are easy to build without spending weeks designing.",
    tags: ["Marketing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Positioning Audit",
    preview: "Analyze recent posts and offers to check if you are attracting the right audience.",
    content: "I feel like my content is attracting the wrong kind of audience. Based on this list of recent posts and offers, analyze: (a) who I’m really speaking to, (b) what my positioning implies about me, and (c) how I can course-correct subtly, without confusing people who already follow me.",
    tags: ["Marketing", "Writing"],
    model: "GPT-4o"
  },

  // 4. Career Growth Prompts
  {
    title: "Role Mapping",
    preview: "Map 3 realistic career paths for the next 5 years with salary benchmarks.",
    content: "Based on my current job as [title] and my skills [list], map 3 realistic career paths for the next 5 years with salary ranges.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Skill Gap Analysis",
    preview: "Compare your dream job description against current skills and highlight gaps.",
    content: "Here’s my dream job description: [paste]. Compare it with my current skills and highlight the top gaps to close in 6 months.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Promotion Blueprint",
    preview: "90-day action plan to position yourself for a promotion to your next role.",
    content: "Draft a 90-day action plan to position me for promotion to [next role] at my current company.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Career Pivot Guide",
    preview: "Suggest transferable skills and quick certifications to switch industries.",
    content: "I want to move from [industry A] to [industry B]. Suggest transferable skills, quick certifications, and networking steps.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Learning Roadmap Builder",
    preview: "12-week customized learning plan to master any technology or skill.",
    content: "Design a 12-week learning plan to master [specific skill/technology] including free and paid resources.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Daily Micro-Learning Planner",
    preview: "30-day learning calendar with 20-minute daily tasks to improve skills.",
    content: "Create a 30-day micro-learning calendar with 20-minute daily tasks to improve my [skill] proficiency.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Certification Finder",
    preview: "List industry-recognized credentials that boost professional credibility.",
    content: "List industry-recognized certifications that will boost my credibility as a [role].",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "LinkedIn Headline & Summary Glow-Up",
    preview: "Rewrite profile headline and bio to attract recruiters and highlight value.",
    content: "Rewrite my LinkedIn headline and summary to highlight my expertise in [field] and attract recruiters.",
    tags: ["Education", "Marketing"],
    model: "GPT-4o"
  },
  {
    title: "30-Second Elevator Pitch",
    preview: "Draft a powerful, concise pitch explaining your skills and value.",
    content: "Craft a 30-second personal pitch that explains my value and unique skills to potential employers.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Informational Interview Outreach Script",
    preview: "Polite outreach templates for requesting coffee chats with senior professionals.",
    content: "Write a friendly outreach message to request an informational interview with a senior professional in [industry].",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "LinkedIn Content Strategy",
    preview: "4 weeks of thought leadership posts planned to showcase expertise.",
    content: "Plan 4 weeks of LinkedIn posts to position me as a thought leader in [topic].",
    tags: ["Education", "Marketing"],
    model: "GPT-4o"
  },
  {
    title: "Quarterly Performance Prep",
    preview: "Summarize key accomplishments into bullet points for management review.",
    content: "Summarize my key achievements from these notes [paste] into bullet points for my manager’s review.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Time Blocking Mastery",
    preview: "Schedule planning to free 5+ extra hours each week using time blocks.",
    content: "I have these recurring tasks [list]. Suggest a time-blocking schedule to free 5 extra hours each week.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "SMART Goals Planner",
    preview: "Convert annual objectives into measurable high-impact SMART goals.",
    content: "Turn my annual objectives [paste] into SMART goals with measurable outcomes.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Salary Benchmarking Assistant",
    preview: "Research local market salaries for any role with matching experience.",
    content: "Research and summarize salary benchmarks for a [role] in [location] with 5 years’ experience.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Salary Negotiation Script",
    preview: "Professional scripts to negotiate offers with confidence.",
    content: "Create a professional salary negotiation script when I receive a job offer for [position] at [company].",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Salary Review Request Email",
    preview: "Draft raise requests highlighting accomplishments and market data.",
    content: "Draft an email to my manager requesting a salary review, highlighting my achievements and market data.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "New Team Lead 90-Day Action Pack",
    preview: "Actions to take in your first 90 days as manager to build trust and deliver results.",
    content: "Outline the first 90 days of actions for a new team lead to earn trust and deliver results.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Conflict Resolution Assistant",
    preview: "Resolve professional conflicts with team members while minimizing tension.",
    content: "Give me a step-by-step approach to resolve a conflict between two team members with minimal tension.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Mentorship Match outreach strategy",
    preview: "Strategies to approach and secure mentors who align with your goals.",
    content: "Suggest strategies to find and approach a mentor in [field] who aligns with my career goals.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Executive Presence Habit Builder",
    preview: "Communication habits to project authority and confidence in meetings.",
    content: "Provide daily habits and communication tips to strengthen executive presence and inspire confidence in meetings.",
    tags: ["Education", "Other"],
    model: "GPT-4o"
  },

  // 5. Book Reading & Retention
  {
    title: "Act as a Reading Mentor",
    preview: "Extract valuable lessons, frameworks, actionable ideas, and mindset shifts from books.",
    content: "Act as a reading mentor and help me extract the most valuable insights from the book [BOOK NAME].\n\nHere is how I want you to guide me:\n\n1️⃣ Ask me why I am reading this book (Skill development, Career growth, Personal improvement).\n2️⃣ Give a quick overview of the book (Main theme, Key ideas, Why it matters).\n3️⃣ Break the book into its most important concepts (Core lessons, Important frameworks, Practical principles).\n4️⃣ For each concept: Explain it simply, Give a real-life example, Suggest how I can apply it.\n5️⃣ Ask me reflective questions (What did I understand? What surprised me? How can I use this idea?).\n6️⃣ Summarize the book into: 10 key insights, 5 actionable ideas, 3 mindset shifts.\n7️⃣ End with practical implementation: One habit to start, One behavior to stop, One experiment to try this week.",
    tags: ["Education"],
    model: "GPT-4o"
  },

  // 6. Earn Money Online
  {
    title: "Act as an Online Income Strategist",
    preview: "Find practical ways to earn money online based on your skills, experience, and timeline.",
    content: "Act as an online income strategist and help me find practical ways to earn money online based on my skills.\n\nHere is how I want you to help me:\n\n1️⃣ Ask me about my skills, experience, and interests.\n2️⃣ Ask how much time I can invest daily or weekly.\n3️⃣ Suggest 3–5 realistic online income options for me (Freelancing, Remote jobs, Digital products, Content creation, Services).\n4️⃣ For each option: How it works, How beginners start, Expected earning potential, Skills required.\n5️⃣ Recommend the best option based on my situation (Fastest to start, Long-term growth potential).\n6️⃣ Give a step-by-step action plan (First step today, First client or earning strategy, Tools or platforms to use).\n7️⃣ Show common mistakes beginners make and how to avoid them.",
    tags: ["Other", "Education"],
    model: "GPT-4o"
  },

  // 7. Email Writing Prompts
  {
    title: "Professional Email Writer",
    preview: "Rewrite emails to make them professional, clear, concise, and polite while preserving intent.",
    content: "Act as a first-class communications specialist. Rewrite this email to make it professional, clear, concise, and polite while preserving my original intent. Improve the tone, structure, grammar, and overall flow of the text. My email: [Paste the email].",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "The Perfect Cold Email",
    preview: "Write a short, persuasive, and highly impactful cold email.",
    content: "Write a short, persuasive, and highly impactful cold email for this purpose: [Write the purpose]. Include a strong opening that grabs attention, a clear value proposition, credibility, and a simple call to action (CTA). Make it feel natural, confident, and not like a direct sales pitch.",
    tags: ["Writing", "Marketing"],
    model: "GPT-4o"
  },
  {
    title: "Companies' Official Response",
    preview: "Write a respectful, professional reply that addresses each point and strengthens trust.",
    content: "Write a professional reply to this email I received: [Paste the email]. Keep the tone respectful, reply to each point clearly, and write a response that strengthens trust and communication.",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "The Apology Email",
    preview: "Write a sincere apology email in a mature tone taking responsibility.",
    content: "Write a sincere apology email in a mature tone for this situation: [describe the situation]. Take responsibility, express your genuine understanding, suggest a step to correct the mistake, and offer a positive way to move forward.",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "The Follow-up That Gets a Reply",
    preview: "Polite reminder email that is respectful, clear, and includes a response-triggering CTA.",
    content: "Write a polite and effective follow-up email in which you remind [write the person's name] about [write the topic]. Make it respectful, not pushy, and clear. And include a simple request (CTA) that encourages a response.",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "Email Simplification",
    preview: "Shorten and clarify email text while preserving professionalism.",
    content: "Rewrite my email to make it shorter, clearer, and easier to understand while maintaining professionalism and respect. Remove unnecessary words but increase the impact's strength. The email: [Paste the text].",
    tags: ["Writing", "Other"],
    model: "GPT-4o"
  },
  {
    title: "The Perfect Sales Email",
    preview: "High-converting sales email with a strong hook, emotional benefits, and CTA.",
    content: "Write a high-converting sales email for my product/service: [Describe the product]. Make sure it has a strong opening that grabs attention, emotional benefits, social proof, a clear explanation, and a powerful call to action (CTA). And keep it in a conversational style that focuses on value, not a pushy one.",
    tags: ["Writing", "Marketing"],
    model: "GPT-4o"
  }
];

async function seedNewPrompts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to Database successfully');

    // Get an admin/system user to assign as author
    let systemUser = await User.findOne({ role: 'admin' });
    if (!systemUser) {
      systemUser = await User.findOne();
    }
    if (!systemUser) {
      // Fallback create system user
      systemUser = await User.create({
        email: 'system@learnprompt.com',
        name: 'LearnPrompt Team',
        role: 'admin'
      });
      console.log('Created system administrator account');
    }

    console.log(`Using Author: ${systemUser.name} (${systemUser._id})`);

    // Insert prompts
    let count = 0;
    for (const p of newPrompts) {
      // Avoid duplicate titles
      const exists = await Prompt.findOne({ title: p.title });
      if (exists) {
        console.log(`Skipped existing: ${p.title}`);
        continue;
      }
      
      await Prompt.create({
        ...p,
        author: systemUser._id,
        upvotes: 0,
        forks: 0,
        visibility: 'public'
      });
      console.log(`Created: ${p.title}`);
      count++;
    }

    console.log(`Successfully added ${count} new curated prompts into Database.`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seedNewPrompts();
