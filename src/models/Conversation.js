import mongoose from 'mongoose'

const conversationSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  contact: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contact',
    required: true,
  },
  title: {
    type: String,
    trim: true,
  },
}, { timestamps: true })

conversationSchema.index({ owner: 1, contact: 1 }, { unique: true })

export default mongoose.model('Conversation', conversationSchema)
