export const UserDetails = ({ name, isonline, hideoffline }) => {

    if (hideoffline) {
        return null
    }

    if (isonline) {
        return (
            <div>
                <h3>{name}</h3>
                <span>Online</span>
                <p>Available for chat</p>
                <button>Send message</button>
            </div>
        )
    }

    return (
        <div>
            <h3>{name}</h3>
            <span>Offline</span>
            <p>Not available for chat</p>
            <small>Check later</small>
        </div>
    )
}