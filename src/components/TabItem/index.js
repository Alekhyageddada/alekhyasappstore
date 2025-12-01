import "./index.css"

const TabItem = props => {
    const {tabItemDetails,clickTabItem,isActive} = props
    const {tabId,displayText} = tabItemDetails

    const onClickTabItem = () => {
        clickTabItem(tabId)
    }

    const toggleclassName = isActive ? "is-active" : ""

    return(
        <li className="tab-list-items">
            <button type="button" className={`tab-item-button ${toggleclassName}`} onClick={onClickTabItem}>
                {displayText}
            </button>
        </li>
    )
}

export default TabItem