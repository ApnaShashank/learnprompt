const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');

dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please define the MONGODB_URI environment variable inside .env.local');
  process.exit(1);
}

// Minimal Schemas for Seeding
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
  model: { type: String, required: true, default: 'Gemini Pro' },
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  upvotes: { type: Number, default: 0 },
  forks: { type: Number, default: 0 },
  isDynamic: { type: Boolean, default: false },
  isPremium: { type: Boolean, default: false }
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Prompt = mongoose.models.Prompt || mongoose.model('Prompt', PromptSchema);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to DB');

    // Load extracted feed items
    const feedItemsRaw = JSON.parse(fs.readFileSync('feed_items.json', 'utf8'));

    // Find or create a system user
    let admin = await User.findOne({ email: 'bagobev742@paylaar.com' });
    if (!admin) {
      admin = await User.create({
        email: 'bagobev742@paylaar.com',
        name: 'LearnPrompt Official',
        role: 'admin'
      });
      console.log('Created system admin user');
    }

    // Clear existing public prompts
    const deleteResult = await Prompt.deleteMany({ visibility: 'public' });
    console.log(`Cleared ${deleteResult.deletedCount} existing public prompts`);

    // Helper to parse votes (e.g., "49.2k" -> 49200)
    const parseVotes = (voteStr) => {
      if (typeof voteStr !== 'string') return Number(voteStr) || 0;
      if (voteStr.endsWith('k')) {
        return Math.floor(parseFloat(voteStr.replace('k', '')) * 1000);
      }
      return parseInt(voteStr) || 0;
    };

    // Map and insert items
    for (const item of feedItemsRaw) {
      await Prompt.create({
        title: item.title,
        preview: item.preview,
        content: item.prompt,
        image: item.image,
        author: admin._id,
        tags: item.tags,
        upvotes: parseVotes(item.votes),
        forks: parseInt(item.forks) || 0,
        isDynamic: !!item.isDynamic,
        isPremium: !!item.isPremium,
        visibility: 'public',
        model: 'Gemini Pro' // Default model
      });
      console.log(`Inserted: ${item.title}`);
    }

    console.log('Seed completed successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
