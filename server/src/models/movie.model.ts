import mongoose, {Schema} from "mongoose";
export interface IMovie {
    title: string;
    director: string;
    year: number;
    genre: string;
    duration: number;
    poster?: string;
    description?: string;
}

const MovieSchema:Schema = new Schema({
    title: { type: String, required: true },
    director: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true },
    duration: { type: Number, required: true },
    poster: { type: String },
    description: { type: String }
}, { timestamps: true });

export default mongoose.model<IMovie>('Movie', MovieSchema);