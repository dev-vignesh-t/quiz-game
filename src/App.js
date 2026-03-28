import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import QuizGame from './components/QuizGame'
import GameResults from './components/GameResults'
import GameReport from './components/GameReport'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import QuizContext from './context/QuizContext'
import './App.css'

class App extends Component {
  state = {
    questions: [],
    total: 0,
    score: 0,
    answeredList: [],
  }

  setQuizData = (questions, total, score, answeredList) => {
    this.setState({questions, total, score, answeredList})
  }

  render() {
    const {questions, total, score, answeredList} = this.state
    return (
      <QuizContext.Provider
        value={{
          questions,
          total,
          score,
          answeredList,
          setQuizData: this.setQuizData,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/quiz-game" component={QuizGame} />
          <ProtectedRoute exact path="/game-results" component={GameResults} />
          <ProtectedRoute exact path="/game-report" component={GameReport} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </QuizContext.Provider>
    )
  }
}

export default App
