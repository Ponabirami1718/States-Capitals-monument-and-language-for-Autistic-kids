import React, { Component } from "react";
import PropTypes from "prop-types";

// Class component
class Quiz extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentIndex: 0,
      userAnswer: "",
      score: 0,
      showResult: false,
    };
  }

  handleSubmit = () => {
    const { currentIndex, userAnswer, score } = this.state;
    const { questions } = this.props;
    const currentQuestion = questions[currentIndex];

    if (userAnswer.trim().toLowerCase() === currentQuestion.capital.toLowerCase()) {
      this.setState({ score: score + 1 });
    }

    if (currentIndex + 1 < questions.length) {
      this.setState({
        currentIndex: currentIndex + 1,
        userAnswer: "",
      });
    } else {
      this.setState({ showResult: true });
    }
  };

  handleChange = (e) => {
    this.setState({ userAnswer: e.target.value });
  };

  render() {
    const { currentIndex, userAnswer, score, showResult } = this.state;
    const { questions } = this.props;
    const currentQuestion = questions[currentIndex];

    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-red-100 p-8 text-center">
        <h1 className="text-4xl font-extrabold text-fuchsia-600 mb-6 animate-pulse">
          🧠 State Capital Quiz
        </h1>
        {!showResult ? (
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg mx-auto">
            <h2 className="text-xl font-semibold text-cyan-800">
              What is the capital of{" "}
              <span className="text-pink-600">{currentQuestion.state}</span>?
            </h2>
            <input
              type="text"
              className="mt-4 w-full px-4 py-2 text-lg border-2 border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={userAnswer}
              onChange={this.handleChange}
              placeholder="Type your answer here"
            />
            <button
              onClick={this.handleSubmit}
              className="mt-6 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-xl font-medium shadow-md transition hover:scale-105"
            >
              Submit
            </button>
          </div>
        ) : (
          <div className="mt-10 bg-white p-6 rounded-xl shadow-md max-w-md mx-auto text-lime-700 text-2xl font-semibold">
            🎉 Quiz Completed! <br /> Your Score: {score} / {questions.length}
          </div>
        )}
      </div>
    );
  }
}

// Props validation
Quiz.propTypes = {
  questions: PropTypes.arrayOf(
    PropTypes.shape({
      state: PropTypes.string.isRequired,
      capital: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Quiz;
