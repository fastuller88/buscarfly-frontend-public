# Frontend API consumption

[README](../README.md) · [Architecture](architecture.md)

Paths below retain the source prefix `/lomodeboa`. Deployment configuration may select another base URL. `:dynamic` denotes a value assembled by the client, not a literal endpoint parameter name. No credentials or environment addresses are included.

The inventory contains 37 call sites. A route-connected file establishes a static import relationship, not proof that every method runs. Calls without a matching route in the reviewed backend are retained as source references, not described as functional passenger endpoints.

## Calls mapped to backend routes

| Method and client path | Destination | Source |
| --- | --- | --- |
| `GET /lomodeboa/buscarfly/trips` | BuscarFly Backend | [src/components/HomeBelowFold.vue:440](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L440) |
| `GET /lomodeboa/global/list/companies` | Tururuta Backend | [src/components/HomeBelowFold.vue:457](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L457) |
| `POST /lomodeboa/global/all/tours` | Tururuta Backend (invocation in service initialization is commented) | [src/components/HomeBelowFold.vue:482](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L482) |
| `GET /lomodeboa/buscarfly/services` | BuscarFly Backend | [src/components/HomeBelowFold.vue:513](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L513) |
| `POST /lomodeboa/admin/seat/booking` | Tururuta Backend | [src/components/bus_types/Seat.vue:118](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/bus_types/Seat.vue#L118) |
| `POST /lomodeboa/admin/seat/unbooking` | Tururuta Backend | [src/components/bus_types/Seat.vue:157](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/bus_types/Seat.vue#L157) |
| `GET /lomodeboa/admin/tour/reload/seats/:dynamic/:dynamic/:dynamic/:dynamic` | Tururuta Backend | [src/components/booking/Booking.vue:636](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L636) |
| `POST /lomodeboa/buscarfly/booking` | BuscarFly Backend | [src/components/booking/Booking.vue:771](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L771) |
| `GET /lomodeboa/admin/tour/seats/:dynamic/:dynamic/:dynamic/:dynamic/true` | Tururuta Backend | [src/components/booking/Booking.vue:866](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L866) |
| `GET /lomodeboa/buscarfly/find/affiliate/:dynamic` | BuscarFly Backend | [src/components/booking/Booking.vue:934](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L934) |
| `GET /lomodeboa/buscarfly/services` | BuscarFly Backend | [src/components/booking/Booking.vue:950](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L950) |
| `GET /lomodeboa/admin/tour/seats/:dynamic/:dynamic/:dynamic/:dynamic/true` | Tururuta Backend | [src/components/booking/Booking.vue:1008](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L1008) |
| `GET /lomodeboa/buscarfly/settings` | BuscarFly Backend | [src/components/booking/SummaryTrip.vue:201](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/SummaryTrip.vue#L201) |
| `GET /lomodeboa/buscarfly/settings` | BuscarFly Backend | [src/components/booking/SummaryPricesTrip.vue:201](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/SummaryPricesTrip.vue#L201) |
| `GET /lomodeboa/buscarfly/createsitemapxmlbcf` | BuscarFly Backend | [src/components/search/SearchMain.vue:383](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/SearchMain.vue#L383) |
| `GET /lomodeboa/buscarfly/services` | BuscarFly Backend | [src/components/search/SearchMain.vue:398](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/SearchMain.vue#L398) |
| `GET /lomodeboa/places` | Tururuta Backend | [src/components/search/SearchMain.vue:424](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/SearchMain.vue#L424) |
| `POST /lomodeboa/schedule/find/` | Tururuta Backend | [src/components/search/schedule/SearchSchedule.vue:629](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L629) |
| `POST /lomodeboa/schedule/find/` | Tururuta Backend | [src/components/search/schedule/SearchSchedule.vue:697](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L697) |
| `GET /lomodeboa/company/places/domain/:dynamic` | Tururuta Backend | [src/components/search/schedule/SearchSchedule.vue:877](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L877) |
| `GET /lomodeboa/places` | Tururuta Backend | [src/components/search/schedule/SearchSchedule.vue:908](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L908) |
| `GET /lomodeboa/buscarfly/services` | BuscarFly Backend | [src/components/search/schedule/SearchSchedule.vue:927](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/search/schedule/SearchSchedule.vue#L927) |
| `GET /lomodeboa/buscarfly/booking/find/:dynamic` | BuscarFly Backend | [src/components/ticket/Tickets.vue:247](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ticket/Tickets.vue#L247) |

## Additional source call sites

These entries are kept outside the mapped passenger contract. Store actions and files not connected to the reviewed router are identified explicitly.

| Method and path | Source context | Source |
| --- | --- | --- |
| `POST /lomodeboa/user` | Vuex action; UI dispatch not established | [src/store.js:79](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/store.js#L79) |
| `GET /lomodeboa/user/auth/:dynamic/:dynamic` | Vuex action; UI dispatch not established | [src/store.js:116](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/store.js#L116) |
| `GET /lomodeboa/user/token/:dynamic` | Vuex action; UI dispatch not established | [src/store.js:172](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/store.js#L172) |
| `GET /lomodeboa/user/token/:dynamic` | Vuex action; UI dispatch not established | [src/store.js:251](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/store.js#L251) |
| `POST /lomodeboa/users.json?auth=:dynamic` | Vuex action; UI dispatch not established | [src/store.js:331](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/store.js#L331) |
| `GET /lomodeboa/users.json?auth=:dynamic` | Vuex action; UI dispatch not established | [src/store.js:339](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/store.js#L339) |
| `GET /lomodeboa/holiday/next` | Method in a route-connected component; backend route not mapped | [src/components/SearchTrips.vue:218](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/SearchTrips.vue#L218) |
| `GET /lomodeboa/companies/trayectos/:dynamic/:dynamic` | Outside the reviewed router import graph | [src/components/ResultadoBusqueda.vue:499](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ResultadoBusqueda.vue#L499) |
| `GET /lomodeboa/places/:dynamic/:dynamic` | Outside the reviewed router import graph | [src/components/ResultadoBusqueda.vue:559](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ResultadoBusqueda.vue#L559) |
| `GET /lomodeboa/places/:dynamic/:dynamic` | Outside the reviewed router import graph | [src/components/ResultadoBusqueda.vue:563](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ResultadoBusqueda.vue#L563) |
| `GET /lomodeboa/places` | Outside the reviewed router import graph | [src/components/ResultadoBusqueda.vue:698](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/ResultadoBusqueda.vue#L698) |
| `GET /lomodeboa/holiday/next` | Method in a route-connected component; backend route not mapped | [src/components/Home.vue:188](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/Home.vue#L188) |
| `GET /lomodeboa/holiday/next` | Method in a route-connected component; backend route not mapped | [src/components/HomeBelowFold.vue:503](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/HomeBelowFold.vue#L503) |
| `POST /lomodeboa/booking` | Outside the reviewed router import graph | [src/components/schedule/ScheduleCard.vue:194](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/schedule/ScheduleCard.vue#L194) |

## Reading the contracts

- [BuscarFly API reference](https://github.com/fastuller88/buscarfly-backend-public/blob/master/docs/api-reference.md) covers service discovery, affiliates, settings and bookings.
- [Tururuta API reference](https://github.com/fastuller88/tururuta-backend-public/blob/master/docs/api-reference.md) covers transport inventory and seat operations.
- [Real-time events](realtime.md) supplement HTTP updates; they do not replace the reservation requests.
