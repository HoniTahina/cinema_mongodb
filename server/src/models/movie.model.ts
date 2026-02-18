import mongoose, {Schema} from "mongoose";
export interface IMovie {
    title: string;
    director: string;
    year: number;
    genre: string;
    duration: number;
}

const MovieSchema:Schema = new Schema({
    title: { type: String, required: true },
    director: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true },
    duration: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model<IMovie>('Movie', MovieSchema);