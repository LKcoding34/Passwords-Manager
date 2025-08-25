import {Component} from 'react'
import {v4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

const randomColor = () => {
  const colors = [
    '#f59e0b',
    '#10b981',
    '#3b82f6',
    '#8b5cf6',
    '#ef4444',
    '#ec4899',
  ]
  const randomIndex = Math.floor(Math.random() * colors.length)
  return colors[randomIndex]
}

class PasswordManager extends Component {
  state = {
    searchInput: '',
    website: '',
    user: '',
    password: '',
    showPass: false,
    passwordsList: [],
  }

  getWebsite = event => {
    this.setState({website: event.target.value})
  }

  getUser = event => {
    this.setState({user: event.target.value})
  }

  getPassword = event => {
    this.setState({password: event.target.value})
  }

  getSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  addPassword = event => {
    event.preventDefault()
    const {website, user, password} = this.state

    if (website !== '' && user !== '' && password !== '') {
      const newPassword = {
        id: v4(),
        website,
        user,
        password,
        bgColor: randomColor(),
      }
      this.setState(prev => ({
        passwordsList: [...prev.passwordsList, newPassword],
        website: '',
        user: '',
        password: '',
      }))
    }
  }

  deleteItem = id => {
    this.setState(prev => ({
      passwordsList: prev.passwordsList.filter(each => each.id !== id),
    }))
  }

  filteredList = () => {
    const {passwordsList, searchInput} = this.state
    return passwordsList.filter(
      each =>
        each.website.toLowerCase().includes(searchInput.toLowerCase()) ||
        each.user.toLowerCase().includes(searchInput.toLowerCase()),
    )
  }

  showPassWord = event => {
    if (event.target.checked) {
      this.setState({showPass: true})
    } else {
      this.setState({showPass: false})
    }
  }

  renderFormSection = () => {
    const {website, user, password} = this.state

    return (
      <div className="background-container">
        <form onSubmit={this.addPassword} className="form-container">
          <h1 className="header">Add New Password</h1>
          <div className="input-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
              alt="website"
              className="logo"
            />
            <input
              type="text"
              placeholder="Enter Website"
              value={website}
              onChange={this.getWebsite}
              className="input"
            />
          </div>
          <div className="input-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
              alt=" username"
              className="logo"
            />
            <input
              type="text"
              placeholder="Enter Username"
              value={user}
              onChange={this.getUser}
              className="input"
            />
          </div>
          <div className="input-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
              alt="password"
              className="logo"
            />
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={this.getPassword}
              className="input"
            />
          </div>
          <button type="submit" className="add-button">
            Add
          </button>
        </form>
        <picture>
          <source
            media="(min-width:768px)"
            srcSet="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
            className="password-manager-img"
          />
        </picture>
      </div>
    )
  }

  renderShowPasswordsSection = () => {
    const {passwordsList, searchInput, showPass} = this.state
    return (
      <div className="details-container">
        <div className="header-section">
          <div className="count-section">
            <h1 className="password-count">Your Passwords :</h1>
            <p className="count">{passwordsList.length}</p>
          </div>
          <div className="search-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
              alt="search"
              className="logo"
            />
            <input
              type="search"
              placeholder="Search"
              value={searchInput}
              onChange={this.getSearchInput}
              className="input"
            />
          </div>
        </div>
        <hr />
        <div className="check-box-container">
          <input
            type="checkbox"
            className="check-box"
            id="check"
            onChange={this.showPassWord}
          />
          <label htmlFor="check" className="check-box-label">
            Show Passwords
          </label>
        </div>
        {this.filteredList().length === 0 && (
          <div className="default-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              alt="no passwords"
              className="show-section-img"
            />
            <p className="no-password">No Passwords</p>
          </div>
        )}
        <div>
          <ul className="list-items-container">
            {this.filteredList().map(each => (
              <PasswordItem
                key={each.id}
                details={each}
                deleteItem={this.deleteItem}
                isShow={showPass}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    return (
      <div className="app-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />
        {this.renderFormSection()}
        {this.renderShowPasswordsSection()}
      </div>
    )
  }
}
export default PasswordManager
