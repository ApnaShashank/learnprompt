import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IHistory extends Document {
  user: mongoose.Types.ObjectId;
  tool: 'enhancer' | 'analyzer' | 'lab' | 'clinic' | 'generator' | 'compare';
  input: string;
  output: string;
  metadata?: any;
  createdAt: Date;
}

const HistorySchema: Schema<IHistory> = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tool: {
      type: String,
      enum: ['enhancer', 'analyzer', 'lab', 'clinic', 'generator', 'compare'],
      required: true,
    },
    input: {
      type: String,
      required: true,
    },
    output: {
      type: String,
      required: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const History: Model<IHistory> = mongoose.models.History || mongoose.model<IHistory>('History', HistorySchema);

export default History;
