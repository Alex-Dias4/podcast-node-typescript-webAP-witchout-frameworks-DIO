import fs from "fs";
import path from "path";

import { podcastModel } from "../models/podcast-model";


const pathData = path.join(__dirname, "../repositories/podcast.json");

export const repoPodcast = async (
    podcastName?:string
): Promise<podcastModel[]> => {

    const LANGUAGE = "utf-8"

    const rawData = fs.readFileSync(pathData, LANGUAGE)
    let jsonFile = JSON.parse(rawData);

    if(podcastName){
        jsonFile = jsonFile.filter(
            (podcast:podcastModel) => podcast.podcastName === podcastName)
    }

    return jsonFile;
}