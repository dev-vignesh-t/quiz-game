import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import QuizContext from '../../context/QuizContext'
import './index.css'

const apiStatus = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const parseIsCorrect = val => {
  if (val === true) return true
  if (val === false) return false
  if (typeof val === 'string') return val.trim().toLowerCase() === 'true'
  return false
}

class QuizGame extends Component {
  state = {
    status: apiStatus.initial,
    questions: [],
    total: 0,
    currentIndex: 0,
    selectedOptionId: null,
    selectedWasWrong: false,
    timeLeft: 15,
    answeredList: [],
    score: 0,
  }

  componentDidMount() {
    this.fetchQuestions()
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  fetchQuestions = async () => {
    this.setState({status: apiStatus.loading})
    const token = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/assess/questions'
    const options = {
      headers: {Authorization: `Bearer ${token}`},
    }
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const questions = data.questions.map(q => ({
          id: q.id,
          optionsType: q.options_type,
          questionText: q.question_text,
          options: q.options.map(opt => ({
            id: opt.id,
            text: opt.text,
            isCorrect: parseIsCorrect(opt.is_correct),
            imageUrl: opt.image_url,
          })),
        }))
        this.setState(
          {status: apiStatus.success, questions, total: data.total},
          this.startTimer,
        )
      } else {
        this.setState({status: apiStatus.failure})
      }
    } catch (e) {
      this.setState({status: apiStatus.failure})
    }
  }

  startTimer = () => {
    clearInterval(this.timer)
    this.setState({timeLeft: 15})
    this.timer = setInterval(() => {
      this.setState(prev => {
        if (prev.timeLeft <= 1) {
          clearInterval(this.timer)
          this.onTimeUp()
          return {timeLeft: 0}
        }
        return {timeLeft: prev.timeLeft - 1}
      })
    }, 1000)
  }

  onTimeUp = () => {
    const {questions, currentIndex, answeredList, score} = this.state
    const question = questions[currentIndex]
    const newEntry = {
      question,
      selectedOption: null,
      isCorrect: false,
      unattempted: true,
    }
    const newList = [...answeredList, newEntry]
    if (currentIndex === questions.length - 1) {
      this.goToResults(score, newList)
    } else {
      this.setState(
        {
          currentIndex: currentIndex + 1,
          selectedOptionId: null,
          selectedWasWrong: false,
          answeredList: newList,
        },
        this.startTimer,
      )
    }
  }

  onSelectOption = option => {
    const {selectedOptionId} = this.state
    if (selectedOptionId !== null) return
    clearInterval(this.timer)
    const isCorrect = parseIsCorrect(option.isCorrect)
    this.setState(prev => ({
      selectedOptionId: option.id,
      selectedWasWrong: !isCorrect,
      score: isCorrect ? prev.score + 1 : prev.score,
    }))
  }

  onNextOrSubmit = () => {
    const {
      questions,
      currentIndex,
      selectedOptionId,
      answeredList,
      score,
    } = this.state
    const question = questions[currentIndex]
    const selectedOption = question.options.find(o => o.id === selectedOptionId)
    const isCorrect = selectedOption
      ? parseIsCorrect(selectedOption.isCorrect)
      : false
    const newEntry = {question, selectedOption, isCorrect, unattempted: false}
    const newList = [...answeredList, newEntry]
    if (currentIndex === questions.length - 1) {
      this.goToResults(score, newList)
    } else {
      this.setState(
        {
          currentIndex: currentIndex + 1,
          selectedOptionId: null,
          selectedWasWrong: false,
          answeredList: newList,
        },
        this.startTimer,
      )
    }
  }

  goToResults = (score, answeredList) => {
    const {history} = this.props
    const {questions, total} = this.state
    // Use context via Consumer pattern to avoid static contextType ESLint error
    this.quizSetData(questions, total, score, answeredList)
    history.replace('/game-results')
  }

  renderCorrectCircle = () => (
    <img
      src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
      alt="correct checked circle"
      className="opt-icon"
    />
  )

  renderWrongCircle = () => (
    <img
      src="https://assets.ccbp.in/frontend/react-js/quiz-game-close-circle-img.png"
      alt="incorrect close circle"
      className="opt-icon"
    />
  )

  getOptBtnClass = (optId, optIsCorrect) => {
    const {selectedOptionId, selectedWasWrong} = this.state
    if (selectedOptionId === null) return 'option-btn'
    const correct = parseIsCorrect(optIsCorrect)
    if (optId === selectedOptionId) {
      return correct ? 'option-btn option-correct' : 'option-btn option-wrong'
    }
    if (correct && selectedWasWrong) return 'option-btn option-correct'
    return 'option-btn'
  }

  renderOptIcon = (optId, optIsCorrect) => {
    const {selectedOptionId, selectedWasWrong} = this.state
    if (selectedOptionId === null) return null
    const correct = parseIsCorrect(optIsCorrect)
    if (optId === selectedOptionId) {
      return correct ? this.renderCorrectCircle() : this.renderWrongCircle()
    }
    if (correct && selectedWasWrong) return this.renderCorrectCircle()
    return null
  }

  renderDefaultOptions = options => (
    <ul className="options-list">
      {options.map(opt => (
        <li key={opt.id} className="option-list-item">
          <button
            type="button"
            className={this.getOptBtnClass(opt.id, opt.isCorrect)}
            onClick={() => this.onSelectOption(opt)}
          >
            {opt.text}
            {this.renderOptIcon(opt.id, opt.isCorrect)}
          </button>
        </li>
      ))}
    </ul>
  )

  renderImageOptions = options => (
    <ul className="options-list image-options-list">
      {options.map(opt => (
        <li key={opt.id} className="option-list-item">
          <button
            type="button"
            className={`${this.getOptBtnClass(
              opt.id,
              opt.isCorrect,
            )} image-option-btn`}
            onClick={() => this.onSelectOption(opt)}
          >
            <img src={opt.imageUrl} alt={opt.text} className="opt-img" />
            {this.renderOptIcon(opt.id, opt.isCorrect)}
          </button>
        </li>
      ))}
    </ul>
  )

  getSingleLabelClass = (optId, optIsCorrect) => {
    const {selectedOptionId, selectedWasWrong} = this.state
    if (selectedOptionId === null) return 'radio-label'
    const correct = parseIsCorrect(optIsCorrect)
    if (optId === selectedOptionId) {
      return correct ? 'radio-label label-correct' : 'radio-label label-wrong'
    }
    if (correct && selectedWasWrong) return 'radio-label label-correct'
    return 'radio-label'
  }

  renderSingleSelectOptions = options => {
    const {selectedOptionId} = this.state
    return (
      <ul className="options-list">
        {options.map(opt => (
          <li key={opt.id} className="option-list-item radio-item">
            <input
              type="radio"
              id={opt.id}
              name="quiz-option"
              value={opt.id}
              checked={selectedOptionId === opt.id}
              onChange={() => this.onSelectOption(opt)}
              className="radio-input"
            />
            <label
              htmlFor={opt.id}
              className={this.getSingleLabelClass(opt.id, opt.isCorrect)}
            >
              {opt.text}
            </label>
            {this.renderOptIcon(opt.id, opt.isCorrect)}
          </li>
        ))}
      </ul>
    )
  }

  renderOptions = () => {
    const {questions, currentIndex} = this.state
    const q = questions[currentIndex]
    if (q.optionsType === 'IMAGE') return this.renderImageOptions(q.options)
    if (q.optionsType === 'SINGLE_SELECT')
      return this.renderSingleSelectOptions(q.options)
    return this.renderDefaultOptions(q.options)
  }

  renderQuiz = () => {
    const {
      questions,
      currentIndex,
      selectedOptionId,
      timeLeft,
      total,
    } = this.state
    const q = questions[currentIndex]
    const isLast = currentIndex === questions.length - 1
    const btnLabel = isLast ? 'Submit' : 'Next Question'

    return (
      <div className="quiz-layout">
        <div className="quiz-main-card">
          <div className="quiz-top-bar">
            <p className="question-label">Question</p>
            <p className="question-counter">
              {currentIndex + 1}/{total}
            </p>
          </div>
          <div className="timer-row">
            <p className="timer-display">{timeLeft}</p>
          </div>
          <p className="question-text">{q.questionText}</p>
          {this.renderOptions()}
          <button
            type="button"
            className="next-btn"
            onClick={this.onNextOrSubmit}
            disabled={selectedOptionId === null}
          >
            {btnLabel}
          </button>
        </div>

        <div className="question-sidebar">
          {questions.map((item, i) => {
            let cls = 'nav-num'
            if (i < currentIndex) cls += ' nav-done'
            else if (i === currentIndex) cls += ' nav-active'
            return (
              <p key={item.id} className={cls}>
                {i + 1}
              </p>
            )
          })}
        </div>
      </div>
    )
  }

  renderFailure = () => (
    <div className="center-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-assess-failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-heading">Something went wrong</h1>
      <p className="failure-para">Our servers are busy please try again</p>
      <button type="button" className="retry-btn" onClick={this.fetchQuestions}>
        Retry
      </button>
    </div>
  )

  render() {
    const {status} = this.state
    return (
      <QuizContext.Consumer>
        {value => {
          this.quizSetData = value.setQuizData
          return (
            <div className="quiz-page">
              <Header />
              <div className="quiz-page-body">
                {status === apiStatus.loading && (
                  <div className="loader-container" data-testid="loader">
                    <Loader
                      type="ThreeDots"
                      color="#263868"
                      height={50}
                      width={50}
                    />
                  </div>
                )}
                {status === apiStatus.success && this.renderQuiz()}
                {status === apiStatus.failure && this.renderFailure()}
              </div>
            </div>
          )
        }}
      </QuizContext.Consumer>
    )
  }
}

export default QuizGame
