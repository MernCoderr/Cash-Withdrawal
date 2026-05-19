// Write your code here
import {Component} from 'react'
import './index.css'
import DenominationItem from '../DenominationItem'

class CashWithdrawal extends Component {
  state = {
    yourBalance: 2000,
  }

  updateBalance = value => {
    this.setState(prevState => ({
      yourBalance: prevState.yourBalance - value,
    }))
  }

  render() {
    const {yourBalance} = this.state
    const {denominationsList} = this.props

    const name = 'Sarah Williams'
    const initial = name.slice(0, 1)

    return (
      <div className="app-container">
        <div className="cash-withdrawal-container">
          <div className="user-details-container">
            <div className="initial-container">
              <h1 className="initial">{initial}</h1>
            </div>
            <h1 className="name">{name}</h1>
          </div>

          <div className="balance-container">
            <p className="your-balance">Your Balance</p>
            <div>
              <p className="balance">{yourBalance}</p>
              <p className="currency">In Rupees</p>
            </div>
          </div>

          <p className="withdraw">Withdraw</p>
          <p className="choose-sum">CHOOSE SUM (IN RUPEES)</p>
          <ul className="denominations-list">
            {denominationsList.map(eachDenomination => (
              <DenominationItem
                denominationDetails={eachDenomination}
                key={eachDenomination.id}
                updateBalance={this.updateBalance}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default CashWithdrawal
