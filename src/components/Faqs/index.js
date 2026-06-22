// Write your code here.

import FaqItem from '../FaqItem'

import './index.css'

const Faqs = props => {
  const {faqsList} = props
  return (
    <div className="bg_container">
      <div className="card-container">
        <h1 className="head">FAQs</h1>
        <ul className="list_container">
          {faqsList.map(each => (
            <FaqItem key={each.id} itemDetails={each} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Faqs
