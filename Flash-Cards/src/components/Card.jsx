import { useState } from "react"

function Card({question, answer}){
    const [flipped, setFlipped] = useState(false);

    return(
        <div className="card" onClick={() => setFlipped(!flipped)}>
            <div className={`card-inner ${flipped ? 'is-flipped' : ''}`}>
                <div className="card-face card-front">
                    <p>{question}
                    </p>
                </div>
                <div className="card-face card-back">
                    <p>{answer}</p>
                </div>
            </div>
        </div>
    )
}

export default Card