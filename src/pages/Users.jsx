import { useEffect, useState } from "react";
import { fetchUsers } from "../api/users.api";
import UsersTable from "../components/UsersTable";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(0);
    const [search, setSearch] = useState("");


    const limit = 8;

    const filteredUsers = users.filter(user =>
        `${user.firstName} ${user.lastName}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    useEffect(() => {
        setLoading(true);
        fetchUsers({ limit, skip: page * limit })
            .then(data => {
                setUsers(data);
                setError("");
            })
            .catch(() => setError("Failed to load users"))
            .finally(() => setLoading(false));
    }, [page]);

    return (
        <>
            <h2 className="text-2xl font-bold mb-6">Users</h2>

            <input
                type="text"
                placeholder="Search users..."
                className="mb-4 p-2 border rounded w-full md:w-64"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />


            <UsersTable
                users={filteredUsers}
                loading={loading}
                error={error}
                page={page}
                setPage={setPage}
            />
        </>
    );
};

export default Users;
