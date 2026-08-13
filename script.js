/* =========================================
   PRELOADER
========================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("preloader")
            .style.display = "none";

    }, 700);

});


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

});


/* =========================================
   DARK MODE
========================================= */

const themeToggle =
    document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon =
        themeToggle.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.className =
            "fa-solid fa-sun";

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        icon.className =
            "fa-solid fa-moon";

        localStorage.setItem(
            "theme",
            "light"
        );

    }

});


if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeToggle.querySelector("i")
        .className = "fa-solid fa-sun";

}


/* =========================================
   TRIP TYPE
========================================= */

const tripTabs =
    document.querySelectorAll(".trip-tab");

const returnField =
    document.querySelector(".return-field");

const addFlightBtn =
    document.getElementById("addFlightBtn");

const multiContainer =
    document.getElementById(
        "multiCityContainer"
    );


let currentTrip = "oneway";


tripTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tripTabs.forEach(t =>
            t.classList.remove("active")
        );

        tab.classList.add("active");

        currentTrip =
            tab.dataset.trip;

        if (currentTrip === "round") {

            returnField.classList.remove(
                "hidden"
            );

            addFlightBtn.classList.add(
                "hidden"
            );

        }

        else if (currentTrip === "multi") {

            returnField.classList.add(
                "hidden"
            );

            addFlightBtn.classList.remove(
                "hidden"
            );

        }

        else {

            returnField.classList.add(
                "hidden"
            );

            addFlightBtn.classList.add(
                "hidden"
            );

        }

    });

});


/* =========================================
   MULTI CITY
========================================= */

let segmentCount = 1;


addFlightBtn.addEventListener(
    "click",
    () => {

        if (segmentCount >= 5) {

            showToast(
                "Maximum 5 flight segments allowed"
            );

            return;

        }

        segmentCount++;

        const row =
            document.createElement("div");

        row.className =
            "flight-row multi-row";

        row.innerHTML = `

            <div class="field">

                <label>
                    From
                </label>

                <input
                    type="text"
                    class="from"
                    placeholder="City / Airport"
                    required>

            </div>

            <button
                type="button"
                class="swap-btn"
                onclick="swapRow(this)">

                <i class="fa-solid fa-arrow-right-arrow-left"></i>

            </button>

            <div class="field">

                <label>
                    To
                </label>

                <input
                    type="text"
                    class="to"
                    placeholder="City / Airport"
                    required>

            </div>

            <div class="field">

                <label>
                    Departure
                </label>

                <input
                    type="date"
                    required>

            </div>

            <button
                type="button"
                class="outline-btn"
                onclick="removeSegment(this)">

                <i class="fa-solid fa-trash"></i>

            </button>

        `;

        multiContainer.appendChild(row);

        showToast(
            "New flight segment added"
        );

    }

);


function removeSegment(button) {

    button.closest(".flight-row").remove();

    segmentCount--;

    showToast(
        "Flight segment removed"
    );

}


function swapRow(button) {

    const row =
        button.closest(".flight-row");

    const from =
        row.querySelector(".from");

    const to =
        row.querySelector(".to");

    [from.value, to.value] =
        [to.value, from.value];

}


function swapAirports() {

    const from =
        document.querySelector(".from");

    const to =
        document.querySelector(".to");

    [from.value, to.value] =
        [to.value, from.value];

}


/* =========================================
   FLIGHT DATA
========================================= */

const flights = [

    {
        airline: "SkyAir",
        code: "SA 201",
        from: "DEL",
        to: "BOM",
        depart: "06:30",
        arrive: "08:45",
        duration: 135,
        durationText: "2h 15m",
        stops: "Non-stop",
        price: 5499
    },

    {
        airline: "IndiFly",
        code: "IF 445",
        from: "DEL",
        to: "BOM",
        depart: "09:15",
        arrive: "11:35",
        duration: 140,
        durationText: "2h 20m",
        stops: "Non-stop",
        price: 4999
    },

    {
        airline: "Global Wings",
        code: "GW 712",
        from: "DEL",
        to: "BOM",
        depart: "12:45",
        arrive: "15:35",
        duration: 170,
        durationText: "2h 50m",
        stops: "1 Stop",
        price: 4299
    },

    {
        airline: "AirNova",
        code: "AN 901",
        from: "DEL",
        to: "BOM",
        depart: "16:20",
        arrive: "18:40",
        duration: 140,
        durationText: "2h 20m",
        stops: "Non-stop",
        price: 6299
    },

    {
        airline: "SkyAir",
        code: "SA 301",
        from: "BLR",
        to: "DEL",
        depart: "07:10",
        arrive: "09:55",
        duration: 165,
        durationText: "2h 45m",
        stops: "Non-stop",
        price: 5799
    },

    {
        airline: "IndiFly",
        code: "IF 502",
        from: "HYD",
        to: "DEL",
        depart: "10:30",
        arrive: "12:55",
        duration: 145,
        durationText: "2h 25m",
        stops: "Non-stop",
        price: 5199
    }

];


let selectedFlight = null;

let selectedSeatValue = null;

let promoDiscount = 0;


/* =========================================
   SEARCH FLIGHTS
========================================= */

const flightForm =
    document.getElementById("flightForm");

flightForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const results =
            document.getElementById(
                "results"
            );

        results.classList.remove(
            "hidden"
        );

        renderFlights(flights);

        results.scrollIntoView({
            behavior: "smooth"
        });

        showToast(
            "Flights searched successfully"
        );

    }
);


/* =========================================
   RENDER FLIGHTS
========================================= */

function renderFlights(data) {

    const list =
        document.getElementById(
            "flightList"
        );

    list.innerHTML = "";

    document.getElementById(
        "resultText"
    ).textContent =
        `${data.length} flights found`;


    if (data.length === 0) {

        list.innerHTML = `

            <div class="flight-card">

                <h3>No flights found</h3>

                <p>
                    Try changing your filters.
                </p>

            </div>

        `;

        return;

    }


    data.forEach((flight, index) => {

        const card =
            document.createElement("div");

        card.className =
            "flight-card";

        card.innerHTML = `

            <div class="flight-top">

                <div class="airline">

                    <div class="airline-logo">

                        <i class="fa-solid fa-plane"></i>

                    </div>

                    <div>

                        <strong>
                            ${flight.airline}
                        </strong>

                        <small>
                            ${flight.code}
                        </small>

                    </div>

                </div>


                <div class="price">

                    <strong>
                        ₹${flight.price.toLocaleString()}
                    </strong>

                    <small>
                        per passenger
                    </small>

                </div>

            </div>


            <div class="flight-route">

                <div class="time">

                    <strong>
                        ${flight.depart}
                    </strong>

                    <small>
                        ${flight.from}
                    </small>

                </div>


                <div class="route-line">

                    <small>
                        ${flight.durationText}
                    </small>

                    <span></span>

                    <small>
                        ${flight.stops}
                    </small>

                </div>


                <div class="time">

                    <strong>
                        ${flight.arrive}
                    </strong>

                    <small>
                        ${flight.to}
                    </small>

                </div>

            </div>


            <div class="flight-actions">

                <button
                    class="outline-btn"
                    onclick="openSeatModal(${index})">

                    <i class="fa-solid fa-chair"></i>

                    Select Seat

                </button>


                <button
                    class="primary-btn"
                    onclick="selectFlight(${index})">

                    Select Flight

                </button>

            </div>

        `;

        list.appendChild(card);

    });

}


/* =========================================
   SELECT FLIGHT
========================================= */

function selectFlight(index) {

    selectedFlight =
        flights[index];

    document.getElementById(
        "summaryFlight"
    ).textContent =
        `${selectedFlight.airline}
         ${selectedFlight.code}`;

    document.getElementById(
        "finalPrice"
    ).textContent =
        `₹${selectedFlight.price.toLocaleString()}`;

    openBookingModal();

}


/* =========================================
   SORTING
========================================= */

document.getElementById(
    "sortFlights"
).addEventListener(
    "change",
    event => {

        let sorted =
            [...flights];

        if (
            event.target.value ===
            "price"
        ) {

            sorted.sort(
                (a,b) =>
                    a.price - b.price
            );

        }

        if (
            event.target.value ===
            "duration"
        ) {

            sorted.sort(
                (a,b) =>
                    a.duration - b.duration
            );

        }

        renderFlights(sorted);

    }
);


/* =========================================
   PRICE FILTER
========================================= */

const priceRange =
    document.getElementById(
        "priceRange"
    );

priceRange.addEventListener(
    "input",
    () => {

        const value =
            Number(priceRange.value);

        document.getElementById(
            "priceValue"
        ).textContent =
            `₹${value.toLocaleString()}`;

        const filtered =
            flights.filter(
                flight =>
                    flight.price <= value
            );

        renderFlights(filtered);

    }
);


/* =========================================
   AIRLINE FILTER
========================================= */

document.querySelectorAll(
    ".airline-filter"
).forEach(filter => {

    filter.addEventListener(
        "change",
        () => {

            const selected =
                [...document.querySelectorAll(
                    ".airline-filter:checked"
                )]
                .map(
                    item =>
                        item.value
                );

            if (
                selected.length === 0
            ) {

                renderFlights(flights);

                return;

            }

            const filtered =
                flights.filter(
                    flight =>
                        selected.includes(
                            flight.airline
                        )
                );

            renderFlights(filtered);

        }
    );

});


function resetFilters() {

    document.querySelectorAll(
        ".airline-filter"
    ).forEach(
        item =>
            item.checked = false
    );

    priceRange.value = 20000;

    document.getElementById(
        "priceValue"
    ).textContent = "₹20,000";

    renderFlights(flights);

    showToast(
        "Filters reset"
    );

}


/* =========================================
   SEAT MAP
========================================= */

function openSeatModal(index) {

    selectedFlight =
        flights[index];

    generateSeats();

    document.getElementById(
        "seatModal"
    ).classList.remove(
        "hidden"
    );

}


function generateSeats() {

    const map =
        document.getElementById(
            "seatMap"
        );

    map.innerHTML = "";

    const occupied = [
        "A2",
        "B4",
        "C1",
        "D5",
        "E2",
        "F6",
        "A6",
        "C4"
    ];


    const letters =
        ["A","B","C","D","E","F"];


    for (
        let row = 1;
        row <= 8;
        row++
    ) {

        letters.forEach(
            letter => {

                const seat =
                    document.createElement(
                        "button"
                    );

                const seatName =
                    `${letter}${row}`;

                seat.className =
                    "seat-btn";

                seat.textContent =
                    seatName;

                if (
                    occupied.includes(
                        seatName
                    )
                ) {

                    seat.classList.add(
                        "occupied"
                    );

                    seat.disabled =
                        true;

                }


                seat.addEventListener(
                    "click",
                    () => {

                        document
                            .querySelectorAll(
                                ".seat-btn.selected"
                            )
                            .forEach(
                                s =>
                                    s.classList.remove(
                                        "selected"
                                    )
                            );

                        seat.classList.add(
                            "selected"
                        );

                        selectedSeatValue =
                            seatName;

                        document.getElementById(
                            "selectedSeat"
                        ).textContent =
                            seatName;

                    }
                );

                map.appendChild(seat);

            }
        );

    }

}


function confirmSeat() {

    if (!selectedSeatValue) {

        showToast(
            "Please select a seat"
        );

        return;

    }

    document.getElementById(
        "summarySeat"
    ).textContent =
        selectedSeatValue;

    closeSeatModal();

    openBookingModal();

    updateTotal();

    showToast(
        `Seat ${selectedSeatValue} selected`
    );

}


function closeSeatModal() {

    document.getElementById(
        "seatModal"
    ).classList.add(
        "hidden"
    );

}


/* =========================================
   BOOKING MODAL
========================================= */

function openBookingModal() {

    document.getElementById(
        "bookingModal"
    ).classList.remove(
        "hidden"
    );

    updateTotal();

}


function closeBookingModal() {

    document.getElementById(
        "bookingModal"
    ).classList.add(
        "hidden"
    );

}


/* =========================================
   PRICE CALCULATION
========================================= */

function updateTotal() {

    if (!selectedFlight)
        return;

    const passengers =
        Number(
            document.getElementById(
                "passengers"
            ).value
        );


    let total =
        selectedFlight.price *
        passengers;


    if (
        document.getElementById(
            "baggage"
        ).checked
    ) {

        total +=
            1500 * passengers;

    }


    if (
        document.getElementById(
            "meal"
        ).checked
    ) {

        total +=
            500 * passengers;

    }


    total -= promoDiscount;


    if (total < 0)
        total = 0;


    document.getElementById(
        "finalPrice"
    ).textContent =
        `₹${total.toLocaleString()}`;

}


document.getElementById(
    "baggage"
).addEventListener(
    "change",
    updateTotal
);


document.getElementById(
    "meal"
).addEventListener(
    "change",
    updateTotal
);


document.getElementById(
    "passengers"
).addEventListener(
    "change",
    updateTotal
);


/* =========================================
   PROMO
========================================= */

function applyPromo() {

    const code =
        document.getElementById(
            "promoCode"
        ).value
        .trim()
        .toUpperCase();


    if (code === "SKY10") {

        promoDiscount = 500;

        updateTotal();

        showToast(
            "₹500 promo discount applied"
        );

    }

    else {

        promoDiscount = 0;

        updateTotal();

        showToast(
            "Invalid promo code"
        );

    }

}


/* =========================================
   BOOKING FORM
========================================= */

document.getElementById(
    "bookingForm"
).addEventListener(
    "submit",
    event => {

        event.preventDefault();


        if (!selectedFlight) {

            showToast(
                "Please select a flight"
            );

            return;

        }


        const booking = {

            id:
                "SKY" +
                Date.now(),

            passenger:
                document.getElementById(
                    "firstName"
                ).value
                +
                " "
                +
                document.getElementById(
                    "lastName"
                ).value,

            email:
                document.getElementById(
                    "email"
                ).value,

            flight:
                selectedFlight.airline
                +
                " "
                +
                selectedFlight.code,

            route:
                selectedFlight.from
                +
                " → "
                +
                selectedFlight.to,

            seat:
                selectedSeatValue ||
                "Not selected",

            price:
                document.getElementById(
                    "finalPrice"
                ).textContent,

            date:
                new Date().toLocaleDateString()

        };


        let history =
            JSON.parse(
                localStorage.getItem(
                    "skybookHistory"
                )
            ) || [];


        history.push(booking);


        localStorage.setItem(
            "skybookHistory",
            JSON.stringify(history)
        );


        closeBookingModal();


        showBookingSuccess(
            booking
        );

    }
);


/* =========================================
   BOOKING SUCCESS
========================================= */

function showBookingSuccess(booking) {

    const modal =
        document.createElement(
            "div"
        );

    modal.className =
        "modal-overlay";

    modal.innerHTML = `

        <div class="modal"
             style="text-align:center">

            <div style="
                font-size:60px;
                color:#22c55e;
                margin-bottom:15px;
            ">

                <i class="fa-solid fa-circle-check"></i>

            </div>

            <span class="section-label">
                BOOKING CONFIRMED
            </span>

            <h2>
                Have a great journey!
            </h2>

            <p style="
                color:var(--muted);
                margin:15px 0;
            ">

                Your booking reference is

            </p>

            <h3 style="
                color:var(--primary);
                margin-bottom:20px;
            ">

                ${booking.id}

            </h3>

            <div class="history-item"
                 style="text-align:left">

                <strong>
                    ${booking.flight}
                </strong>

                <p>
                    ${booking.route}
                </p>

                <p>
                    Passenger:
                    ${booking.passenger}
                </p>

                <p>
                    Seat:
                    ${booking.seat}
                </p>

                <p>
                    Total:
                    ${booking.price}
                </p>

            </div>

            <button
                class="primary-btn"
                style="margin-top:20px"
                onclick="this.closest('.modal-overlay').remove()">

                Done

            </button>

        </div>

    `;

    document.body.appendChild(modal);

}


/* =========================================
   BOOKING HISTORY
========================================= */

function openHistory() {

    const history =
        JSON.parse(
            localStorage.getItem(
                "skybookHistory"
            )
        ) || [];


    const list =
        document.getElementById(
            "historyList"
        );


    if (history.length === 0) {

        list.innerHTML = `

            <div class="no-history">

                <i class="fa-solid fa-plane"
                   style="font-size:40px">
                </i>

                <p>
                    No bookings yet.
                </p>

            </div>

        `;

    }

    else {

        list.innerHTML =
            history
            .slice()
            .reverse()
            .map(
                booking => `

                    <div class="history-item">

                        <strong>
                            ${booking.flight}
                        </strong>

                        <p>
                            ${booking.route}
                        </p>

                        <p>
                            Passenger:
                            ${booking.passenger}
                        </p>

                        <p>
                            Seat:
                            ${booking.seat}
                        </p>

                        <p>
                            Total:
                            ${booking.price}
                        </p>

                        <small>
                            Booking:
                            ${booking.id}
                        </small>

                    </div>

                `
            )
            .join("");

    }


    document.getElementById(
        "historyModal"
    ).classList.remove(
        "hidden"
    );

}


function closeHistory() {

    document.getElementById(
        "historyModal"
    ).classList.add(
        "hidden"
    );

}


/* =========================================
   TOAST
========================================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );

    toast.querySelector(
        "span"
    ).textContent =
        message;

    toast.classList.add(
        "show"
    );


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 3000);

}


/* =========================================
   FAQ
========================================= */

document.querySelectorAll(
    ".faq-question"
).forEach(question => {

    question.addEventListener(
        "click",
        () => {

            const item =
                question.parentElement;

            item.classList.toggle(
                "active"
            );

        }
    );

});


/* =========================================
   NEWSLETTER
========================================= */

document.getElementById(
    "newsletterForm"
).addEventListener(
    "submit",
    event => {

        event.preventDefault();

        showToast(
            "Successfully subscribed!"
        );

        event.target.reset();

    }
);


/* =========================================
   QUICK DESTINATION SEARCH
========================================= */

function quickSearch(destination) {

    document.querySelector(
        "#search"
    ).scrollIntoView({
        behavior: "smooth"
    });


    setTimeout(() => {

        const to =
            document.querySelector(
                ".to"
            );

        to.value =
            destination;

        showToast(
            `${destination} selected`
        );

    }, 500);

}


/* =========================================
   DATE VALIDATION
========================================= */

const today =
    new Date()
    .toISOString()
    .split("T")[0];


document.getElementById(
    "departureDate"
).min = today;


document.getElementById(
    "returnDate"
).min = today;


/* =========================================
   CLOSE MODALS ON BACKDROP
========================================= */

document.querySelectorAll(
    ".modal-overlay"
).forEach(modal => {

    modal.addEventListener(
        "click",
        event => {

            if (
                event.target === modal
            ) {

                modal.classList.add(
                    "hidden"
                );

            }

        }
    );

});


/* =========================================
   INITIAL DATA
========================================= */

console.log(
    "SkyBook Flight Booking Application Loaded"
);

console.log(
    "Hackathon Features:",
    [
        "Multi-City Search",
        "Flight Search",
        "Filters",
        "Sorting",
        "Seat Selection",
        "Passenger Details",
        "Booking",
        "LocalStorage",
        "Dark Mode",
        "Responsive UI"
    ]
);