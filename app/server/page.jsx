export default async function fetchdata() {

    let res = await fetch('https://jsonplaceholder.typicode.com/users');
    let users = await res.json();

    return (
        <>
            <ul className="space-y-4">
                {users.map((user) => (
                    <li key={user.id}>
                        <h2 className="font-semibold">{user.name}</h2>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-gray-500">{user.address.city}</p>
                    </li>
                ))}
            </ul>

        </>
    )
}