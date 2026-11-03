export const CandidateProfile = () => {

    const name = "Peter Parker"
    const role = "Web developer"
    const YearsOfExperience = 5
    const isAvailable = true

    return (
        <>
        <h2>{ name }</h2>
        <p>{role} with {YearsOfExperience} years experience</p>
        <p>Started in {2025 - YearsOfExperience}</p>
        <p>Status: {isAvailable ? "Available for hire" : "Not available"} </p>
        <p>Email: {name.toLowerCase().replace(" ",".")}@email.com</p>
        </>
    )
}