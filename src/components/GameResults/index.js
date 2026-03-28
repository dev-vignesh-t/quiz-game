import {Link} from 'react-router-dom'
import Header from '../Header'
import QuizContext from '../../context/QuizContext'
import './index.css'

const GameResults = () => (
  <QuizContext.Consumer>
    {value => {
      const {score, total, answeredList} = value
      const totalQ = total > 0 ? total : answeredList.length
      const safeScore = typeof score === 'number' ? score : 0
      const percentage = totalQ > 0 ? Math.round((safeScore / totalQ) * 100) : 0
      const won = percentage >= 60

      return (
        <div className="results-page">
          <Header />
          <div className="results-body">
            {won ? (
              <div className="results-card won-card">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/quiz-game-congrats-trophy-img.png"
                  alt="won"
                  className="trophy-img"
                />
                <h1 className="results-main-heading">Congrats</h1>
                <h1 className="results-percent-heading">{`${percentage}% Correctly Answered`}</h1>
                <p className="results-success-text">
                  Quiz completed successfully
                </p>
                <p className="results-score-para">{`You attempted ${safeScore} out of ${totalQ} questions as correct`}</p>
                <div className="results-btns">
                  <Link to="/game-report">
                    <button type="button" className="report-btn">
                      Report
                    </button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="results-card lose-card">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/quiz-game-lose-img.png"
                  alt="lose"
                  className="lose-img"
                />
                <h1 className="results-main-heading">You lose</h1>
                <h1 className="results-percent-heading">{`${percentage}% Correctly Answered`}</h1>
                <p className="results-score-para">{`You attempted ${safeScore} out of ${totalQ} questions as correct`}</p>
                <div className="results-btns">
                  <Link to="/game-report">
                    <button type="button" className="report-btn">
                      Report
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )
    }}
  </QuizContext.Consumer>
)

export default GameResults
