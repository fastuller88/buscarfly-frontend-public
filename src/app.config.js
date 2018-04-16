import axios from 'axios'

// Environment configuration

var endpoint;

if (process.env.NODE_ENV === 'production') {
    //endpoint = 'http://167.99.14.82:3000/lomodeboa/';
    endpoint = 'https://buscarfly.com/api/';
} else {
    //endpoint = 'http://localhost:3000/lomodeboa/';
    endpoint = 'http://localhost:3000/lomodeboa/';
}


export const APIENDPOINT = endpoint;

export const URLWEB = 'https://buscarfly.com/';

export const VALOR_SERVICIO = 1.20;

export const HTTP = axios.create({
  baseURL: APIENDPOINT
})

export const MBOX_ACC_TOKEN = 'EXAMPLE_MAPBOX_TOKEN_NOT_VALID';
