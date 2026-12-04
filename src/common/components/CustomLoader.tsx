import React from 'react'
import '@/styles/common/CustomLoader.css'
import type { CustomLoaderProps } from '@/common/constants'

const CustomLoader: React.FC<CustomLoaderProps> = ({
  isOpen = true,
  infoText = '',
}) => {
  if (!isOpen) return null

  return (
    <div className="loader-overlay">
      <div className="spinner" />
      {infoText ? <p>{infoText}</p> : null}
    </div>
  )
}

export default CustomLoader
