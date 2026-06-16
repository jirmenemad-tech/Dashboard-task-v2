import { useState } from 'react'
import { Droppable, Draggable } from '@hello-pangea/dnd'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import TaskCard from './TaskCard'
import AddTaskModal from './AddTaskModal'
import { useTaskStore } from '../store/taskStore'

export default function Column({ column }) {
  const [showModal, setShowModal] = useState(false)
  const { getFilteredTasks } = useTaskStore()
  const tasks = getFilteredTasks(column.id)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        style={{
          background: '#f8fafc',
          borderRadius: '16px',
          padding: '16px',
          minWidth: '280px',
          width: '280px',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          maxHeight: 'calc(100vh - 180px)',
          border: '1px solid #e2e8f0',
        }}
      >
        {/* Column header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: column.color }} />
            <h2 style={{
              margin: 0, fontSize: '14px', fontWeight: '700', color: '#1e293b',
              fontFamily: 'Inter, sans-serif', letterSpacing: '0.2px',
            }}>
              {column.title}
            </h2>
            <motion.span
              key={tasks.length}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              style={{
                fontSize: '11px', fontWeight: '700', background: column.color + '20',
                color: column.color, borderRadius: '20px', padding: '1px 7px',
              }}
            >
              {tasks.length}
            </motion.span>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, background: column.color + '20' }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowModal(true)}
            style={{
              background: '#fff', border: `1.5px solid ${column.color}40`, borderRadius: '8px',
              padding: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: column.color, transition: 'all 0.15s',
            }}
          >
            <Plus size={14} />
          </motion.button>
        </div>

        {/* Droppable area */}
        <Droppable droppableId={column.id}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              style={{
                flex: 1, overflowY: 'auto', minHeight: '80px',
                background: snapshot.isDraggingOver ? column.color + '08' : 'transparent',
                borderRadius: '10px', transition: 'background 0.2s',
                padding: '2px',
              }}
            >
              <AnimatePresence>
                {tasks.map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        style={{
                          ...provided.draggableProps.style,
                          opacity: snapshot.isDragging ? 0.85 : 1,
                          transform: snapshot.isDragging
                            ? `${provided.draggableProps.style?.transform} rotate(2deg)`
                            : provided.draggableProps.style?.transform,
                        }}
                      >
                        <TaskCard task={task} columnId={column.id} index={index} />
                      </div>
                    )}
                  </Draggable>
                ))}
              </AnimatePresence>
              {provided.placeholder}
              {tasks.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    textAlign: 'center', padding: '24px 12px', color: '#cbd5e1',
                    fontSize: '12px', fontStyle: 'italic',
                  }}
                >
                  Drop tasks here
                </motion.div>
              )}
            </div>
          )}
        </Droppable>
      </motion.div>

      <AnimatePresence>
        {showModal && <AddTaskModal columnId={column.id} onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </>
  )
}
