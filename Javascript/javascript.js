async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/4"
        );

        const data = await response.json();
        console.log(data);
    }
    catch(error){
        console.log("Error:", error);
    }
}
getUsers();
