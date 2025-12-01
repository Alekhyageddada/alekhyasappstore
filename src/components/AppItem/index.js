import "./index.css"

const AppItem = props => {
    const {appItemDetails} = props
    const {appName,imageUrl} = appItemDetails
    return(
        <li className="app-items-list-container">
            <img src={imageUrl} alt={appName} className="app-image" />
            <p>{appName}</p>
        </li>
    )
}

export default AppItem