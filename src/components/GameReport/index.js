import {Link} from 'react-router-dom'
import Header from '../Header'
import QuizContext from '../../context/QuizContext'
import './index.css'

const parseIsCorrect = val => {
  if (val === true) return true
  if (val === false) return false
  if (typeof val === 'string') return val.trim().toLowerCase() === 'true'
  return false
}

const renderUnattemptedOptions = question => {
  const correctOption = question.options.find(opt =>
    parseIsCorrect(opt.isCorrect),
  )
  if (!correctOption) return null

  if (question.optionsType === 'IMAGE') {
    return (
      <ul className="report-options-list image-report-options">
        {question.options.map(opt => (
          <li key={opt.id} className="report-image-li">
            <button
              type="button"
              className={`report-opt-btn image-report-btn ${
                parseIsCorrect(opt.isCorrect) ? 'report-opt-correct' : ''
              }`}
            >
              <img
                src={opt.imageUrl}
                alt={opt.text}
                className="report-opt-img"
              />
            </button>
            {opt.id === correctOption.id && (
              <img
                src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
                alt="correct checked circle"
                className="report-ext-icon"
              />
            )}
          </li>
        ))}
      </ul>
    )
  }

  if (question.optionsType === 'SINGLE_SELECT') {
    return (
      <ul className="report-options-list">
        {question.options.map(opt => (
          <li key={opt.id} className="report-radio-li">
            <input
              type="radio"
              id={`rpt-${opt.id}`}
              name={`rpt-${question.id}`}
              checked={opt.id === correctOption.id}
              readOnly
              className="radio-input"
            />
            <label
              htmlFor={`rpt-${opt.id}`}
              className={`radio-label ${
                opt.id === correctOption.id ? 'label-correct' : ''
              }`}
            >
              {opt.text}
            </label>
            {opt.id === correctOption.id && (
              <img
                src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
                alt="correct checked circle"
                className="report-ext-icon"
              />
            )}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className="report-options-list">
      {question.options.map(opt => (
        <li key={opt.id} className="report-default-li">
          <button
            type="button"
            className={`report-opt-btn ${
              opt.id === correctOption.id ? 'report-opt-correct' : ''
            }`}
          >
            {opt.text}
          </button>
          {opt.id === correctOption.id && (
            <img
              src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
              alt="correct checked circle"
              className="report-ext-icon"
            />
          )}
        </li>
      ))}
    </ul>
  )
}

const GameReport = () => (
  <QuizContext.Consumer>
    {value => {
      const {answeredList} = value

      if (!answeredList || answeredList.length === 0) {
        return (
          <div className="report-page">
            <Header />
            <div className="report-body">
              <p>No data available.</p>
            </div>
          </div>
        )
      }

      const correctCount = answeredList.filter(
        item => !item.unattempted && parseIsCorrect(item.isCorrect),
      ).length
      const incorrectCount = answeredList.filter(
        item => !item.unattempted && !parseIsCorrect(item.isCorrect),
      ).length
      const unattemptedCount = answeredList.filter(item => item.unattempted)
        .length
      const unattemptedItems = answeredList.filter(item => item.unattempted)
      const allAttempted = unattemptedCount === 0

      return (
        <div className="report-page">
          <Header />
          <div className="report-body">
            <h1 className="report-main-heading">Quiz Report</h1>

            <div className="report-summary">
              <p className="summary-correct-text">
                {correctCount} Correct answers
              </p>
              <p className="summary-incorrect-text">
                {incorrectCount} Incorrect answers
              </p>
              <p className="summary-unattempted-text">
                {unattemptedCount} Unattempted
              </p>
            </div>

            {allAttempted ? (
              <h1 className="all-attempted-heading">
                Attempted all the questions
              </h1>
            ) : (
              <ul className="report-questions-list">
                {unattemptedItems.map((item, index) => (
                  <li
                    key={item.question.id}
                    className="report-question-card unattempted-card"
                  >
                    <div className="report-q-header">
                      <p className="report-q-num">{index + 1}</p>
                      <p className="report-q-text">
                        {item.question.questionText}
                      </p>
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/quiz-game-un-answered-img.png"
                        alt="unattempted icon"
                        className="report-status-icon"
                      />
                    </div>
                    {renderUnattemptedOptions(item.question)}
                  </li>
                ))}
              </ul>
            )}

            <Link to="/game-results">
              <button type="button" className="back-results-btn">
                Back to Results
              </button>
            </Link>
          </div>
        </div>
      )
    }}
  </QuizContext.Consumer>
)

export default GameReport
