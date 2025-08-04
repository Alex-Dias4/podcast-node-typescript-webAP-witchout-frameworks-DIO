import { podcastModel } from "./podcast-model";

export interface podcastTransferModel{
    statusCode: number;
    body: podcastModel[];
}