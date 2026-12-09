// import React from 'react';


// function Props() {
//     return (
//         <div>
//             <h1>Props Example</h1>

//             <Student name="Alice" age={20} />
//             <Student name="Bob" age={22} />
//             <Student name="Charlie" age={21} />
//         </div>
//     );
// }
// export default Props;



import React from 'react';

const Student = (props) => {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>Age: {props.age}</p>
        </div>
    );
};

const Props = () => {
    return (
        <div>
            <h1>Props Example</h1>

            <Student name="Alice" age={20} />
            <Student name="Bob" age={22} />
            <Student name="Charlie" age={21} />
        </div>
    );
};

export default Props;
