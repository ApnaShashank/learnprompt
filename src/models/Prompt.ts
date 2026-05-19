import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPrompt extends Omit<Document, 'model'> {
  title: string;
  description?: string;
  preview?: string;
  content: string;
  image?: string;
  author: mongoose.Types.ObjectId;
  tags: string[];
  model: string;
  visibility: 'public' | 'private';
  upvotes: number;
  forks: number;
  isDynamic?: boolean;
  isPremium?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PromptSchema: Schema<IPrompt> = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    preview: {
      type: String,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      trim: true,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tags: [{
      type: String,
      trim: true,
    }],
    model: {
      type: String,
      required: true,
    },
    visibility: {
      type: String,
      enum: ['public', 'private'],
      default: 'private',
    },
    upvotes: {
      type: Number,
      default: 0,
    },
    forks: {
      type: Number,
      default: 0,
    },
    isDynamic: {
      type: Boolean,
      default: false,
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Prompt: Model<IPrompt> = mongoose.models.Prompt || mongoose.model<IPrompt>('Prompt', PromptSchema);

export default Prompt;
