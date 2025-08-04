import { podcastTransferModel } from "../models/podcast-transfer-model";
import { repoPodcast } from "../repositories/podcast-repositories";
import { statusCode } from "../utils/status-code";

export const serviceFilterEpisode = async (
    podcastName: string | undefined
):Promise<podcastTransferModel>  =>{

    //define a interface de retorno
    let responseFormat: podcastTransferModel = {
        statusCode: 0,
        body: [],
    };

    //Buscando os dados
    const queryString = podcastName?.split("p=")[1] || ""
    const data = await repoPodcast(queryString);
    
    //verifico se tem conteudo
    responseFormat.statusCode = data.length !== 0 ? statusCode.OK : statusCode.NO_CONTENT

    responseFormat.body = data;

    return responseFormat;
}