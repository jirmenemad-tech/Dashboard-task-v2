import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Edit3, Check, X, ChevronDown, ChevronUp } from 'lucide-react'
import { useTaskStore } from '../store/taskStore'

const priorityConfig = {
  high: { label: 'High', color: '#ef4444', bg: '#fef2f2' },
  medium: { label: 'Medium', color: '#f59e0b', bg: '#fffbeb' },
  low: { label: 'Low', color: '#10b981', bg: '#f0fdf4' },
}

const tagColors = {
  Frontend: '#6366f1',
  Backend: '#8b5cf6',
  Design: '#ec4899',
  DevOps: '#14b8a6',
  General: '#64748b',
}

export default function TaskCard({ task, columnId, index }) {
  const { deleteTask, updateTask } = useTaskStore()
  const [isEditing, setIsEditing] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDesc, setEditDesc] = useState(task.description)

  const prio = priorityConfig[task.priority] || priorityConfig.medium
  const tagColor = tagColors[task.tag] || tagColors.General

  const handleSave = () => {
    if (editTitle.trim()) {
      updateTask(columnId, task.id, { title: editTitle, description: editDesc })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(task.title)
    setEditDesc(task.description)
    setIsEditing(false)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      style={{
        background: '#fff',
        borderRadius: '12px',
        padding: '14px',
        marginBottom: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        border: '1px solid #f1f5f9',
        cursor: 'grab',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Priority accent bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
        background: prio.color, borderRadius: '12px 12px 0 0',
      }} />

      {isEditing ? (
        <div style={{ paddingTop: '4px' }}>
          <input
            autoFocus
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            style={{
              width: '100%', border: '1.5px solid #6366f1', borderRadius: '8px',
              padding: '6px 10px', fontSize: '14px', fontFamily: 'Inter, sans-serif',
              outline: 'none', marginBottom: '8px', boxSizing: 'border-box',
            }}
          />
          <textarea
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            rows={2}
            placeholder="Description..."
            style={{
              width: '100%', border: '1.5px solid #e2e8f0', borderRadius: '8px',
              padding: '6px 10px', fontSize: '12px', fontFamily: 'Inter, sans-serif',
              outline: 'none', resize: 'none', marginBottom: '10px', boxSizing: 'border-box',
            }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <motion.button whileTap={{ scale: 0.93 }} onClick={handleSave}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: '8px', padding: '6px 12px', fontSize: '12px', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
              <Check size={12} /> Save
            </motion.button>
            <motion.button whileTap={{ scale: 0.93 }} onClick={handleCancel}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: '8px', padding: '6px 12px', fontSize: '12px', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
              <X size={12} /> Cancel
            </motion.button>
          </div>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: '6px' }}>
            <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#1e293b', flex: 1, lineHeight: '1.4' }}>
              {task.title}
            </p>
            <div style={{ display: 'flex', gap: '4px', marginLeft: '8px', flexShrink: 0 }}>
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => setIsEditing(true)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px', color: '#94a3b8', borderRadius: '4px' }}>
                <Edit3 size={13} />
              </motion.button>
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => deleteTask(columnId, task.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px', color: '#94a3b8', borderRadius: '4px' }}>
                <Trash2 size={13} />
              </motion.button>
            </div>
          </div>

          {task.description && (
            <div>
              <AnimatePresence>
                {expanded && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ margin: '6px 0 0', fontSize: '12px', color: '#64748b', lineHeight: '1.5', overflow: 'hidden' }}
                  >
                    {task.description}
                  </motion.p>
                )}
              </AnimatePresence>
              <button onClick={() => setExpanded(!expanded)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px 0', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '2px', fontSize: '11px', marginTop: '4px' }}>
                {expanded ? <><ChevronUp size={11} /> Less</> : <><ChevronDown size={11} /> More</>}
              </button>
            </div>
          )}

          <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{
              fontSize: '10px', fontWeight: '600', padding: '2px 8px', borderRadius: '20px',
              background: prio.bg, color: prio.color, textTransform: 'uppercase', letterSpacing: '0.5px',
            }}>
              {prio.label}
            </span>
            <span style={{
              fontSize: '10px', fontWeight: '600', padding: '2px 8px', borderRadius: '20px',
              background: `${tagColor}18`, color: tagColor,
            }}>
              {task.tag}
            </span>
          </div>
        </>
      )}
    </motion.div>
  )
}
