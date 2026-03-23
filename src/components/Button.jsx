import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-accent hover:bg-accent-dim text-white',
  secondary: 'bg-surface-light hover:bg-surface text-text border border-white/10',
  danger: 'bg-danger/20 hover:bg-danger/30 text-danger border border-danger/30',
}

export default function Button({ children, variant = 'primary', className = '', disabled, ...props }) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.02 }}
      className={`
        px-6 py-3.5 rounded-2xl font-semibold text-base
        transition-colors duration-200 cursor-pointer
        disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant]} ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  )
}
