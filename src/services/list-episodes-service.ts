import { podcastTransferModel } from "../models/podcast-transfer-model";
import { repoPodcast } from "../repositories/podcast-repositories"
import { statusCode } from "../utils/status-code";



export const serviceListEpisode = async ():Promise<podcastTransferModel> =>{
    //define a interface de retorno
    let responseFormat: podcastTransferModel = {
        statusCode: 0,
        body: [],
    };
    
    const data = await repoPodcast()
    
    //verifico se tem conteudo
    responseFormat.statusCode = data.length !== 0 ? statusCode.OK : statusCode.NO_CONTENT

    responseFormat.body = data;
    
    return responseFormat
}