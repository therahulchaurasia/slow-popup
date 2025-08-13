'use client'

import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { useState } from 'react'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 1 }, // container stays visible
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // gap between cards
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'ease' } },
}

export default function Example() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className='rounded-md px-2.5 py-1.5 text-sm font-semibold'
      >
        Open dialog
      </button>
      <h2 className='text-6xl'>Testing</h2>
      <Dialog open={isOpen} onClose={setIsOpen} className='relative z-10'>
        <DialogBackdrop
          transition
          className='fixed inset-0 backdrop-blur-lg transition-opacity data-closed:opacity-0 data-enter:duration-500 data-enter:ease-out data-leave:duration-200 data-leave:ease-in'
        />

        <div className='fixed inset-0 z-10 w-screen overflow-y-auto'>
          <div className='flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0'>
            <DialogPanel
              transition
              className='relative transform overflow-hidden rounded-lg px-4 pt-5 pb-4 text-left shadow-xl transition-all
             data-closed:translate-y-8 data-closed:opacity-0 bg-zinc-900
             data-enter:duration-500 data-enter:ease-out
             data-leave:duration-200 data-leave:ease-in
             sm:my-8 sm:w-full sm:max-w-2xl sm:p-6'
            >
              <div className='grid grid-cols-2 gap-4'>
                <motion.div
                  variants={containerVariants}
                  initial='hidden'
                  animate={isOpen ? 'visible' : 'hidden'}
                  className='grid grid-cols-2 gap-4'
                >
                  {fourGrid.map((item, idx) => (
                    <motion.div
                      key={idx}
                      variants={cardVariants}
                      className='flex flex-col gap-4 px-4 py-4 bg-zinc-800 rounded-lg w-full'
                    >
                      {/* <div className=''> */}
                      <h3 className='text-nowrap'>{item.title}</h3>
                      <p className='text-nowrap'>{item.description}</p>
                    </motion.div>
                    // </motion.div>
                  ))}
                </motion.div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  )
}

const fourGrid = [
  {
    title: 'Blog',
    description: 'Lees wat ik met de wereld deel',
  },
  {
    title: 'Blog',
    description: 'Lees wat ik met de wereld deel',
  },
  {
    title: 'Blog',
    description: 'Lees wat ik met de wereld deel',
  },
  {
    title: 'Blog',
    description: 'Lees wat ik met de wereld deel',
  },
]
