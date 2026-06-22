// Write your code here.
import {Component} from 'react'

import './index.css'

class FaqItem extends Component {
  state = {isShow: false}

  clicked = () => {
    this.setState(prev => ({isShow: !prev.isShow}))
  }

  render() {
    const {isShow} = this.state
    const {itemDetails} = this.props
    const {questionText, answerText, id} = itemDetails

    return (
      <li className="list_item_container">
        <div className="question_container">
          <h1 className="question">{questionText}</h1>
          <button className="button" type="button" onClick={this.clicked}>
            {isShow ? (
              <img
                src="https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png"
                alt="minus"
              />
            ) : (
              <img
                src="https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png"
                alt="plus"
              />
            )}
          </button>
        </div>
        <p>
          {isShow && (
            <div>
              <hr />
              <p className="answer">{answerText}</p>
            </div>
          )}
        </p>
      </li>
    )
  }
}

export default FaqItem
