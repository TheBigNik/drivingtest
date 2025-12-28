import React, { useState } from 'react'

const ProgressBar = (props: progressBarProps) => {

    const { questions, currentQuestion } = props

  return (
    <div>
        <div 
        className="bg-blue-600 h-2 rounded-3xl"
        style={{
            width: (currentQuestion/questions.length) * 100 + "%"
        }}
        ></div>
    </div>
  )
}

export default ProgressBar