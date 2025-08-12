import {Component} from 'react'
import './index.css'

class Welcome extends Component {
  constructor() {
    super()
    this.state = {
      isSubscribedIn: false,
    }
  }

  toggleSubscription = () => {
    this.setState(prevState => ({isSubscribedIn: !prevState.isSubscribedIn}))
  }

  render() {
    const {isSubscribedIn} = this.state
    return (
      <div className="bg-container">
        <div className="container">
          <h1 className="header">Welcome</h1>
          <p className="desc">Thank you! Happy Learning</p>
          <button
            type="button"
            className="button"
            onClick={this.toggleSubscription}
          >
            {isSubscribedIn ? 'Subscribed' : 'Subscribe'}
          </button>
        </div>
      </div>
    )
  }
}

export default Welcome
