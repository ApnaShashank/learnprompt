const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please define the MONGODB_URI environment variable inside .env.local');
  process.exit(1);
}

// Minimal Schemas for Seeding
const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
});

const PromptSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: String }],
  model: { type: String, required: true },
  visibility: { type: String, enum: ['public', 'private'], default: 'private' },
  upvotes: { type: Number, default: 0 },
  forks: { type: Number, default: 0 }
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Prompt = mongoose.models.Prompt || mongoose.model('Prompt', PromptSchema);

const prompts = [
  {
    title: "Ultra-Aesthetic Forest Editorial",
    content: `UltraUltra aesthetic ultra realistic cinematic portrait of a handsome young man standing alone inside a massive luxurious dark green forest environment surrounded entirely by giant blurred trees and deep cinematic atmospheric haze. captured from an extreme low angle long range full body camera shot creating dramatic luxury perspective and editorial depth...`,
    image: "https://ik.imagekit.io/DEMOPROJECT/695829583_17886755592510785_5521229719559946078_n.jpg",
    tags: ["Fashion", "Cinematic", "Forest"],
    upvotes: 4800,
    forks: 1540,
    model: "Stable Diffusion XL"
  },
  {
    title: "Emotional Growth Timeline: 2006 vs 2026",
    content: `Create a warm emotional timeline-style portrait using the uploaded face reference image. Keep the exact same facial identity, facial structure, hairstyle, skin tone, and realistic appearance of the uploaded person without changing the face. ...`,
    image: "https://ik.imagekit.io/DEMOPROJECT/33f374a9-367d-4f95-9eb2-08c08a2673ca.png?updatedAt=1778522443104",
    tags: ["Photography", "Nostalgic", "Portrait"],
    upvotes: 5200,
    forks: 2100,
    model: "Midjourney v6"
  },
  {
    title: "Kawaii Gen-Z Edit: Superbike & Chibis",
    content: `Create an ultra aesthetic Instagram-style edited portrait using the uploaded face reference image. Keep the exact same facial identity, hairstyle, skin tone, and realistic appearance without changing the face. ...`,
    image: "https://ik.imagekit.io/DEMOPROJECT/learnprompt/91c03f89-4cd8-4355-b12f-c5ce3a3157ec.png",
    tags: ["Instagram", "Kawaii", "Superbike"],
    upvotes: 6100,
    forks: 3200,
    model: "DALL-E 3"
  },
  {
    title: "Luxury Studio: Chocolate Trench & Beanbag",
    content: `Create an ultra realistic luxury studio fashion portrait using the uploaded face reference image. Preserve the exact same facial identity, hairstyle, facial structure, skin tone, and realistic appearance without changing the face. ...`,
    image: "https://ik.imagekit.io/DEMOPROJECT/learnprompt/48a9bbd7-1070-49df-a89c-4a699fd64ff6.jpg",
    tags: ["Fashion", "Studio", "Luxury"],
    upvotes: 7400,
    forks: 4100,
    model: "Stable Diffusion XL"
  },
  {
    title: "The Emotional Alchemist: 12-Expression Collage",
    content: `Create an ultra realistic cinematic collage portrait using the uploaded face reference image. Preserve the exact same facial identity, hairstyle, facial structure, skin tone, and realistic appearance in every version of the character without changing the face. ...`,
    image: "https://ik.imagekit.io/DEMOPROJECT/learnprompt/cffaa0e4-bcaa-4bfa-9976-eac70bed54a3.jpg",
    tags: ["Collage", "Emotional", "Cinematic"],
    upvotes: 8900,
    forks: 5600,
    model: "Midjourney v6"
  },
  {
    title: "Luxury Royal Portrait: European Palace",
    content: `Create an ultra realistic luxury royal portrait of a beautiful young woman sitting gracefully on an antique vintage sofa inside a grand European palace interior. ...`,
    image: "https://ik.imagekit.io/DEMOPROJECT/bcc2e6de-b0ce-489f-a16f-1b1367c02b02.png",
    tags: ["Royal", "Palace", "Satin"],
    upvotes: 9500,
    forks: 6200,
    model: "Flux.1"
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to DB');

    const admin = await User.findOne({ email: 'shashank8808108802@gmail.com' });
    if (!admin) {
      console.log('Admin user not found. Please register shashank8808108802@gmail.com first.');
      process.exit(1);
    }

    for (const p of prompts) {
      await Prompt.create({
        ...p,
        author: admin._id,
        visibility: 'public'
      });
      console.log(`Created prompt: ${p.title}`);
    }

    console.log('Seed completed successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
