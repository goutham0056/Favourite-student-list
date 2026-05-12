function StudentCard({ student, buttonText, action }) {

    return ( <
        div className = "card" >

        <
        h3 > { student.name } < /h3>

        <
        p > Roll No: { student.roll } < /p>

        <
        button onClick = {
            () => action(student)
        } > { buttonText } <
        /button>

        <
        /div>
    );
}

export default StudentCard;