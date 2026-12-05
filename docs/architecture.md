# Frontend architecture

[README](../README.md) · [Passenger journey](passenger-journey.md)

## Two API destinations

`HTTP` is the configured client for BuscarFly Backend. Calls made with `axios` and `serviceTour.url_service` address the selected transport service, Tururuta in this ecosystem. The service directory comes from BuscarFly's `buscarfly/services` endpoint; the booking component selects its first entry. Socket.IO connects to the Tururuta service for departure events.

| Responsibility | Frontend owner | Collaborating service |
| --- | --- | --- |
| Search input, dates and navigation | `SearchMain.vue` | BuscarFly service directory; Tururuta places |
| Company context and schedules | `SearchSchedule.vue` | Tururuta company places and schedule search |
| Terminal, time and vehicle-type filters | `SearchSchedule.vue` | Filters returned schedules in browser state |
| Seat appearance and selection action | `BusType1.vue`, `Seat.vue` | Tururuta hold and release endpoints |
| Passenger forms and step progression | `Booking.vue`, `Passang.vue` | Browser validation and booking request assembly |
| Price breakdown | `SummaryTrip.vue`, `SummaryPricesTrip.vue` | Tururuta fares plus BuscarFly settings and payment-method definitions |
| Room events and seat reload | `Booking.vue` | Tururuta Socket.IO and seat API |
| Booking submission | `Booking.vue` | BuscarFly booking endpoint |
| Booking lookup | `Tickets.vue` | BuscarFly persisted booking lookup |

## Component map

```mermaid
flowchart TB
    Router["Vue Router"] --> Search["SearchMain and SearchSchedule"]
    Router --> Booking["Booking"]
    Router --> Tickets["Tickets"]
    Booking --> Layout["BusType1 and Seat"]
    Booking --> Pass["Passang"]
    Booking --> Summary["SummaryTrip and SummaryPricesTrip"]
    Booking --> Payment["Payment"]
    Search --> Transport["Tururuta HTTP API"]
    Layout --> Transport
    Booking --> Transport
    Booking <-->|"Departure room"| Socket["Tururuta Socket.IO"]
    Search --> Commercial["BuscarFly HTTP API"]
    Summary --> Commercial
    Booking --> Commercial
    Tickets --> Commercial
```

## State carried across the journey

The route identifies the company, departure (`idTour`) and segment (`idTrack`). The booking view combines that context with a view code, selected seats, passenger rows, provider data and the price summary. Local storage carries search selections and passenger defaults. Vuex supplies shared application state and view-code generation.

Seat responses include segment reservation records (`booking_tracks`). The frontend interprets them when rendering the seat plan and handling real-time changes. A reservation for a different segment is therefore not represented simply as a globally occupied bus seat.

## Source map

- [src/router/index.js](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/router/index.js)
- [src/store.js](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/store.js)
- [src/components/search/SearchMain.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/SearchMain.vue)
- [src/components/search/schedule/SearchSchedule.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue)
- [src/components/booking/Booking.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue)
- [src/components/booking/SummaryTrip.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/SummaryTrip.vue)
- [src/components/bus_types/Seat.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/bus_types/Seat.vue)
- [src/components/ticket/Tickets.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ticket/Tickets.vue)
