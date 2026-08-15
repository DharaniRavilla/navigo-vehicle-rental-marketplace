/* =====================================================
   NAVIGO
   SINGLE-PAGE FRONTEND APPLICATION
===================================================== */


/* =====================================================
   VEHICLES
===================================================== */

const vehicles = [

  {
    id: 1,
    name: "Royal Enfield Classic 350",
    type: "bike",
    icon: "🏍️",
    owner: "Rahul Kumar",
    location: "Tirupati",
    price: 899,
    rating: 4.9
  },

  {
    id: 2,
    name: "Honda Activa 6G",
    type: "scooter",
    icon: "🛵",
    owner: "Priya Reddy",
    location: "Tirupati",
    price: 549,
    rating: 4.8
  },

  {
    id: 3,
    name: "Hyundai i20",
    type: "car",
    icon: "🚗",
    owner: "Arjun Rao",
    location: "Tirupati",
    price: 1899,
    rating: 4.8
  },

  {
    id: 4,
    name: "Tata Nexon",
    type: "car",
    icon: "🚙",
    owner: "Kiran Kumar",
    location: "Tirupati",
    price: 2199,
    rating: 4.9
  },

  {
    id: 5,
    name: "Yamaha MT-15",
    type: "bike",
    icon: "🏍️",
    owner: "Sandeep R",
    location: "Tirupati",
    price: 799,
    rating: 4.7
  },

  {
    id: 6,
    name: "Mahindra Thar",
    type: "car",
    icon: "🚙",
    owner: "Vikram Singh",
    location: "Tirupati",
    price: 2999,
    rating: 4.9
  }

];


/* =====================================================
   GLOBAL STATE
===================================================== */

let role =
  localStorage.getItem("navigoRole") || "";

let bookings =
  JSON.parse(
    localStorage.getItem(
      "navigoBookings"
    ) || "[]"
  );

let page =
  new URLSearchParams(
    window.location.search
  ).get("page") ||
  "dashboard";

let selectedVehicle = null;


/* =====================================================
   ROLE INFORMATION
===================================================== */

const roleInfo = {

  renter: {
    label: "RENTER",
    name: "Renter",
    icon: "👤"
  },

  owner: {
    label: "OWNER",
    name: "Owner",
    icon: "🏪"
  },

  admin: {
    label: "ADMIN",
    name: "Admin",
    icon: "🛡️"
  }

};


/* =====================================================
   PAGE NAMES
===================================================== */

const pageNames = {

  dashboard: "Dashboard",

  explore: "Find Vehicles",

  bookings: "My Bookings",

  wishlist: "Wishlist",

  active: "Active Rental",

  handover: "Pickup & Handover",

  returns: "Return Vehicle",

  payments: "Payments & Invoices",

  vehicles: "My Vehicles",

  requests: "Rental Requests",

  calendar: "Availability Calendar",

  earnings: "Earnings",

  payouts: "Payouts",

  verification: "Verification",

  messages: "Messages",

  notifications: "Notifications",

  reviews: "Reviews",

  profile: "My Profile",

  support: "Support",

  users: "Users",

  owners: "Owners",

  renters: "Renters",

  refunds: "Refunds",

  disputes: "Disputes",

  settings: "Settings"

};


/* =====================================================
   NAVIGATION MENUS
===================================================== */

const menus = {

  renter: [

    [
      "MAIN",

      [
        ["dashboard", "🏠", "Dashboard"],
        ["explore", "🔎", "Find Vehicles"],
        ["bookings", "📅", "My Bookings", 3],
        ["wishlist", "❤️", "Wishlist"]
      ]
    ],

    [
      "MY JOURNEY",

      [
        ["active", "🚗", "Active Rental"],
        ["handover", "🤝", "Pickup & Handover"],
        ["returns", "↩️", "Return Vehicle"],
        ["payments", "💳", "Payments & Invoices"]
      ]
    ],

    [
      "ACCOUNT",

      [
        ["messages", "💬", "Messages"],
        ["notifications", "🔔", "Notifications", 3],
        ["reviews", "⭐", "Reviews"],
        ["profile", "👤", "My Profile"],
        ["support", "🛟", "Support"]
      ]
    ]

  ],


  owner: [

    [
      "MAIN",

      [
        ["dashboard", "🏠", "Dashboard"],
        ["vehicles", "🚘", "My Vehicles"],
        ["requests", "📥", "Rental Requests", 2],
        ["active", "🚗", "Active Rentals"]
      ]
    ],

    [
      "OPERATIONS",

      [
        ["calendar", "📅", "Availability Calendar"],
        ["handover", "🤝", "Handover"],
        ["returns", "↩️", "Returns"],
        ["earnings", "💰", "Earnings"],
        ["payouts", "🏦", "Payouts"]
      ]
    ],

    [
      "ACCOUNT",

      [
        ["messages", "💬", "Messages"],
        ["notifications", "🔔", "Notifications"],
        ["reviews", "⭐", "Reviews"],
        ["verification", "🪪", "Verification"],
        ["profile", "👤", "Profile"],
        ["support", "🛟", "Support"]
      ]
    ]

  ],


  admin: [

    [
      "OVERVIEW",

      [
        ["dashboard", "📊", "Dashboard"],
        ["users", "👥", "Users"],
        ["owners", "🏪", "Owners"],
        ["renters", "👤", "Renters"]
      ]
    ],

    [
      "MARKETPLACE",

      [
        ["vehicles", "🚘", "Vehicles"],
        ["verification", "🪪", "Verification", 7],
        ["bookings", "📅", "Bookings"],
        ["active", "🚗", "Active Rentals"]
      ]
    ],

    [
      "MONEY",

      [
        ["payments", "💳", "Payments"],
        ["refunds", "↩️", "Refunds"],
        ["payouts", "🏦", "Owner Payouts"],
        ["earnings", "💰", "Platform Revenue"]
      ]
    ],

    [
      "CONTROL",

      [
        ["disputes", "⚠️", "Disputes"],
        ["reviews", "⭐", "Reviews"],
        ["messages", "💬", "Messages"],
        ["notifications", "🔔", "Notifications"],
        ["settings", "⚙️", "Settings"]
      ]
    ]

  ]

};


/* =====================================================
   SHORT SELECTOR
===================================================== */

const $ =
  selector =>
    document.querySelector(selector);

const $$ =
  selector =>
    [...document.querySelectorAll(selector)];


/* =====================================================
   APPLICATION START
===================================================== */

function boot() {

  if (!role) {

    $("#login")
      .classList
      .remove("hidden");

    $("#app")
      .classList
      .add("hidden");

    return;

  }


  $("#login")
    .classList
    .add("hidden");

  $("#app")
    .classList
    .remove("hidden");


  buildNavigation();

  updateHeader();

  render(page, false);

}


/* =====================================================
   BUILD SIDEBAR
===================================================== */

function buildNavigation() {

  const nav =
    $("#nav");

  nav.innerHTML = "";


  menus[role]
    .forEach(
      ([title, items]) => {

        const titleElement =
          document.createElement(
            "div"
          );

        titleElement.className =
          "nav-title";

        titleElement.textContent =
          title;

        nav.appendChild(
          titleElement
        );


        items.forEach(
          ([pageName, icon, label, badge]) => {

            const button =
              document.createElement(
                "button"
              );

            button.className =
              "nav-item";

            button.dataset.page =
              pageName;


            button.innerHTML = `

              ${icon}

              <span>
                ${label}
              </span>

              ${
                badge
                  ? `<span class="badge">${badge}</span>`
                  : ""
              }

            `;


            button.addEventListener(
              "click",
              () => navigate(pageName)
            );


            nav.appendChild(button);

          }
        );

      }
    );

}


/* =====================================================
   HEADER
===================================================== */

function updateHeader() {

  const info =
    roleInfo[role];


  $("#roleBadge")
    .textContent =
      `${info.icon} ${info.label}`;


  $("#headRole")
    .textContent =
      info.name;

}


/* =====================================================
   NAVIGATION
===================================================== */

function navigate(
  nextPage,
  pushHistory = true
) {

  page =
    nextPage;


  if (pushHistory) {

    const url =
      new URL(
        window.location.href
      );


    url.searchParams.set(
      "page",
      nextPage
    );


    window.history.pushState(
      {
        page: nextPage
      },

      "",

      url
    );

  }


  render(nextPage);


  $("#sidebar")
    .classList
    .remove("open");

}


/* =====================================================
   BROWSER BACK / FORWARD
===================================================== */

window.addEventListener(
  "popstate",
  event => {

    page =
      event.state?.page ||

      new URLSearchParams(
        window.location.search
      ).get("page") ||

      "dashboard";


    render(page);

  }
);


/* =====================================================
   RENDER PAGE
===================================================== */

function render(
  currentPage,
  scroll = true
) {

  page =
    currentPage;


  $$(".nav-item")
    .forEach(
      item => {

        item.classList.toggle(
          "active",

          item.dataset.page ===
            currentPage

        );

      }
    );


  $("#crumb")
    .innerHTML = `

      <span>NAVIGO</span>

      <b>/</b>

      <span>
        ${roleInfo[role].name}
      </span>

      <b>/</b>

      <strong>
        ${
          pageNames[currentPage]
          || "Dashboard"
        }
      </strong>

    `;


  let pageFunction;


  if (role === "renter") {

    pageFunction =
      renterPages[currentPage];

  }

  else if (role === "owner") {

    pageFunction =
      ownerPages[currentPage];

  }

  else {

    pageFunction =
      adminPages[currentPage];

  }


  $("#content")
    .innerHTML =
      pageFunction
        ? pageFunction()
        : dashboard();


  if (scroll) {

    window.scrollTo({

      top: 0,

      behavior: "smooth"

    });

  }

}


/* =====================================================
   DASHBOARD ROUTER
===================================================== */

function dashboard() {

  if (role === "renter") {

    return renterDashboard();

  }


  if (role === "owner") {

    return ownerDashboard();

  }


  return adminDashboard();

}


/* =====================================================
   PAGE HEADER
===================================================== */

function pageHead(
  title,
  description
) {

  return `

    <div class="page-head">

      <div>

        <span class="eyebrow">

          ${roleInfo[role].label}
          WORKSPACE

        </span>

        <h1>
          ${title}
        </h1>

        <p>
          ${description}
        </p>

      </div>

    </div>

  `;

}


/* =====================================================
   STATS
===================================================== */

function stats(data) {

  return `

    <div class="stats">

      ${

        data.map(
          item => `

            <div class="stat">

              <small>
                ${item[0]}
              </small>

              <h2>
                ${item[1]}
              </h2>

              <span class="positive">
                ${item[2]}
              </span>

            </div>

          `
        ).join("")

      }

    </div>

  `;

}


/* =====================================================
   VEHICLE CARD
===================================================== */

function vehicleCard(
  vehicle,
  owner = false
) {

  return `

    <div class="vehicle">

      <div class="vehicle-img">

        <span class="tag">
          ✓ VERIFIED
        </span>

        ${vehicle.icon}

      </div>


      <div class="vehicle-body">

        <h3>
          ${vehicle.name}
        </h3>

        <p>
          👤 ${vehicle.owner}
          · ⭐ ${vehicle.rating}
        </p>

        <p>
          📍 ${vehicle.location}
        </p>


        <div class="vehicle-foot">

          <span>

            <strong>
              ₹${vehicle.price}
            </strong>

            <small>
              /day
            </small>

          </span>


          <button
            class="book"
            data-book="${vehicle.id}"
          >

            ${
              owner
                ? "Manage"
                : "Rent"
            }

          </button>

        </div>

      </div>

    </div>

  `;

}


/* =====================================================
   RENTER DASHBOARD
===================================================== */

function renterDashboard() {

  return `

    <div class="banner">

      <div>

        <span class="eyebrow">
          RENTER DASHBOARD
        </span>

        <h1>
          Good morning, Dharani 👋
        </h1>

        <p>
          Your next journey is
          just a few clicks away.
        </p>

      </div>


      <button
        class="primary"
        data-page="explore"
      >

        Find a Vehicle →

      </button>

    </div>


    ${

      stats([

        [
          "My Bookings",
          bookings.length || 3,
          "↑ 2 this month"
        ],

        [
          "Active Rental",
          "1",
          "Ends 18 Aug"
        ],

        [
          "Total Spent",
          "₹8,420",
          "100% paid"
        ],

        [
          "Reward Points",
          "840",
          "+120 this month"
        ]

      ])

    }


    <div class="two">


      <div class="card">

        <div class="card-head">

          <div>

            <h2>
              Current Rental
            </h2>

            <p>
              Your vehicle is active.
            </p>

          </div>

          <span class="status ok">
            ACTIVE
          </span>

        </div>


        <div class="row">

          <div class="row-main">

            <div class="row-icon">
              🏍️
            </div>

            <div class="row-info">

              <b>
                Royal Enfield Classic 350
              </b>

              <small>
                Rahul Kumar ·
                15 Aug → 18 Aug
              </small>

            </div>

          </div>


          <button
            class="secondary"
            data-page="active"
          >
            Manage
          </button>

        </div>

      </div>



      <div class="card">

        <div class="card-head">

          <div>

            <h2>
              Quick Actions
            </h2>

            <p>
              Common things you need.
            </p>

          </div>

        </div>


        <div class="body quick">

          <button data-page="explore">
            🔎
            <b>Find Vehicle</b>
            <small>Search rides</small>
          </button>

          <button data-page="payments">
            💳
            <b>Payments</b>
            <small>Invoices</small>
          </button>

          <button data-page="handover">
            🤝
            <b>Pickup</b>
            <small>Handover</small>
          </button>

          <button data-page="messages">
            💬
            <b>Messages</b>
            <small>Contact owner</small>
          </button>

        </div>

      </div>

    </div>



    <div class="card">

      <div class="card-head">

        <div>

          <h2>
            Recommended Vehicles
          </h2>

          <p>
            Popular vehicles near Tirupati.
          </p>

        </div>


        <button
          class="secondary"
          data-page="explore"
        >
          View All
        </button>

      </div>


      <div class="body">

        <div class="vehicle-grid">

          ${vehicles
            .slice(0, 3)
            .map(vehicleCard)
            .join("")}

        </div>

      </div>

    </div>

  `;

}


/* =====================================================
   OWNER DASHBOARD
===================================================== */

function ownerDashboard() {

  return `

    <div class="banner">

      <div>

        <span class="eyebrow">
          OWNER DASHBOARD
        </span>

        <h1>
          Good morning, Dharani 👋
        </h1>

        <p>
          Your vehicles are working for you.
        </p>

      </div>


      <button
        class="primary"
        data-page="vehicles"
      >

        Manage Vehicles →

      </button>

    </div>


    ${

      stats([

        [
          "Total Earnings",
          "₹38,450",
          "↑ 18.4%"
        ],

        [
          "Rental Requests",
          "2",
          "Need attention"
        ],

        [
          "My Vehicles",
          "4",
          "3 available"
        ],

        [
          "Rating",
          "4.9 ⭐",
          "Excellent"
        ]

      ])

    }


    <div class="two">


      <div class="card">

        <div class="card-head">

          <div>

            <h2>
              Rental Requests
            </h2>

            <p>
              Renters waiting for your response.
            </p>

          </div>


          <button
            class="secondary"
            data-page="requests"
          >
            View All
          </button>

        </div>


        ${requestRow(
          "Dharani",
          "Royal Enfield Classic 350",
          "₹1,978"
        )}


        ${requestRow(
          "Sneha P.",
          "Honda Activa 6G",
          "₹549"
        )}

      </div>



      <div class="card">

        <div class="card-head">

          <h2>
            This Month
          </h2>

        </div>


        <div class="chart">

          ${
            [45,65,55,82,95]
              .map(
                (height,index) => `

                  <div
                    class="bar"
                    style="height:${height}%"
                  >

                    <span>
                      W${index + 1}
                    </span>

                  </div>

                `
              )
              .join("")
          }

        </div>

      </div>

    </div>



    <div class="card">

      <div class="card-head">

        <div>

          <h2>
            My Vehicles
          </h2>

          <p>
            Your active listings.
          </p>

        </div>


        <button
          class="primary"
          data-page="vehicles"
        >
          + Add Vehicle
        </button>

      </div>


      <div class="body">

        <div class="vehicle-grid">

          ${vehicles
            .slice(0, 3)
            .map(v => vehicleCard(v, true))
            .join("")}

        </div>

      </div>

    </div>

  `;

}


/* =====================================================
   ADMIN DASHBOARD
===================================================== */

function adminDashboard() {

  return `

    <div class="banner">

      <div>

        <span class="eyebrow">
          NAVIGO CONTROL CENTER
        </span>

        <h1>
          Platform Overview
        </h1>

        <p>
          Monitor the entire NAVIGO marketplace.
        </p>

      </div>


      <span class="status ok">
        SYSTEM ONLINE
      </span>

    </div>


    ${

      stats([

        [
          "Total Users",
          "12,840",
          "↑ 8.2%"
        ],

        [
          "Vehicles",
          "2,516",
          "↑ 5.7%"
        ],

        [
          "Bookings",
          "18,942",
          "↑ 12.1%"
        ],

        [
          "Revenue",
          "₹84.2L",
          "↑ 21.3%"
        ]

      ])

    }


    <div class="two">


      <div class="card">

        <div class="card-head">

          <h2>
            Revenue Overview
          </h2>

        </div>


        <div class="chart">

          ${
            [45,60,52,75,65,90,82]
              .map(
                (height,index) => `

                  <div
                    class="bar"
                    style="height:${height}%"
                  >

                    <span>
                      ${["M","T","W","T","F","S","S"][index]}
                    </span>

                  </div>

                `
              )
              .join("")
          }

        </div>

      </div>



      <div class="card">

        <div class="card-head">

          <h2>
            Needs Attention
          </h2>

        </div>


        ${requestRow(
          "Vehicle Verification",
          "7 vehicles pending",
          "7"
        )}


        ${requestRow(
          "Disputes",
          "3 open disputes",
          "3"
        )}


        ${requestRow(
          "Refunds",
          "5 pending refunds",
          "5"
        )}

      </div>

    </div>



    <div class="card">

      <div class="card-head">

        <h2>
          Recent Marketplace Activity
        </h2>

      </div>


      <div class="table-wrap">

        <table>

          <thead>

            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Activity</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>

          </thead>


          <tbody>

            <tr>

              <td>Dharani</td>

              <td>Renter</td>

              <td>Vehicle Booking</td>

              <td>₹1,978</td>

              <td>
                <span class="status ok">
                  PAID
                </span>
              </td>

            </tr>


            <tr>

              <td>Rahul Kumar</td>

              <td>Owner</td>

              <td>Vehicle Listed</td>

              <td>—</td>

              <td>
                <span class="status wait">
                  REVIEW
                </span>
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>

  `;

}


/* =====================================================
   REQUEST ROW
===================================================== */

function requestRow(
  name,
  description,
  amount
) {

  return `

    <div class="row">

      <div class="row-main">

        <div class="row-icon">
          👤
        </div>

        <div class="row-info">

          <b>
            ${name}
          </b>

          <small>
            ${description}
          </small>

          <small>
            ${amount}
          </small>

        </div>

      </div>


      <div>

        <button
          class="secondary"
          data-toast="Request rejected"
        >
          Reject
        </button>


        <button
          class="primary"
          data-toast="Request accepted"
        >
          Accept
        </button>

      </div>

    </div>

  `;

}


/* =====================================================
   RENTER PAGES
===================================================== */

const renterPages = {


  explore: () => `

    ${pageHead(
      "Find Your Vehicle",
      "Browse bikes and cars from verified owners."
    )}


    <div class="card">

      <div class="body form-grid">

        <div class="field">

          <label>
            Location
          </label>

          <input
            id="filterText"
            placeholder="Search Tirupati..."
          >

        </div>


        <div class="field">

          <label>
            Vehicle Type
          </label>

          <select id="filterType">

            <option value="all">
              All
            </option>

            <option value="bike">
              Bike
            </option>

            <option value="scooter">
              Scooter
            </option>

            <option value="car">
              Car
            </option>

          </select>

        </div>

      </div>

    </div>


    <div
      id="vehicleList"
      class="vehicle-grid"
    >

      ${vehicles
        .map(vehicleCard)
        .join("")}

    </div>

  `,


  bookings: () => `

    ${pageHead(
      "My Bookings",
      "Track payment, owner confirmation and rental status."
    )}


    <div class="card">

      ${
        bookings.length

          ?

          bookings
            .map(
              booking => `

                <div class="row">

                  <div class="row-main">

                    <div class="row-icon">
                      ${booking.icon}
                    </div>

                    <div class="row-info">

                      <b>
                        ${booking.vehicle}
                      </b>

                      <small>
                        ${booking.id}
                        ·
                        ${booking.owner}
                      </small>

                      <small>
                        ${booking.date}
                      </small>

                    </div>

                  </div>


                  <strong>
                    ₹${booking.amount}
                  </strong>


                  <span class="status wait">
                    WAITING FOR OWNER
                  </span>

                </div>

              `
            )
            .join("")

          :

          `

            <div class="body">

              No bookings yet.

              Go to
              <b>Find Vehicles</b>
              to create one.

            </div>

          `

      }

    </div>

  `,


  wishlist: () => `

    ${pageHead(
      "Wishlist",
      "Vehicles saved for later."
    )}


    <div class="vehicle-grid">

      ${vehicles
        .slice(0,4)
        .map(vehicleCard)
        .join("")}

    </div>

  `,


  active: () => `

    ${pageHead(
      "Active Rental",
      "Everything you need while using the vehicle."
    )}


    <div class="two">


      <div class="card">

        <div
          class="body"
          style="text-align:center;font-size:90px"
        >

          🏍️

          <h2>
            Royal Enfield Classic 350
          </h2>

          <p>
            Owner: Rahul Kumar
          </p>

        </div>

      </div>


      <div class="card">

        <div class="body">

          <h2>
            Rental Information
          </h2>

          <p>
            📍 Tirupati
          </p>

          <p>
            📅 15 Aug → 18 Aug
          </p>

          <p>
            💳 Payment: Paid
          </p>

          <p>
            🛡️ Protection: Active
          </p>


          <button
            class="primary"
            data-page="returns"
          >

            Return Vehicle

          </button>

        </div>

      </div>

    </div>

  `,


  handover: () => `

    ${pageHead(
      "Pickup & Handover",
      "Complete the vehicle handover safely."
    )}


    <div class="card">

      <div class="body">

        <h2>
          Handover Checklist
        </h2>

        <p>
          ✓ Owner identity verified
        </p>

        <p>
          ✓ Vehicle documents checked
        </p>

        <p>
          ✓ Existing damage photographed
        </p>

        <p>
          ✓ Fuel level recorded
        </p>

        <p>
          ✓ Odometer recorded
        </p>


        <button
          class="primary"
          data-toast="Vehicle received — handover confirmed"
        >

          Confirm Vehicle Received

        </button>

      </div>

    </div>

  `,


  returns: () => `

    ${pageHead(
      "Return Vehicle",
      "Complete your rental return."
    )}


    <div class="card">

      <div class="body">

        <div class="form-grid">

          <div class="field">

            <label>
              Return Location
            </label>

            <input value="Tirupati">

          </div>


          <div class="field">

            <label>
              Odometer
            </label>

            <input
              placeholder="18450"
            >

          </div>


          <div class="field full">

            <label>
              Return Notes
            </label>

            <textarea
              placeholder="Any information for the owner"
            ></textarea>

          </div>

        </div>


        <br>


        <button
          class="primary"
          data-toast="Return request sent to owner"
        >

          Submit Return

        </button>

      </div>

    </div>

  `,


  payments: () => `

    ${pageHead(
      "Payments & Invoices",
      "Your complete NAVIGO payment history."
    )}


    ${stats([

      [
        "Total Spent",
        "₹8,420",
        "All payments successful"
      ],

      [
        "Refunds",
        "₹0",
        "No pending refunds"
      ],

      [
        "Invoices",
        "8",
        "Available"
      ],

      [
        "NAVIGO Credits",
        "₹420",
        "Available"
      ]

    ])}


    <div class="card">

      <div class="card-head">

        <h2>
          Transactions
        </h2>

      </div>


      <div class="table-wrap">

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Vehicle</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>

          </thead>


          <tbody>

            <tr>

              <td>
                PAY-48291
              </td>

              <td>
                Classic 350
              </td>

              <td>
                14 Aug
              </td>

              <td>
                ₹1,978
              </td>

              <td>

                <span class="status ok">
                  PAID
                </span>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>

  `,


  messages: commonMessages,


  notifications: commonNotifications,


  reviews: () => `

    ${pageHead(
      "Reviews",
      "Rate your NAVIGO experience."
    )}


    <div class="card">

      <div class="body">

        <h2>
          Royal Enfield Classic 350
        </h2>

        <p>
          ★★★★★
        </p>

        <textarea
          placeholder="Tell other renters about your experience"
        ></textarea>

        <br><br>

        <button
          class="primary"
          data-toast="Review submitted"
        >

          Submit Review

        </button>

      </div>

    </div>

  `,


  profile: commonProfile,


  support: commonSupport

};


/* =====================================================
   OWNER PAGES
===================================================== */

const ownerPages = {


  vehicles: () => `

    ${pageHead(
      "My Vehicles",
      "Manage your listings, prices and availability."
    )}


    <div class="vehicle-grid">

      ${vehicles
        .map(v => vehicleCard(v,true))
        .join("")}

    </div>

  `,


  requests: () => `

    ${pageHead(
      "Rental Requests",
      "Review and manage renter booking requests."
    )}


    <div class="card">

      ${requestRow(
        "Dharani",
        "Royal Enfield Classic 350",
        "₹1,978"
      )}

      ${requestRow(
        "Sneha P.",
        "Honda Activa 6G",
        "₹549"
      )}

    </div>

  `,


  active: () => `

    ${pageHead(
      "Active Rentals",
      "Vehicles currently with renters."
    )}


    <div class="card">

      ${requestRow(
        "Dharani",
        "Royal Enfield Classic 350",
        "15 Aug → 18 Aug"
      )}

    </div>

  `,


  calendar: () => `

    ${pageHead(
      "Availability Calendar",
      "Control when your vehicles can be rented."
    )}


    <div class="card">

      <div class="body">

        <h2>
          August 2026
        </h2>


        <div class="three">

          ${Array.from(
            {length:31},
            (_,index) => `

              <div
                class="card"
                style="
                  padding:15px;
                  text-align:center;
                "
              >

                ${index + 1}

              </div>

            `
          ).join("")}

        </div>

      </div>

    </div>

  `,


  handover: () => `

    ${pageHead(
      "Vehicle Handover",
      "Complete the renter handover process."
    )}


    <div class="card">

      <div class="body">

        <h2>
          Royal Enfield Classic 350
        </h2>

        <p>
          Renter: Dharani
        </p>

        <p>
          ✓ Identity checked
        </p>

        <p>
          ✓ Licence checked
        </p>

        <p>
          ✓ Vehicle condition recorded
        </p>


        <button
          class="primary"
          data-toast="Handover confirmed"
        >

          Confirm Handover

        </button>

      </div>

    </div>

  `,


  returns: () => `

    ${pageHead(
      "Vehicle Returns",
      "Inspect returned vehicles and complete rentals."
    )}


    <div class="card">

      ${requestRow(
        "Dharani",
        "Royal Enfield Classic 350",
        "Return requested"
      )}

    </div>

  `,


  earnings: () => `

    ${pageHead(
      "Earnings",
      "Track rental income and NAVIGO fees."
    )}


    ${stats([

      [
        "Gross Earnings",
        "₹42,720",
        "This month"
      ],

      [
        "NAVIGO Commission",
        "₹4,270",
        "10%"
      ],

      [
        "Net Earnings",
        "₹38,450",
        "Available"
      ],

      [
        "Pending Payout",
        "₹7,850",
        "Processing"
      ]

    ])}

  `,


  payouts: () => `

    ${pageHead(
      "Payouts",
      "Money transferred to your bank account."
    )}


    <div class="card">

      ${requestRow(
        "HDFC Bank ****4821",
        "₹30,600 · 10 Aug",
        "PAID"
      )}

      ${requestRow(
        "Next payout",
        "₹7,850",
        "PROCESSING"
      )}

    </div>

  `,


  messages: commonMessages,

  notifications: commonNotifications,

  reviews: commonReviews,

  verification: commonVerification,

  profile: commonProfile,

  support: commonSupport

};


/* =====================================================
   ADMIN PAGES
===================================================== */

const adminPages = {


  users: commonUsers,

  owners: commonUsers,

  renters: commonUsers,


  vehicles: () => `

    ${pageHead(
      "Vehicle Management",
      "Monitor every vehicle on NAVIGO."
    )}


    <div class="vehicle-grid">

      ${vehicles
        .map(v => vehicleCard(v,true))
        .join("")}

    </div>

  `,


  verification: commonVerification,


  bookings: renterPages.bookings,


  active: ownerPages.active,


  payments: renterPages.payments,


  refunds: () => `

    ${pageHead(
      "Refund Center",
      "Manage renter refunds."
    )}


    <div class="card">

      ${requestRow(
        "NVG-48291",
        "Dharani · Owner rejected",
        "₹1,978"
      )}

    </div>

  `,


  payouts: ownerPages.payouts,


  earnings: () => `

    ${pageHead(
      "Platform Revenue",
      "Monitor NAVIGO commission."
    )}


    ${stats([

      [
        "Gross GMV",
        "₹8.42Cr",
        "This month"
      ],

      [
        "Commission",
        "₹84.2L",
        "10%"
      ],

      [
        "Refunds",
        "₹2.1L",
        "Processed"
      ],

      [
        "Net Revenue",
        "₹82.1L",
        "Healthy"
      ]

    ])}

  `,


  disputes: () => `

    ${pageHead(
      "Disputes",
      "Resolve renter and owner issues."
    )}


    <div class="card">

      ${requestRow(
        "DIS-1024",
        "Vehicle damage dispute",
        "OPEN"
      )}

    </div>

  `,


  reviews: commonReviews,

  messages: commonMessages,

  notifications: commonNotifications,


  settings: () => `

    ${pageHead(
      "Platform Settings",
      "Manage NAVIGO system configuration."
    )}


    <div class="card">

      <div class="body">

        <p>
          Payment Gateway
          <span class="status wait">
            DEMO
          </span>
        </p>

        <p>
          Notifications
          <span class="status ok">
            ENABLED
          </span>
        </p>

        <p>
          Marketplace
          <span class="status ok">
            ONLINE
          </span>
        </p>

      </div>

    </div>

  `

};


/* =====================================================
   COMMON PAGES
===================================================== */

function commonUsers() {

  return `

    ${pageHead(
      "Users",
      "Manage every NAVIGO account."
    )}


    <div class="card">

      <div class="table-wrap">

        <table>

          <thead>

            <tr>

              <th>
                Name
              </th>

              <th>
                Role
              </th>

              <th>
                Joined
              </th>

              <th>
                Bookings
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>


          <tbody>

            <tr>

              <td>
                Dharani
              </td>

              <td>
                Renter
              </td>

              <td>
                Aug 2026
              </td>

              <td>
                8
              </td>

              <td>

                <span class="status ok">
                  Active
                </span>

              </td>

            </tr>


            <tr>

              <td>
                Rahul Kumar
              </td>

              <td>
                Owner
              </td>

              <td>
                Jul 2026
              </td>

              <td>
                24
              </td>

              <td>

                <span class="status ok">
                  Active
                </span>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>

  `;

}


function commonVerification() {

  return `

    ${pageHead(
      "Verification Center",
      "Verify owners and vehicles before marketplace access."
    )}


    <div class="three">

      <div class="card">

        <div class="body">

          <h2>
            Owner Identity
          </h2>

          <p>
            4 pending
          </p>

          <span class="status wait">
            PENDING
          </span>

        </div>

      </div>


      <div class="card">

        <div class="body">

          <h2>
            Driving Licence
          </h2>

          <p>
            3 pending
          </p>

          <span class="status wait">
            PENDING
          </span>

        </div>

      </div>


      <div class="card">

        <div class="body">

          <h2>
            Vehicle Documents
          </h2>

          <p>
            7 pending
          </p>

          <span class="status wait">
            PENDING
          </span>

        </div>

      </div>

    </div>

  `;

}


function commonMessages() {

  return `

    ${pageHead(
      "Messages",
      "Communicate safely through NAVIGO."
    )}


    <div class="card">

      ${requestRow(
        "Rahul Kumar",
        "I will meet you at pickup at 10 AM.",
        "OWNER"
      )}


      ${requestRow(
        "NAVIGO Support",
        "Your booking has been confirmed.",
        "SUPPORT"
      )}

    </div>

  `;

}


function commonNotifications() {

  return `

    ${pageHead(
      "Notifications",
      "Booking, payment and account updates."
    )}


    <div class="card">

      ${requestRow(
        "Payment successful",
        "Your NAVIGO payment was received.",
        "2 min ago"
      )}


      ${requestRow(
        "New rental request",
        "A renter requested your vehicle.",
        "10 min ago"
      )}

    </div>

  `;

}


function commonReviews() {

  return `

    ${pageHead(
      "Reviews & Ratings",
      "See what the NAVIGO community says."
    )}


    <div class="card">

      <div class="body">

        <h2>
          Royal Enfield Classic 350
        </h2>

        <p>
          ⭐⭐⭐⭐⭐
        </p>

        <p>
          "Vehicle was clean and owner was helpful."
        </p>

      </div>

    </div>

  `;

}


function commonProfile() {

  return `

    ${pageHead(
      "My Profile",
      "Manage your account and verification."
    )}


    <div class="two">


      <div class="card">

        <div class="body">

          <h2>
            Dharani
          </h2>


          <div class="form-grid">


            <div class="field">

              <label>
                Full Name
              </label>

              <input
                value="Dharani"
              >

            </div>


            <div class="field">

              <label>
                Mobile
              </label>

              <input
                value="+91 XXXXX XXXXX"
              >

            </div>


            <div class="field full">

              <label>
                Email
              </label>

              <input
                value="dharani@example.com"
              >

            </div>


          </div>


          <br>


          <button
            class="primary"
            data-toast="Profile saved"
          >

            Save Changes

          </button>

        </div>

      </div>


      <div class="card">

        <div class="body">

          <h2>
            Account Verification
          </h2>

          <p>
            ✓ Mobile verified
          </p>

          <p>
            ✓ Email verified
          </p>

          <p>
            ⏳ Identity verification pending
          </p>

        </div>

      </div>

    </div>

  `;

}


function commonSupport() {

  return `

    ${pageHead(
      "Help & Support",
      "We're here to help."
    )}


    <div class="three">


      <div class="card">

        <div class="body">

          <h2>
            💬 Chat Support
          </h2>

          <p>
            Talk to NAVIGO support.
          </p>

          <button
            class="primary"
            data-toast="Support chat opened"
          >

            Start Chat

          </button>

        </div>

      </div>


      <div class="card">

        <div class="body">

          <h2>
            📞 Contact
          </h2>

          <p>
            Get help with your booking.
          </p>

          <button
            class="secondary"
            data-toast="Support request created"
          >

            Request Help

          </button>

        </div>

      </div>

    </div>

  `;

}


/* =====================================================
   LOGIN
===================================================== */

document.addEventListener(
  "click",
  event => {


    const loginButton =
      event.target.closest(
        "[data-login]"
      );


    if (loginButton) {

      role =
        loginButton.dataset.login;


      localStorage.setItem(
        "navigoRole",
        role
      );


      const url =
        new URL(
          window.location.href
        );


      url.searchParams.set(
        "page",
        "dashboard"
      );


      window.history.replaceState(
        {
          page: "dashboard"
        },
        "",
        url
      );


      page =
        "dashboard";


      boot();

      return;

    }


    const pageButton =
      event.target.closest(
        "[data-page]"
      );


    if (pageButton) {

      navigate(
        pageButton.dataset.page
      );

      return;

    }


    const bookingButton =
      event.target.closest(
        "[data-book]"
      );


    if (bookingButton) {

      openBooking(
        Number(
          bookingButton.dataset.book
        )
      );

      return;

    }


    const toastButton =
      event.target.closest(
        "[data-toast]"
      );


    if (toastButton) {

      showToast(
        toastButton.dataset.toast
      );

    }

  }
);


/* =====================================================
   LOGOUT
===================================================== */

$("#logout")
  .addEventListener(
    "click",
    () => {

      localStorage.removeItem(
        "navigoRole"
      );

      role = "";

      window.location.href =
        window.location.pathname;

    }
  );


/* =====================================================
   MOBILE MENU
===================================================== */

$("#menu")
  .addEventListener(
    "click",
    () => {

      $("#sidebar")
        .classList
        .toggle("open");

    }
  );


/* =====================================================
   SEARCH
===================================================== */

$("#search")
  .addEventListener(
    "keydown",
    event => {

      if (
        event.key === "Enter" &&
        role === "renter"
      ) {

        navigate("explore");

      }

    }
  );


/* =====================================================
   FILTER
===================================================== */

document.addEventListener(
  "input",
  event => {

    if (
      event.target.id ===
        "filterText" ||

      event.target.id ===
        "filterType"
    ) {

      filterVehicles();

    }

  }
);


function filterVehicles() {

  const text =
    (
      $("#filterText")
        ?.value || ""
    )
      .toLowerCase();


  const type =
    $("#filterType")
      ?.value || "all";


  const filtered =
    vehicles.filter(
      vehicle => {

        const searchable =
          (
            vehicle.name +
            " " +
            vehicle.location +
            " " +
            vehicle.owner
          )
            .toLowerCase();


        return (

          searchable.includes(text) &&

          (
            type === "all" ||
            vehicle.type === type
          )

        );

      }
    );


  const list =
    $("#vehicleList");


  if (!list) {

    return;

  }


  list.innerHTML =

    filtered.length

      ?

      filtered
        .map(vehicleCard)
        .join("")

      :

      `

        <div class="card">

          <div class="body">

            No vehicles found.

          </div>

        </div>

      `;

}


/* =====================================================
   BOOKING MODAL
===================================================== */

function openBooking(
  vehicleId
) {

  selectedVehicle =
    vehicles.find(
      vehicle =>
        vehicle.id === vehicleId
    );


  $("#modalBox")
    .innerHTML = `

      <div class="modal-top">

        <div>

          <span class="eyebrow">
            BOOK VEHICLE
          </span>

          <h2>
            ${selectedVehicle.name}
          </h2>

        </div>


        <button
          class="close"
          id="closeModal"
        >
          ×
        </button>

      </div>


      <div
        class="body"
        style="
          background:#f8f9fc;
          border-radius:12px;
        "
      >

        <div
          style="
            font-size:55px;
          "
        >

          ${selectedVehicle.icon}

        </div>


        <b>
          Owner:
          ${selectedVehicle.owner}
        </b>


        <p>
          ⭐ ${selectedVehicle.rating}
          ·
          📍 ${selectedVehicle.location}
        </p>

      </div>


      <br>


      <div class="form-grid">


        <div class="field">

          <label>
            Pickup Date
          </label>

          <input
            type="date"
            id="pickup"
          >

        </div>


        <div class="field">

          <label>
            Return Date
          </label>

          <input
            type="date"
            id="return"
          >

        </div>


        <div class="field full">

          <label>
            Pickup Location
          </label>

          <input
            value="${selectedVehicle.location}"
            id="loc"
          >

        </div>

      </div>


      <br>


      <div class="card">

        <div class="body">

          <b>
            ₹${selectedVehicle.price}/day
            + ₹90 service fee
          </b>

          <h2>
            Estimated total:
            ₹${selectedVehicle.price + 90}
          </h2>

        </div>

      </div>


      <button
        class="primary"
        id="payBtn"
        style="
          width:100%;
          margin-top:15px;
        "
      >

        Continue to Payment →

      </button>

    `;


  $("#modal")
    .classList
    .add("show");


  $("#closeModal")
    .onclick =
      closeModal;


  $("#payBtn")
    .onclick =
      paymentModal;

}


/* =====================================================
   PAYMENT
===================================================== */

function paymentModal() {

  $("#modalBox")
    .innerHTML = `

      <div class="modal-top">

        <h2>
          Secure Payment
        </h2>


        <button
          class="close"
          id="closeModal"
        >
          ×
        </button>

      </div>


      <p>
        Total payable
      </p>


      <h1>
        ₹${selectedVehicle.price + 90}
      </h1>


      <div class="field">

        <label>
          Payment Method
        </label>

        <select>

          <option>
            UPI
          </option>

          <option>
            Credit / Debit Card
          </option>

          <option>
            NAVIGO Wallet
          </option>

        </select>

      </div>


      <br>


      <div class="field">

        <label>
          Payment Details
        </label>

        <input
          placeholder="Enter demo payment details"
        >

      </div>


      <br>


      <button
        class="primary"
        id="confirmPay"
        style="
          width:100%;
        "
      >

        Pay ₹${selectedVehicle.price + 90}

      </button>

    `;


  $("#closeModal")
    .onclick =
      closeModal;


  $("#confirmPay")
    .onclick =
      completeBooking;

}


/* =====================================================
   COMPLETE BOOKING
===================================================== */

function completeBooking() {

  const booking = {

    id:
      "NVG-" +
      Math.floor(
        10000 +
        Math.random() *
        90000
      ),

    vehicle:
      selectedVehicle.name,

    icon:
      selectedVehicle.icon,

    owner:
      selectedVehicle.owner,

    amount:
      selectedVehicle.price +
      90,

    date:
      `${
        $("#pickup")?.value ||
        "15 Aug 2026"
      }
      →
      ${
        $("#return")?.value ||
        "17 Aug 2026"
      }`

  };


  bookings.push(
    booking
  );


  localStorage.setItem(
    "navigoBookings",
    JSON.stringify(bookings)
  );


  closeModal();


  showToast(
    "Payment successful ✓ Booking sent to owner"
  );


  navigate(
    "bookings"
  );

}


/* =====================================================
   MODAL CLOSE
===================================================== */

function closeModal() {

  $("#modal")
    .classList
    .remove("show");

}


$("#modal")
  .addEventListener(
    "click",
    event => {

      if (
        event.target.id ===
        "modal"
      ) {

        closeModal();

      }

    }
  );


/* =====================================================
   TOAST
===================================================== */

function showToast(
  message
) {

  const toast =
    $("#toast");


  toast.textContent =
    message;


  toast.classList.add(
    "show"
  );


  setTimeout(
    () => {

      toast.classList.remove(
        "show"
      );

    },

    3000

  );

}


/* =====================================================
   START NAVIGO
===================================================== */

boot();