import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteStudents() {

    const { favourites, removeFavourite } =
    useContext(StudentContext);

    return ( <
        div >

        <
        h1 > Favourite Students < /h1>

        {
            favourites.length === 0 ? ( <
                p > No favourite students added. < /p>
            ) : ( <
                div className = "container" >

                {
                    favourites.map((student) => ( <
                        div className = "card"
                        key = { student.id } >

                        <
                        h3 > { student.name } < /h3>

                        <
                        p > Roll No: { student.roll } < /p>

                        <
                        button onClick = {
                            () =>
                            removeFavourite(student.id)
                        } >
                        Remove <
                        /button>

                        <
                        /div>
                    ))
                }

                <
                /div>
            )
        }

        <
        /div>
    );
}

export default FavouriteStudents;