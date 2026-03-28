import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = () => (
  <div className="home-page">
    <Header />
    <div className="home-body">
      <div className="home-left">
        <h1 className="home-main-heading">
          How Many Of These Questions Do You Actually Know?
        </h1>
        <p className="home-sub-text">
          Test yourself with these easy quiz questions and answers
        </p>
        <div className="home-warning-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/quiz-game-error-img.png"
            alt="warning icon"
            className="warning-icon"
          />
          <p className="home-warning-text">
            All the progress will be lost, if you reload during the quiz
          </p>
        </div>
        <Link to="/quiz-game">
          <button type="button" className="start-quiz-btn">
            Start Quiz
          </button>
        </Link>
      </div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/quiz-game-start-the-quiz-img.png"
        alt="start quiz game"
        className="home-hero-img"
      />
    </div>
  </div>
)

export default Home
