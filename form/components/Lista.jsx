import { useState } from 'react'
import './Lista.css'

export const articoli = [
    {
        id: 1,
        title: 'minecraft',
        description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.Error veniam voluptatem rerum voluptates fuga rem quas atque aspernatur necessitatibus ex!',
        peso: '18 giga'

    },
    {
        id: 2,
        title: 'terraria',
        description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.Error veniam voluptatem rerum voluptates fuga rem quas atque aspernatur necessitatibus ex!',
        peso: '1 giga'
    },
    {
        id: 3,
        title: 'coreKeeper',
        description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.Error veniam voluptatem rerum voluptates fuga rem quas atque aspernatur necessitatibus ex!',
        peso: '5 giga'
    },
    {
        id: 4,
        title: 'theForest',
        description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.Error veniam voluptatem rerum voluptates fuga rem quas atque aspernatur necessitatibus ex!',
        peso: '11 giga'
    },
    {
        id: 5,
        title: 'legoWorld',
        description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.Error veniam voluptatem rerum voluptates fuga rem quas atque aspernatur necessitatibus ex!',
        peso: '36 giga'
    },
    {
        id: 6,
        title: 'octopathTraveler',
        description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.Error veniam voluptatem rerum voluptates fuga rem quas atque aspernatur necessitatibus ex!',
        peso: '28 giga'
    }
];

const List = ({ items }) => {

    return (
        <>
        <div className="containerLi">
            <ul>
                {items.map((articolo) => (
                    <li className="liArt" key={articolo.id}>Questo è {articolo.title}</li>
                ))}
                
            </ul>
        </div>

        </>
    )
};



export default List;