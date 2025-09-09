const express = require("express");
const app = express;
const PORT = 3005;

const data = {
    ships: [
{id: 401, name: "MSC Meraviglia", type: "Cruise Ship", gross_tonnage: "171598", year_built: "2017", operator: "MSC Cruises", home_port: "Valleta"},
{id: 402, name: "Ever Given", type: "Container Ship", gross_tonnage: "220940", year_built: "2018", operator: "Evergreen Marine", home_port: "Panama City"},
{id: 403, name: "Queen Mary 2", type: "Ocean Liner", gross_tonnage: "148528", year_built: "2003", operator: "Cunard Line", home_port: "Southampton"},
{id: 404, name: "USS Gerald R. Ford", type: "Aircraft Carrier", gross_tonnage: "100000", year_built: "2017", operator: "United States Navy", home_port: "Norfolk"},
{id: 405, name: "Harmony of the Seas", type: "Cruise Ship", gross_tonnage: "226963", year_built: "2016", operator: "Royal Carribean International", home_port: "Nassau"},
{id: 406, name: "Oasis of the Seas", type: "Cruise Ship", gross_tonnage: "226838", year_built: "2009", operator: "Royal Carribean International", home_port: "Port Canaveral"},
{id: 407, name: "HSC Benchijigua", type: "High-Speed Ferry", gross_tonnage: "15545", year_built: "2005", operator: "Fred. Olsen Express", home_port: "San Sebastian de La Gomera"},
{id: 408, name: "TI Europe", type: "Oil Tanker", gross_tonnage: "234006", year_built: "2002", operator: "Euronav", home_port: "Antwerp"},
{id: 409, name: "Symphony of the Seas", type: "Cruise Ship", gross_tonnage: "228081", year_built: "2018", operator: "Royal Carribean International", home_port: "Miami"},
    ]
}
    app. use(express.json());

    app. get("/developer", (req, res) => {
        res.status(200).send("Developer: Art James Dorola");
    });

      app. get("/ships", (req, res) => {
        const ships = data.ships;
        const quantities = ships.filter(ships.quantity <"10");
        res.status(200).json(ships.quantity);

    });
      app. get("/ship/tonnage/", (req, res) => {
        const ships = data.ships;
        const quantities_less10 = ships.filter(ships.quantity <"150000");
    });
      app. get("/ship/:id", (req, res) => {
        const ships = data.ships;
        const quantities_less40 = ships.filter(ships.quantity <"150000");
        
    });
      app. post("/author", (req, res) => {
        
    });