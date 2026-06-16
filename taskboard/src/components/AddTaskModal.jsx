import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus } from 'lucide-react'
import { useTaskStore } from '../store/taskStore'

const TAGS = ['Frontend', 'Backend', 'Design', 'DevOps', 'General']

export default function AddTaskModal({ columnId, onClose }) {
  const { addTask } = useTaskStore()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [tag, setTag] = useState('General')

  const handleSubmit = () => {
    if (!title.trim()) return
    addTask(columnId, { title, description, priority, tag })
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)',
          backdropFilter: 'blur(4px)', zIndex: 100, display: 'flex',
          alignItems: 'center', justifyContent: 'center', padding: '20px',
        }}
      >
        <motion.div
          initial={{ scale: 0.88, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.88, y: 30, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: '#fff', borderRadius: '20px', padding: '28px',
            width: '100%', maxWidth: '420px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.18)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#1e293b', fontFamily: 'Syne, sans-serif' }}>
              Add New Task
            </h3>
            <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer', display: 'flex' }}>
              <X size={16} color="#64748b" />
            </button>
          </div>

          <label style={labelStyle}>Task Title *</label>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="What needs to be done?"
            style={inputStyle}
          />

          <label style={labelStyle}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Add details..."
            style={{ ...inputStyle, resize: 'none' }}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)} style={inputStyle}>
                <option value="high">🔴 High</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🟢 Low</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Tag</label>
              <select value={tag} onChange={(e) => setTag(e.target.value)} style={inputStyle}>
                {TAGS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '22px' }}>
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ background: '#4f46e5' }}
              onClick={handleSubmit}
              style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '6px', background: '#6366f1', color: '#fff', border: 'none',
                borderRadius: '12px', padding: '12px', fontSize: '14px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'background 0.15s',
              }}
            >
              <Plus size={16} /> Add Task
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              style={{
                padding: '12px 18px', background: '#f1f5f9', color: '#64748b',
                border: 'none', borderRadius: '12px', fontSize: '14px', cursor: 'pointer',
                fontFamily: 'Inter, sans-serif', fontWeight: '500',
              }}
            >
              Cancel
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

const labelStyle = {
  display: 'block', fontSize: '12px', fontWeight: '600', color: '#64748b',
  marginBottom: '6px', marginTop: '14px', textTransform: 'uppercase', letterSpacing: '0.5px',
}

const inputStyle = {
  width: '100%', border: '1.5px solid #e2e8f0', borderRadius: '10px',
  padding: '10px 12px', fontSize: '14px', fontFamily: 'Inter, sans-serif',
  outline: 'none', boxSizing: 'border-box', color: '#1e293b', background: '#f8fafc',
}
