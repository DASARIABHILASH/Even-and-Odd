import {Component} from 'react'
import './index.css'
class EvenOddApp extends Component {
  state = {count: 0}

  onClick = () => {
    console.log('Button cliked')
    const a = Math.ceil(Math.random() * 100)
    this.setState(prevState => ({count: a}))
  }
  render() {
    const {count} = this.state
    return (
      <div className="div1">
        <h1 className="h1">Count {count}</h1>
        <p className="p1">Count is {count % 2 === 0 ? 'Even' : 'Odd'}</p>
        <button className="button" onClick={this.onClick}>
          Increment
        </button>
        <p className="p2">*Increase Random Number Between 0 to 100</p>
      </div>
    )
  }
}
export default EvenOddApp
