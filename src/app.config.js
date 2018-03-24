import axios from 'axios'

// Environment configuration

var endpoint;

if (process.env.NODE_ENV === 'production') {
    endpoint = 'http://localhost:3000/lomodeboa/';
} else {
    endpoint = 'http://localhost:3000/lomodeboa/';
}


export const APIENDPOINT = endpoint;

export const HTTP = axios.create({
  baseURL: APIENDPOINT
})

