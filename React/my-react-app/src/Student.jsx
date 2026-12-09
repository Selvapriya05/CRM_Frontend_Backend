// import React from 'react'

// function Student({ name, age }) {
//     return (
//         <div>
//             <h2>{name} </h2>
//             <p>Age: {age}</p>
//         </div>
//     );
// }

// export default Student

import React from 'react'

function Student({ name, age }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Age: {age}</p>
        </div>
    );
}

function Props() {
    return (
        <div>
            <h1>Props Example</h1>

            <Student name="Alice" age={20} />
            <Student name="Bob" age={22} />
            <Student name="Charlie" age={21} />
        </div>
    );
}

export default Props;


