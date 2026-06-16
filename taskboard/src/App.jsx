import { DragDropContext } from '@hello-pangea/dnd'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { useTaskStore } from './store/taskStore'
import Column from './components/Column'
import StatsBar from './components/StatsBar'
import SearchFilter from './components/SearchFilter'

export default function App() {
  const { columns, columnOrder, moveTask } = useTaskStore()

  const onDragEnd = (result) => {
    const { source, destination } = result
    if (!destination) return
    if (source.droppableId === destination.droppableId && source.index === destination.index) return
    moveTask(source.droppableId, destination.droppableId, source.index, destination.index)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea08 0%, #764ba208 50%, #f093fb08 100%)',
      fontFamily: 'Inter, sans-serif',
    }}>
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: '#fff',
          borderBottom: '1px solid #f1f5f9',
          padding: '0 32px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 1px 12px rgba(0,0,0,0.06)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={16} color="#fff" fill="#fff" />
          </div>
          <span style={{ fontSize: '18px', fontWeight: '800', color: '#1e293b', fontFamily: 'Syne, sans-serif' }}>
            TaskFlow
          </span>
          <span style={{ fontSize: '11px', fontWeight: '600', background: '#6366f115', color: '#6366f1', borderRadius: '20px', padding: '2px 8px' }}>
            AI Dashboard
          </span>
        </div>
        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </div>
      </motion.header>

      {/* Main content */}
      <main style={{ padding: '28px 32px', maxWidth: '1400px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{ marginBottom: '20px' }}
        >
          <h1 style={{ margin: '0 0 4px', fontSize: '26px', fontWeight: '800', color: '#1e293b', fontFamily: 'Syne, sans-serif' }}>
            Project Board
          </h1>
          <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>
            Drag tasks between columns to update their status
          </p>
        </motion.div>

        <StatsBar />
        <SearchFilter />

        {/* Board */}
        <DragDropContext onDragEnd={onDragEnd}>
          <div style={{
            display: 'flex',
            gap: '16px',
            overflowX: 'auto',
            paddingBottom: '20px',
            alignItems: 'flex-start',
          }}>
            {columnOrder.map((colId) => (
              <Column key={colId} column={columns[colId]} />
            ))}
          </div>
        </DragDropContext>
      </main>
    </div>
  )
}
