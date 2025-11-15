import React from "react"
import cx from "classnames"
import styles from "./styles/review-tooltip.module.css"

interface ReviewTooltipProps {
  visible: boolean
  top: number
  left: number
  message?: string
  suggestion?: string
  onClose?: () => void
}

export const ReviewTooltip = ({
  visible,
  top,
  left,
  message,
  suggestion,
  onClose
}: ReviewTooltipProps) => {
  if (!visible) return null

  return (
    <div
      className={styles.tooltip}
      style={{ top: `${top}px`, left: `${left}px` }}
      role="dialog"
      aria-live="polite"
    >
      <div className={styles.header}>
        <strong>问题</strong>
        <button className={styles.close} onClick={onClose} aria-label="close">×</button>
      </div>
      <div className={styles.content}>
        <div className={styles.message}>{message}</div>
        {suggestion && (
          <>
            <div className={styles.suggestionTitle}>建议</div>
            <pre className={styles.suggestion}>{suggestion}</pre>
          </>
        )}
      </div>
    </div>
  )
}

export default ReviewTooltip
