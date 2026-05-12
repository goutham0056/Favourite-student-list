import { createContext, useState } from "react";

export const StudentContext = createContext();

const StudentProvider = ({ children }) => {

    const [favourites, setFavourites] = useState([]);

    const addToFavourite = (student) => {

        const alreadyExists = favourites.find(
            (item) => item.id === student.id
        );

        if (!alreadyExists) {
            setFavourites([...favourites, student]);
        }
    };

    const removeFavourite = (id) => {
        const updatedList = favourites.filter(
            (student) => student.id !== id
        );

        setFavourites(updatedList);
    };

    return ( <
        StudentContext.Provider value = {
            {
                favourites,
                addToFavourite,
                removeFavourite
            }
        } >
        { children } <
        /StudentContext.Provider>
    );
};

export default StudentProvider;