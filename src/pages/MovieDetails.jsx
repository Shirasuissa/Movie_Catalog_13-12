import { useParams, useNavigate } from "react-router";
import { movies } from "../data/movies";

function MovieDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const movie = movies.find(movie => movie.id === Number(id));

    if (!movie) {

     <div>
        return <h1>"The movie cannot be found."</h1>;

        <button onClick={() => navigate("/movies")}>
            Back
        </button>
    
    </div>
    }

    return (
        <div>
            <h1>{movie.title}</h1>
            <p>Year: {movie.year}</p>
            <p>Genre: {movie.genre}</p>

            <button onClick={() => navigate("/movies")}>
                Back
            </button>
        </div>
    );
}

export default MovieDetails;