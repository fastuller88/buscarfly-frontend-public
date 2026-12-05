# Real-time seat selection

[README](../README.md) · [Passenger journey](passenger-journey.md)

## A room represents a departure

The booking route supplies `idTour`. On socket connection, the frontend emits `ROOM` with that identifier. Tururuta staff and BuscarFly passengers viewing the same departure can participate in its event stream. Each view interprets changes for its selected segment.

```mermaid
sequenceDiagram
    participant P as Passenger
    participant B as BuscarFly Frontend
    participant T as Tururuta HTTP API
    participant S as Tururuta Socket.IO
    participant O as Other departure viewers
    B->>S: ROOM(idTour)
    P->>B: Select a seat
    B->>B: Check displayed state and selection count
    B->>T: POST admin/seat/booking
    T-->>B: Reservation response and ticket identifier
    B->>B: Add selected seat and passenger row
    B->>S: SEND_MESSAGE(room, seat)
    S-->>O: MESSAGE(seat)
    O->>O: Interpret booking tracks for the selected segment
    P->>B: Deselect a seat
    B->>T: POST admin/seat/unbooking
    T-->>B: Release response
    B->>S: SEND_MESSAGE(room)
    S-->>O: MESSAGE without a seat number
    O->>T: Reload current segment seats
```

The diagram follows successful HTTP response branches. It is not a concurrency test.

## Browser interpretation

`isTrackPartOfPath()` splits segment names on `" - "` and counts matching stop labels. Two or more matches cause the incoming seat record to be treated as relevant to the displayed segment. This is the algorithm used by the interface, rather than a generic interval formula.

A message with a seat number updates the displayed seats and count. A message without that number triggers a reload through `admin/tour/reload/seats/...`. The seat component distinguishes a local selection, a paid occupied seat and a temporary selection by another viewer through different presentation states.

The view also has a 15-minute timer branch that requests seat cleanup through `admin/tour/seats/.../true`, broadcasts a refresh and opens the timeout dialog. This timer is browser behavior; storage and expiry are handled separately by Tururuta.

## Source references

[src/components/booking/Booking.vue:544](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/booking/Booking.vue#L544) · [src/components/bus_types/Seat.vue:68](https://github.com/fastuller88/buscarfly-frontend-public/blob/13eab4d2eda30c75e65b60efff5b85b668d244ef/src/components/bus_types/Seat.vue#L68)

[Tururuta event documentation](https://github.com/fastuller88/tururuta-backend-public/blob/master/docs/realtime.md).
