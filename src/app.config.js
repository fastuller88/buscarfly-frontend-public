import axios from 'axios'

// Environment configuration

var endpoint;

let url;

if (process.env.NODE_ENV === 'production') {
    //endpoint = 'http://167.99.14.82:3000/lomodeboa/';
    endpoint = 'https://buscarfly.com/api/';
    url = 'https://buscarfly.com/';
} else {
    //endpoint = 'http://localhost:3000/lomodeboa/';
    endpoint = 'http://localhost:3000/lomodeboa/';
    url = 'http://localhost:8080/';
}



export const URLWEB = url;

export const APIENDPOINT = endpoint;

export const VALOR_SERVICIO = 1.20;

export const TIEMPO_CADUCA = 60;

export const HTTP = axios.create({
  baseURL: APIENDPOINT
})

export const MBOX_ACC_TOKEN = 'EXAMPLE_MAPBOX_TOKEN_NOT_VALID';

export const PLACES_ALGOLIA_TOKEN = 'EXAMPLE_GEOCODING_KEY_NOT_VALID';

export const PLACES_ALGOLIA_API_ID = 'plPDIG46ZYXW';


