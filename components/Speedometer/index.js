import {Component} from 'react'
import './index.css'

class Speedometer extends Component {
  state = {speed: 0}

  toAcclerate = () => {
    const {speed} = this.state
    if (speed < 200) {
      this.setState(prevstate => ({speed: prevstate.speed + 10}))
    }
  }

  tobreak = () => {
    const {speed} = this.state
    if (speed > 0) {
      this.setState(prevstate => ({speed: prevstate.speed - 10}))
    }
  }

  render() {
    const {speed} = this.state
    return (
      <div className="speed_bg">
        <div className="header_content">
          <h1 className="header">SPEEDOMETER</h1>
          <img
            src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
            alt="speedometer"
            className="image_speed"
          />
        </div>
        <div>
          <h1 className="header">Speed is {speed}mph</h1>
          <p>Min Limit is 0mph, Max Limit is 200mph</p>
          <div className="btn-elements">
            <button
              type="button"
              className="btn_accelerate"
              onClick={this.toAcclerate}
            >
              Accelerate
            </button>

            <button type="button" className="btn_break" onClick={this.tobreak}>
              Apply Brake
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Speedometer
