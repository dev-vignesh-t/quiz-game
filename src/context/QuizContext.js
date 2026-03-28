import React from 'react'

const QuizContext = React.createContext({
  questions: [],
  total: 0,
  score: 0,
  answeredList: [],
  setQuizData: () => {},
})

export default QuizContext
