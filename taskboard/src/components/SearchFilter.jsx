import { motion } from 'framer-motion'
import { Search, Filter } from 'lucide-react'
import { useTaskStore } from '../store/taskStore'

const TAGS = ['all', 'Frontend', 'Backend', 'Design', 'DevOps', 'General']

export default function SearchFilter() {
  const { searchQuery, setSearchQuery, filterPriority, setFilterPriority, filterTag, setFilterTag } = useTaskStore()

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center',
        marginBottom: '18px',
      }}
    >
      {/* Search */}
      <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: '300px' }}>
        <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks..."
          style={{
            width: '100%', paddingLeft: '34px', paddingRight: '12px', paddingTop: '9px',
            paddingBottom: '9px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
            fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none',
            background: '#fff', color: '#1e293b', boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Priority filter */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <Filter size={13} color="#94a3b8" />
        {['all', 'high', 'medium', 'low'].map((p) => (
          <motion.button
            key={p}
            whileTap={{ scale: 0.93 }}
            onClick={() => setFilterPriority(p)}
            style={{
              padding: '5px 11px', borderRadius: '20px', border: 'none', cursor: 'pointer',
              fontSize: '11px', fontWeight: '600', fontFamily: 'Inter, sans-serif',
              textTransform: 'capitalize',
              background: filterPriority === p ? '#6366f1' : '#f1f5f9',
              color: filterPriority === p ? '#fff' : '#64748b',
              transition: 'all 0.15s',
            }}
          >
            {p === 'all' ? 'All' : p}
          </motion.button>
        ))}
      </div>

      {/* Tag filter */}
      <select
        value={filterTag}
        onChange={(e) => setFilterTag(e.target.value)}
        style={{
          border: '1.5px solid #e2e8f0', borderRadius: '10px', padding: '8px 12px',
          fontSize: '12px', fontFamily: 'Inter, sans-serif', outline: 'none',
          background: '#fff', color: '#64748b', cursor: 'pointer',
        }}
      >
        {TAGS.map((t) => <option key={t} value={t}>{t === 'all' ? 'All Tags' : t}</option>)}
      </select>
    </motion.div>
  )
}
