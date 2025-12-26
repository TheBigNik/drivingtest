import React from 'react'

const ResultContainer = (props: ResultContainerProps) => {
  
  const {score, totalQuestions, children} = props
    return (
        <div>
        {children}
        </div>
  )
}

export default ResultContainer