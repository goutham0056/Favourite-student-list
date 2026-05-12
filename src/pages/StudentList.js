import { useContext } from "react";
import StudentCard from "../components/StudentCard";
import { StudentContext } from "../context/StudentContext";

function StudentList() {

    const { addToFavourite } = useContext(StudentContext);

    const students = [
        { id: 1, name: "Arun", roll: "101" },
        { id: 2, name: "Karthik", roll: "102" },
        { id: 3, name: "Vijay", roll: "103" },
        { id: 4, name: "Ajith", roll: "104" }
    ];

    return ( <
        div >

        <
        h1 > Student List < /h1>

        <
        div className = "container" >

        {
            students.map((student) => ( <
                StudentCard key = { student.id }
                student = { student }
                buttonText = "Add to Favourite"
                action = { addToFavourite }
                />
            ))
        }

        <
        /div>

        <
        /div>
    );
}

export default StudentList;