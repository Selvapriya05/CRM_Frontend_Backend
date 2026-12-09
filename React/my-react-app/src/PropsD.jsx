import React from 'react'

function Student2({ name, age }) {
    return (
        <div>
            <h2>{name} </h2>
            <p>Age: {age}</p>
        </div>
    );
}
function Student1({ name, age }) {
    return (
        <div>
            <Student2 name={name} age={age} />
        </div>
    );
}


function PropsD() {
    return (
        <div>
            <h1>Props Drilling</h1>

            <Student1 name="Alice" age={20} />
            <Student1 name="Bob" age={22} />
            <Student1 name="Charlie" age={21} />
        </div>
    );
}

function Props() {
    return (
        <div>
            <h1>Props Example</h1>

            <Student2 name="Alice" age={20} />
            <Student2 name="Bob" age={22} />
            <Student2 name="Charlie" age={21} />
        </div>
    );
}
export default PropsD;
