import { Link } from "react-router";

function Home() {
    return (
        <div>
            <h1>Welcome to Movie Catalog</h1>
            <p>Explore our movie collection!</p>

            <Link to="/movies">View Movies</Link>
        </div>
    );
}
export default Home;