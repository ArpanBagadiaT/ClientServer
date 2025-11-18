'use client'

import React, { useEffect, useState } from "react";

export default function clientuserpage() {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [users, setUsers] = useState([]);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        const feachUsers = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/users');
                const data = await res.json();
                setUsers(data);
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        }
        feachUsers()
    }, [])

    return (
        <>
            <ul className="space-y-4">
                {users.map((user) => (
                    <li
                        key={user.id}
                    >
                        <h2 className="font-semibold">{user.name}</h2>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-gray-500">{user.address.city}</p>
                    </li>
                ))}
            </ul>
        </>
    )
}