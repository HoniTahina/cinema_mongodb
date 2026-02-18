import { Request, Response } from "express";
import Movie, {IMovie} from "../models/movie.model";

export const createMovie = async (req:Request, res: Response) => {
    try {
        const movieData: IMovie = req.body;
        const newMovie = new Movie(movieData);
        const savedMovie = await newMovie.save();
        res.status(201).json(savedMovie);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la création du film", error });
    }
}

export const getAllMovies = async (req: Request, res: Response) => {
    try {
        const movies = await Movie.find();
        res.status(201).json(movies);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération des films", error });
    }
}

export const getMovieById = async (req: Request, res: Response) => {
    try {
        const movieId = req.params.id;
        const movie = await Movie.findById(movieId);
        if (!movie) {
            return res.status(404).json({message: "Film non trouvé"});
        }
        res.status(201).json(movie);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération du film", error });
    }
}

export const updateMovie = async (req: Request, res: Response) => {
    try {
        const movieId = req.params.id;
        const updateMovie = await Movie.findByIdAndUpdate(movieId, req.body, { new: true });
        if (!updateMovie) {
            return res.status(404).json({message: "Film non trouvé"});
        }
        res.status(201).json(updateMovie);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la mise à jour du film", error });
    }
}

export const deleteMovie = async (req: Request, res: Response) => {
    try {
        const movieId = req.params.id;
        const deletedMovie = await Movie.findByIdAndDelete(movieId);
        if (!deletedMovie) {
            return res.status(404).json({message: "Film non trouvé"});
        }
        res.status(201).json({message: "Film supprimé avec succès"});
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression du film", error });
    }
}