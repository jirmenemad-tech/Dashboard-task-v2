import { motion } from 'framer-motion'
import { CheckCircle2, Clock, AlertTriangle, LayoutGrid } from 'lucide-react'
import { useTaskStore } from '../store/taskStore'

export default function StatsBar() {
  const { getTotalStats } = useTaskStore()
  const stats = getTotalStats()
  const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0

  const cards = [
    { icon: <LayoutGrid size={16} />, label: 'Total Tasks', value: stats.total, color: '#6366f1' },
    { icon: <Clock size={16} />, label: 'In Progress', value: stats.inProgress, color: '#f59e0b' },
    { icon: <AlertTriangle size={16} />, label: 'High Priority', value: stats.high, color: '#ef4444' },
    { icon: <CheckCircle2 size={16} />, label: 'Completed', value: stats.done, color: '#10b981' },
  ]

  return (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
      {cards.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          style={{
            background: '#fff', borderRadius: '14px', padding: '14px 18px',
            display: 'flex', alignItems: 'center', gap: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9',
            flex: '1 1 120px',
          }}
        >
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: c.color + '15', display: 'flex', alignItems: 'center',
            justifyContent: 'center', color: c.color, flexShrink: 0,
          }}>
            {c.icon}
          </div>
          <div>
            <div style={{ fontSize: '22px', fontWeight: '800', color: '#1e293b', fontFamily: 'Syne, sans-serif', lineHeight: 1 }}>
              {c.value}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '500', marginTop: '2px' }}>
              {c.label}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Progress bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          background: '#fff', borderRadius: '14px', padding: '14px 18px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9',
          flex: '2 1 200px', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '12px', fontWeight: '600', color: '#64748b' }}>Overall Progress</span>
          <span style={{ fontSize: '14px', fontWeight: '800', color: '#6366f1', fontFamily: 'Syne, sans-serif' }}>{pct}%</span>
        </div>
        <div style={{ background: '#f1f5f9', borderRadius: '99px', height: '8px', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #6366f1, #8b5cf6)', borderRadius: '99px' }}
          />
        </div>
      </motion.div>
    </div>
  )
}
