# Passenger journey and screen guide

[README](../README.md) · [Architecture](architecture.md) · [API connections](api-consumption.md)

## 1. Discover and prepare a search

The home page presents the search form, company discovery and journey information. `SearchMain` obtains the transport-service configuration from BuscarFly and retrieves places directly from Tururuta. The browser stores selected origin and destination, formats dates, validates the search form and constructs the navigation parameters.

The `/bus/:departure/:arrival` page pre-populates the search experience for a city pair. The company page (`/:domain`) obtains company context and available places from Tururuta. Product stages here are described separately from individual router entries; the route inventory below records the actual declarations.

## 2. Find and compare departures

`SearchSchedule` sends origin, destination, company context and date to Tururuta's `schedule/find/` endpoint. The request includes `global: true` in the reviewed search methods. The returned schedules are retained in browser state, then filtered by terminals, departure time and transport type. Map presentation is also assembled in the browser.

The selected result supplies a departure and segment for the booking route. These identifiers refer to a dated journey and the passenger's portion of its itinerary, not just to a physical bus.

## 3. Select seats

The booking view retrieves departure, segment and seat data from Tururuta, then joins the Socket.IO room named by `idTour`. `Seat.vue` checks its displayed state and applies a browser limit of five selected seats before sending a temporary reservation request. A successful response provides the ticket identifier used in the local passenger row.

Deselection calls Tururuta's release endpoint, removes the corresponding passenger row and broadcasts a reload notification. Selection and release are HTTP operations; socket messages update the other viewers. See [real-time selection](realtime.md).

## 4. Enter passengers and review the price

The browser creates one passenger row per selected seat. `Passang` validates the form fields, and `Booking.next()` advances after the passenger forms report validity. The first passenger supplies saved defaults and payer context. When assembling the request, blank names in later rows are filled from the first passenger.

The summary groups passengers by fare category and multiplies each count by its rate from `horario.prices.types[0].types`. `SummaryTrip` combines that subtotal with the configured BuscarFly fee and method fees. It emits the totals to `Booking`; `SummaryPricesTrip` provides a parallel presentation of the fare breakdown.

| Value | Calculation or origin in the frontend |
| --- | --- |
| Fare subtotal | Sum of passenger-category counts multiplied by their fares |
| BuscarFly fee | Subtotal × `fee_bcf`, plus the configured `iva_ecuador` multiplier on that fee |
| Method fee | Sum of configured method rates × subtotal, including any named additional setting |
| Total displayed | Fare subtotal plus the rounded service and method fees |
| `taxes` in emitted summary | The code uses this name for the combined fee amount |

The booking template supplies `modal="debit"` to its summary components. These are client-side calculations and field names; the documentation does not relabel them as server-side validation or independently assessed taxes.

## 5. Submit a booking request

The frontend validates the payment component and acceptance form, then submits passenger, seat, segment, provider, affiliate and payment-summary context to BuscarFly Backend. Its response handlers either display the returned reservation information or show the error state. The success handler reads the booking reference from the first returned passenger record.

[Backend workflow and request contract](https://github.com/fastuller88/buscarfly-backend-public/blob/master/docs/booking-workflow.md).

## 6. Retrieve booking details

`/booking/find` accepts a reservation reference, including the `id` query parameter used by the booking view. `Tickets.vue` requests the stored booking from BuscarFly Backend and presents its ticket details. This is a BuscarFly booking lookup rather than a direct query of Tururuta's seat inventory.

## Route inventory

| Declared route | Component |
| --- | --- |
| `/` | [src/components/Home.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/Home.vue) |
| `/bus/:departure/:arrival` | [src/components/SearchTrips.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/SearchTrips.vue) |
| `/:domain` | [src/components/search/schedule/SearchSchedule.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue) |
| `/:company/booking/tour/:idTour/track/:idTrack` | [src/components/booking/Booking.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue) |
| `/company/faq` | [src/components/Faq.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/Faq.vue) |
| `/company/about-us` | [src/components/we/AboutUs2.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/we/AboutUs2.vue) |
| `/company/terms` | [src/components/we/Terms.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/we/Terms.vue) |
| `/company/privacy` | [src/components/we/Politics.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/we/Politics.vue) |
| `/booking/find` | [src/components/ticket/Tickets.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ticket/Tickets.vue) |
| `*` | [src/components/NotFound.vue](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/NotFound.vue) |

## Source references

- [src/components/search/SearchMain.vue:355](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/SearchMain.vue#L355)
- [src/components/search/schedule/SearchSchedule.vue:610](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L610)
- [src/components/bus_types/Seat.vue:87](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/bus_types/Seat.vue#L87)
- [src/components/booking/Booking.vue:514](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L514)
- [src/components/booking/SummaryTrip.vue:121](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/SummaryTrip.vue#L121)
- [src/components/booking/Booking.vue:682](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L682)
- [src/components/ticket/Tickets.vue:234](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ticket/Tickets.vue#L234)
