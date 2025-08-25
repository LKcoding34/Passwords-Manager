import './index.css'

const PasswordItem = props => {
  const {details, deleteItem, isShow} = props
  const {id, website, user, password, bgColor} = details

  const onClickDeleteItem = () => {
    deleteItem(id)
  }

  return (
    <li>
      <div className="password-item-container">
        <div className="profile-container" style={{backgroundColor: bgColor}}>
          <p className="profile">{website.slice(0, 1).toUpperCase()}</p>
        </div>
        <div className="profile-details-container">
          <p className="profile-details website-name">{website}</p>
          <p className="profile-details user-name">{user}</p>
          {!isShow && (
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
              alt="stars"
              className="stars-img"
            />
          )}
          {isShow && <p className="profile-details password">{password}</p>}
        </div>
        <button
          type="button"
          onClick={onClickDeleteItem}
          data-testid="delete"
          className="delete-button"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
            alt="delete"
            className="delete-img"
          />
        </button>
      </div>
    </li>
  )
}

export default PasswordItem
