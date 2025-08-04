import {IncomingMessage, ServerResponse} from 'http';

import {serviceListEpisode} from '../services/list-episodes-service'
import { serviceFilterEpisode } from '../services/filter-episodes-service';
import { contentType } from '../utils/content-type';
import { podcastTransferModel } from '../models/podcast-transfer-model';

//controler de buscar espisodios
export const getListEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) =>{
    const content: podcastTransferModel = await serviceListEpisode();

    res.writeHead(content.statusCode, {'content-type': contentType.JSON});
    res.write(JSON.stringify(content.body));
    res.end();
}

//controler de filtrar episodios
export const getFilterEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) => {
     const content:podcastTransferModel = await serviceFilterEpisode(req.url);

    res.writeHead(content.statusCode, {'content-type': contentType.JSON});
    res.write(JSON.stringify(content.body));
    res.end();
}