// // import React from 'react';

// import { useState } from 'react';

// function Cs() {
//     const [name, setName] = useState(true);
//     const change1 =()=>
//     {
//         setName(!name);
//     }

//     return (
//         <div>
//         {name ? <h1>Priya</h1> : <h1>Ammu</h1>}

//         <button onClick = {change1}>
//         </button>
//         </div>
//     );
// }

// export default Cs;




import { useState } from 'react';

function Cs() {
    const [name, setName] = useState(true);

    const change1 = () => {
        setName(!name);
    };

    return (
        <div>
            {name ? <h1>Priya</h1> : <h1>Ammu</h1>}

            <button onClick={change1}>
                Change Name
            </button>
        </div>
    );
}

export default Cs;
