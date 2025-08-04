import * as http from "http";

import {
    getFilterEpisodes, 
    getListEpisodes,
    } from'./controllers/podcast-controller'

import { Routes } from "./routes/routes";
import { httpMethod } from "./utils/http-methods";

export const app = async (
    request: http.IncomingMessage, 
    response: http.ServerResponse
    )=>{

    //queryString
     //http://localhost:3333/api/episode?p=flow
    const baseUrl = request.url?.split("?")[0]

    //Listar podcasts
    if(request.method === httpMethod.GET && baseUrl === Routes.LIST){
            await getListEpisodes(request, response);
    }
    //filtrar podcast
    if(request.method === httpMethod.GET && baseUrl === Routes.EPISODE){
            await getFilterEpisodes(request, response)
    }
}