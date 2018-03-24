import axios from 'axios'

// Environment configuration

var endpoint;

if (process.env.NODE_ENV === 'production') {
    //endpoint = 'http://167.99.14.82:3000/lomodeboa/';
    endpoint = 'https://buscarfly/api/';
} else {
    //endpoint = 'http://localhost:3000/lomodeboa/';
    endpoint = 'https://buscarfly/api/';
}


export const APIENDPOINT = endpoint;

export const HTTP = axios.create({
  baseURL: APIENDPOINT
})

