<p align="center">
  <img src="docs/assets/buscarfly-logo.svg" width="300" alt="BuscarFly" />
</p>

# BuscarFly Frontend

**The passenger journey, connected to transport operations.**

BuscarFly brings company discovery, journey search, seat selection and booking lookup into a public web interface. It connects passengers to the routes and scheduled departures managed in Tururuta.

[Passenger journey](docs/passenger-journey.md) · [Architecture](docs/architecture.md) · [API connections](docs/api-consumption.md) · [Transport Platform](https://github.com/fastuller88/transport-platform)

## Explore the experience

| Discover | Choose | Review | Retrieve |
| --- | --- | --- | --- |
| Browse companies and journey information | Search departures and select seats for a segment | Enter passenger details and review prices | Open booking details with a reservation reference |

```mermaid
flowchart LR
    Discover["Companies and places"] --> Search["Departure search"]
    Search --> Seats["Seats and passengers"]
    Seats --> Review["Price summary and booking request"]
    Review --> Lookup["Booking reference and ticket lookup"]
```

This is the product journey. The [screen guide](docs/passenger-journey.md) maps its stages to the routes and components in the repository.

## How the components work together

```mermaid
flowchart TB
    UI["BuscarFly Frontend"] -->|"Services, affiliates, settings and bookings"| BCF["BuscarFly Backend"]
    UI -->|"Places, schedules and seat reservations"| TR["Tururuta Backend"]
    UI <-->|"Seat-selection events by departure"| RT["Tururuta Socket.IO"]
    Local["Filters, passenger forms, fare summary and view state"] --> UI
    BCF -.->|"Booking coordination"| TR
```

The frontend orchestrates calls to both backends. It filters results, manages the selected seats and passenger forms, and calculates the displayed fare breakdown. Tururuta supplies transport inventory and seat operations; BuscarFly Backend supplies commercial configuration and booking-record services.

## Documentation

- [Passenger journey and screen guide](docs/passenger-journey.md)
- [Architecture and responsibility map](docs/architecture.md)
- [API consumption and source references](docs/api-consumption.md)
- [Real-time seat selection](docs/realtime.md)
- [BuscarFly Backend documentation](https://github.com/fastuller88/buscarfly-backend-public/blob/master/README.md)
- [Tururuta operator manual](https://github.com/fastuller88/tururuta-frontend-public/blob/master/docs/user-manual.md)

## Technology

Vue 2, Vue Router, Vuex, Axios, Vuetify, Socket.IO Client and Moment support the interface. Locale dictionaries are provided in Spanish, English and French. The original Webpack scaffold declares `npm run dev` and `npm run build`; these are repository commands, not a verified setup procedure.

## Documentation sources

This documentation follows source revision `13eab4d2eda30c75e65b60efff5b85b668d244ef`. It describes source-defined responsibilities and response-driven flows, rather than reporting a runtime test. The logo is exported from the existing `static/img/icons/buscarfly.vue` component. The reviewed tree does not include a dedicated user manual or screenshot gallery comparable to Tururuta's; the diagrams and screen guide document the interface without substituting Tururuta screenshots for BuscarFly screens.

## Configuration

See the [configuration reference](docs/configuration.md) before preparing an isolated demonstration.

## License

Project-authored code and documentation are available under the [ISC License](LICENSE). Third-party dependencies and assets retain their respective licenses and notices; the project license does not relicense them.
