import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  avatarColor: {
    type: String,
    default: '#00a884',
  },
}, { timestamps: true })

contactSchema.index({ owner: 1, phone: 1 }, { unique: true })

export default mongoose.model('Contact', contactSchema)
