export const StyledForm = () => {
    return (
        <form className="contact-form">
            <label htmlFor="Username">Username:</label>
            <input type="text" id="Username" className="form-input" />
            <br />
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" className="form-input" tabIndex={1} />
        </form>
    )
}