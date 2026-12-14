import { movies } from "../data/movies";
import { Link, useSearchParams } from "react-router";

function Movies() {

    const [searchParams, setSearchParams] = useSearchParams();

    const genre = searchParams.get("genre");

    let filteredMovies = movies;

    if (genre) {
        filteredMovies = movies.filter( movie => movie.genre === genre);
    }

    return (
        <div>
            <h1>All Movies</h1>

            <div className="filters">

                <button onClick={() => setSearchParams({})}>
                    All
                </button>

                <button onClick={() => setSearchParams({ genre: "sci-fi" })}>
                    sci-fi
                </button>

                <button onClick={() => setSearchParams({ genre: "animation" })}>
                    animation
                </button>

                <button onClick={() => setSearchParams({ genre: "drama" })}>
                    drama
                </button>

            </div>

            <ul>
                {filteredMovies.map(movie => (
                    <li key={movie.id}>
                        <Link to={`/movies/${movie.id}`}>
                            {movie.title}
                        </Link>
                    </li>
                ))}
            </ul>

            <Link to="/">Back to Home</Link>
        </div>
    );
}

export default Movies;