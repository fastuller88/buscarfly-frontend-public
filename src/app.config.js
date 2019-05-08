import axios from 'axios'

// Environment configuration

var endpoint
let url
let server
let serverTururuta

if (process.env.NODE_ENV === 'production') {
	endpoint = 'https://buscarfly.com/api/'
	url = 'https://buscarfly.com/'
	server = 'https://buscarfly.com/'
	serverTururuta = 'https://tururuta.com/'
} else {
	endpoint = 'http://localhost:3001/lomodeboa/'
	url = 'http://localhost:8081/'
	server = 'http://localhost:3001'
	//serverTururuta = 'https://tururuta.com'
	serverTururuta = 'http://localhost:3001'
}

export const URLWEB = url

export const SERVER = server

export const SERVER_TURURUTA = serverTururuta

export const APIENDPOINT = endpoint

export const VALOR_SERVICIO = 1.20

export const FEED_BANK = {"credit" : 0.045, "debit":0.0224};

export const FEED_PASA = {"credit" : 0.015, "debit":0.005};

export const FEED_BCF = 0.07;

export const IVA = 0.12;

export const APP_NAME = 'buscarfly';

export const TIEMPO_CADUCA = 60

export const HTTP = axios.create({
	baseURL: APIENDPOINT
})

// esto se pone en el create de cada componente
// axios.defaults.headers.common['Authorization'] = "Bearer " +localStorage.getItem('token');

export const MBOX_ACC_TOKEN = 'EXAMPLE_MAPBOX_TOKEN_NOT_VALID'

export const PLACES_ALGOLIA_TOKEN = 'EXAMPLE_GEOCODING_KEY_NOT_VALID'

export const PLACES_ALGOLIA_API_ID = 'plPDIG46ZYXW'

export const KEY_TIMEZONEDB = 'EXAMPLE_VALUE_NOT_VALID'
export const URL_TIMEZINEDB = 'https://api.timezonedb.com/'


export const TOKEN_BCF = 'EXAMPLE_BCF_TOKEN_NOT_VALID'

//const TOKEN_TURURUTA = 'EXAMPLE_BCF_TOKEN_NOT_VALID'

//localhost
// const TOKEN_TURURUTA = 'EXAMPLE_BCF_TOKEN_NOT_VALID'




// export const SERVICE_TOURS = [
//el id se refiere al id de usuario en tururuta
	//{name: "tururuta", token: TOKEN_TURURUTA, url: "https://tururuta.com/api/", id:"5cae26eb201c6d7d7857e316"}
	// {name: "tururuta", token: TOKEN_TURURUTA, url: "http://localhost:3000/lomodeboa/", id: "5cbfd427e127fd901a9ba185"}
	
// ]
