import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema({
  conversation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conversation',
    required: true,
  },
  sender: {
    type: String,
    enum: ['user', 'contact'],
    default: 'user',
  },
  text: {
    type: String,
    required: true,
    trim: true,
  },
}, { timestamps: true })

export default mongoose.model('Message', messageSchema)
