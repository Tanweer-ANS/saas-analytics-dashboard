const UsersTable = ({ users, loading, error, page, setPage }) => {
    if (loading) return <p>Loading users...</p>;
    if (error) return <p className="text-red-500">{error}</p>;
    if (!loading && users.length === 0) {
        return <p className="text-gray-500">No users found</p>;
    }


    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow overflow-hidden">
            <table className="w-full">
                <thead className="bg-gray-100 dark:bg-gray-800 text-left">
                    <tr>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Age</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id} className="border-t">
                            <td className="p-3">{user.firstName} {user.lastName}</td>
                            <td className="p-3">{user.email}</td>
                            <td className="p-3">{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex justify-between p-4 ">
                <button
                    disabled={page === 0}
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded disabled:opacity-50"
                >
                    Prev
                </button>
                <button
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default UsersTable;
