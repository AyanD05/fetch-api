import Loader from "./components/Loader";
import ErrorBanner from "./components/ErrorBanner";
import UserList from "./components/UserList";
import { useFetch } from "./hooks/useFetch";

function App() {

    const {
        data: users,
        loading,
        error,
    } = useFetch("https://jsonplaceholder.typicode.com/users");

    if (loading)
        return <Loader />;

    if (error)
        return <ErrorBanner message={error} />;

    return (
        <div>

            <h1>User List</h1>

            <UserList users={users} />

        </div>
    );
}

export default App;