import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from "recharts";

const fmt = (n) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(n || 0);
const num = (v) => parseFloat(v) || 0;
const uid = () => Math.random().toString(36).slice(2, 9);
const PALETTE = ["#C8A96E","#47B4E8","#7BE847","#E84747","#E8C547","#B447E8","#47E8C5","#E87547"];

const STORICO_EXCEL = [{"mese":"Settembre","anno":2024,"stipendio":900,"spese":[{"nome":"Now tv","costo":14.99},{"nome":"Wind tre telefono","costo":16.99},{"nome":"Pizza fanta brambo","costo":10},{"nome":"Tabacco","costo":8.7},{"nome":"Caffè ufficio","costo":5},{"nome":"Torta ele","costo":13},{"nome":"Benzina","costo":30},{"nome":"Pizza comple ele","costo":17},{"nome":"Tagliando","costo":280},{"nome":"Revolut","costo":10},{"nome":"Sigma fanta","costo":4.99},{"nome":"Burger fanta","costo":13.2},{"nome":"Birra gio","costo":2.8},{"nome":"Amazon","costo":107.69},{"nome":"App apple","costo":5.99},{"nome":"Dazn","costo":34.99},{"nome":"Messicano","costo":56},{"nome":"Pentola","costo":5.1},{"nome":"Bowling","costo":21},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":59.18},{"nome":"Tabacco","costo":11.3},{"nome":"Formaggio","costo":12.95},{"nome":"Benzina","costo":40},{"nome":"Nba 2k","costo":100},{"nome":"Nba 2k","costo":20},{"nome":"Scarpe","costo":86},{"nome":"Metro","costo":4.4},{"nome":"Aperitivo","costo":24.5},{"nome":"Revolut","costo":10},{"nome":"Gelato","costo":6},{"nome":"Liquido sigaretta","costo":26.5},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":11.6},{"nome":"Tabacco","costo":10.9},{"nome":"Playstation","costo":11},{"nome":"Medicazione","costo":3.7},{"nome":"Benzina","costo":30},{"nome":"Aperitivo","costo":10},{"nome":"Merenda","costo":4.5},{"nome":"Prelievo calcetto","costo":20}],"speseFisse":[{"nome":"Tabacco","costo":30.9},{"nome":"Benzina","costo":130},{"nome":"Spesa","costo":70.78},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99}],"svago":487.43,"totaleComplessivo":1805.85},{"mese":"Ottobre","anno":2024,"stipendio":950,"spese":[{"nome":"Netflix","costo":10},{"nome":"Wind tre telefono","costo":16.99},{"nome":"Now tv","costo":14.99},{"nome":"Spesa","costo":9.58},{"nome":"Caffe colleghi","costo":4.4},{"nome":"Spesa","costo":90.41},{"nome":"Colazione","costo":3.7},{"nome":"Benzina","costo":30},{"nome":"Casello andata","costo":10.6},{"nome":"Casello ritorno","costo":18.4},{"nome":"Prelievo","costo":20},{"nome":"Padel","costo":15.99},{"nome":"Regalo deca","costo":60},{"nome":"Tabacco","costo":7.2},{"nome":"Benzina","costo":30},{"nome":"Cinese","costo":54},{"nome":"Tangenziale","costo":5.1},{"nome":"Draft+pizza","costo":30},{"nome":"Dazn","costo":34.99},{"nome":"Ikea","costo":250},{"nome":"Benzina","costo":30},{"nome":"Autolavaggio","costo":10},{"nome":"Thailandese","costo":39},{"nome":"Gatto","costo":41.8},{"nome":"Telecamera","costo":23},{"nome":"Olio macchina","costo":13.39},{"nome":"Tabacco","costo":9.7},{"nome":"Spesa","costo":20.45},{"nome":"Gatto","costo":6.75},{"nome":"Pranzo deca","costo":41},{"nome":"Regalo Bene","costo":15},{"nome":"Degustazione","costo":37.5},{"nome":"Deliveroo","costo":15},{"nome":"Spazzolino","costo":10},{"nome":"Tiragraffi","costo":32},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":65.14},{"nome":"Prelievo","costo":20},{"nome":"Farmacia","costo":22},{"nome":"Padel","costo":15},{"nome":"Gatto","costo":19.15},{"nome":"Pizza","costo":77},{"nome":"Spotify","costo":11},{"nome":"Benzina","costo":30},{"nome":"Sushi","costo":34.8}],"speseFisse":[{"nome":"Tabacco","costo":16.9},{"nome":"Benzina","costo":150},{"nome":"Spesa","costo":185.58},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99}],"svago":594.48,"totaleComplessivo":1945.6},{"mese":"Novembre","anno":2024,"stipendio":850,"spese":[{"nome":"Netflix","costo":10},{"nome":"Spesa","costo":31.33},{"nome":"Spesa","costo":14.4},{"nome":"Now","costo":15},{"nome":"Benzina","costo":40},{"nome":"Farmacia","costo":23.7},{"nome":"Pranzo Torino","costo":88},{"nome":"Casello andata","costo":17.9},{"nome":"Casello ritorno","costo":17.9},{"nome":"Wind telefono","costo":16.99},{"nome":"Prelievo","costo":50},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":82.97},{"nome":"Lenti a contatto","costo":62.27},{"nome":"Gatto","costo":45},{"nome":"Serata Wild","costo":34},{"nome":"Prelievo","costo":20},{"nome":"App","costo":10},{"nome":"Amazon","costo":30},{"nome":"Dazn","costo":35},{"nome":"Pizza","costo":10.27},{"nome":"Metro","costo":4.4},{"nome":"Tabacco","costo":10.9},{"nome":"Benzina","costo":30},{"nome":"Gatto","costo":30},{"nome":"Regalo Fede","costo":30},{"nome":"Colazione","costo":11.3},{"nome":"Aperitivo","costo":6},{"nome":"Caffe","costo":2.2},{"nome":"Gatto","costo":10},{"nome":"Pizza","costo":16.5},{"nome":"Benzina","costo":30},{"nome":"Regalo Papa'","costo":60},{"nome":"Tabacco","costo":9},{"nome":"Occhiali","costo":63.2},{"nome":"Sushi","costo":34.75},{"nome":"Capodanno casa","costo":23.25},{"nome":"Terme","costo":56},{"nome":"Gatto","costo":45},{"nome":"Prelievo","costo":50},{"nome":"Playstation","costo":72},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":102.92},{"nome":"Spotify","costo":10.99},{"nome":"Telecomando","costo":22},{"nome":"Casello","costo":16.7}],"speseFisse":[{"nome":"Tabacco","costo":19.9},{"nome":"Benzina","costo":160},{"nome":"Spesa","costo":231.62},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":130}],"svago":589.67,"totaleComplessivo":1980.77},{"mese":"Dicembre","anno":2024,"stipendio":950,"spese":[{"nome":"Pulizia macchina","costo":10},{"nome":"Melabrule","costo":11},{"nome":"Albero natale","costo":14.94},{"nome":"Addobbi","costo":23.78},{"nome":"Benzina","costo":30},{"nome":"Now","costo":14.99},{"nome":"Wind telefono","costo":16.99},{"nome":"Regalo Marghe","costo":40},{"nome":"Volo Giappone","costo":282.59},{"nome":"Gatto","costo":16.5},{"nome":"Thailandese","costo":31.5},{"nome":"Birra","costo":12},{"nome":"Tabacco","costo":7.6},{"nome":"Albero natale","costo":30.53},{"nome":"Benzina","costo":30},{"nome":"Parrucchiere","costo":36},{"nome":"Tacos","costo":29.2},{"nome":"Gatto","costo":9.5},{"nome":"Spesa","costo":14.47},{"nome":"Tabacco","costo":9.9},{"nome":"Saldo casa capodanno","costo":102},{"nome":"Benzina","costo":30},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":8.55},{"nome":"Regalo Vale","costo":30.19},{"nome":"Visita ciste","costo":20},{"nome":"Regalo Gio","costo":45.88},{"nome":"Regalo Fede","costo":69},{"nome":"Regalo Dada","costo":84},{"nome":"Alice pizza","costo":10.3},{"nome":"Spesa","costo":54.2},{"nome":"Benzina","costo":30},{"nome":"Casello andata","costo":11.6},{"nome":"Casello ritorno","costo":6.89},{"nome":"Merenda Signorelli","costo":54.5},{"nome":"Chirurgo","costo":35},{"nome":"Playstation","costo":40},{"nome":"Prelievo natale","costo":20},{"nome":"App","costo":6},{"nome":"Spesa capodanno","costo":98.25},{"nome":"Benzina","costo":30},{"nome":"Autolavaggio","costo":16.5},{"nome":"Spotify","costo":11},{"nome":"Benzina","costo":30}],"speseFisse":[{"nome":"Tabacco","costo":28.4},{"nome":"Benzina","costo":210},{"nome":"Spesa","costo":68.67},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":63.05}],"svago":1346.84,"totaleComplessivo":2372.72},{"mese":"Gennaio","anno":2025,"stipendio":1000,"spese":[{"nome":"Now","costo":14.99},{"nome":"Wind telefono","costo":16.99},{"nome":"Volo Giappone","costo":282.59},{"nome":"Dazn","costo":34.99},{"nome":"Parcheggio","costo":6},{"nome":"Casello ritorno","costo":10.7},{"nome":"Draft","costo":11},{"nome":"Pizza","costo":17},{"nome":"Benzina","costo":40},{"nome":"Palazzo Ducale","costo":17},{"nome":"Casello ritorno","costo":13.1},{"nome":"Ramen","costo":69.5},{"nome":"Benzina","costo":30},{"nome":"Tabacco","costo":10.8},{"nome":"Gatto","costo":9},{"nome":"Spesa","costo":85.64},{"nome":"Playstation","costo":10},{"nome":"Gatto","costo":22},{"nome":"Liquido sigaretta","costo":35},{"nome":"Quadri","costo":69},{"nome":"Benzina","costo":30},{"nome":"Tabacco","costo":11},{"nome":"Sterilizzazione gatto","costo":300},{"nome":"Benzina","costo":30},{"nome":"Pizza","costo":30},{"nome":"Regalo Sabry","costo":34},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":21},{"nome":"Revolut","costo":20},{"nome":"Spesa","costo":38},{"nome":"Gatto","costo":13},{"nome":"Tabacco","costo":10},{"nome":"Benzina","costo":30},{"nome":"Prelievo","costo":20}],"speseFisse":[{"nome":"Tabacco","costo":36.8},{"nome":"Benzina","costo":190},{"nome":"Spesa","costo":144.64},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":44}],"svago":702.3,"totaleComplessivo":1927.28},{"mese":"Febbraio","anno":2025,"stipendio":900,"spese":[{"nome":"Now","costo":14.99},{"nome":"Wind telefono","costo":16.99},{"nome":"Volo Giappone","costo":282.59},{"nome":"Dazn","costo":34.99},{"nome":"Parrucchiere","costo":18},{"nome":"Sushi","costo":42},{"nome":"Regalo Papa' Giada","costo":62},{"nome":"Benzina","costo":30},{"nome":"Prelievo","costo":60},{"nome":"Spesa","costo":45},{"nome":"Gatto","costo":23.65},{"nome":"Spesa","costo":12.5},{"nome":"Compleanno","costo":91},{"nome":"Regalo San Valentino","costo":60},{"nome":"Tabacco","costo":4.6},{"nome":"Cena San Valentino","costo":66},{"nome":"Tabacco","costo":7.7},{"nome":"Scarpe","costo":30},{"nome":"Vestiti","costo":31},{"nome":"Benzina","costo":30},{"nome":"Cibo","costo":17.4},{"nome":"Aperitivo","costo":72},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":93},{"nome":"Vestiti","costo":228},{"nome":"Gatto","costo":24},{"nome":"Tabacco","costo":11},{"nome":"Benzina","costo":30},{"nome":"Parrucchiere","costo":18}],"speseFisse":[{"nome":"Tabacco","costo":23.3},{"nome":"Benzina","costo":150},{"nome":"Spesa","costo":162.5},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":47.65}],"svago":798.4,"totaleComplessivo":2305.81},{"mese":"Marzo","anno":2025,"stipendio":1000,"spese":[{"nome":"Now","costo":14.99},{"nome":"Wind telefono","costo":16.99},{"nome":"Giappone","costo":200},{"nome":"Dazn","costo":34.99},{"nome":"Benzina","costo":30},{"nome":"Multa","costo":29.4},{"nome":"Scopa elettrica","costo":80},{"nome":"Spesa","costo":25},{"nome":"Regalo Giada","costo":60},{"nome":"Lavaggio macchina","costo":11},{"nome":"Benzina","costo":30},{"nome":"Gatto","costo":8.45},{"nome":"Tabacco","costo":11},{"nome":"Amazon","costo":13},{"nome":"Regalo cugino","costo":15},{"nome":"Gatto","costo":61},{"nome":"Spesa","costo":114},{"nome":"Benzina","costo":30},{"nome":"Amazon","costo":12},{"nome":"Caffe","costo":5.5},{"nome":"Draft","costo":15},{"nome":"Amazon","costo":21},{"nome":"Spesa","costo":21},{"nome":"Svapo","costo":27},{"nome":"Ramen","costo":28},{"nome":"Amazon","costo":23},{"nome":"Spesa","costo":35},{"nome":"Parrucchiere","costo":36},{"nome":"Tabacco","costo":12.5},{"nome":"Benzina","costo":30},{"nome":"Spotify","costo":11},{"nome":"Spesa","costo":45},{"nome":"Caselli","costo":10.8},{"nome":"Amazon","costo":12},{"nome":"Amazon","costo":15},{"nome":"Telecomando","costo":29}],"speseFisse":[{"nome":"Tabacco","costo":23.5},{"nome":"Benzina","costo":120},{"nome":"Spesa","costo":248},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":75.45}],"svago":636.3,"totaleComplessivo":2025.6},{"mese":"Aprile","anno":2025,"stipendio":1000,"spese":[{"nome":"Now","costo":14.99},{"nome":"Wind telefono","costo":16.99},{"nome":"Dazn","costo":34.99},{"nome":"Benzina","costo":30},{"nome":"Scarpe","costo":40},{"nome":"Farmacia","costo":23.7},{"nome":"Sushi","costo":45},{"nome":"Tabacco","costo":14},{"nome":"Gatto","costo":15.4},{"nome":"Casa","costo":38},{"nome":"Benzina","costo":30},{"nome":"Brioches","costo":13},{"nome":"Pranzo Giada","costo":79},{"nome":"Parcheggio","costo":11},{"nome":"Olio macchina","costo":17},{"nome":"Spesa","costo":64},{"nome":"Benzina","costo":30},{"nome":"Sushi","costo":71},{"nome":"Tabacco","costo":11.2},{"nome":"Gatto","costo":18},{"nome":"Scarpe","costo":98},{"nome":"Pizza","costo":30},{"nome":"Gin","costo":20},{"nome":"Pasquetta","costo":12},{"nome":"Prelievo","costo":20},{"nome":"Giochi da tavolo","costo":35},{"nome":"Gatto","costo":8},{"nome":"Gioco Play","costo":58},{"nome":"Benzina","costo":30},{"nome":"Condizionatore","costo":30},{"nome":"Parrucchiere","costo":18},{"nome":"Revisione","costo":80},{"nome":"Spotify","costo":11},{"nome":"Spesa","costo":39}],"speseFisse":[{"nome":"Tabacco","costo":34.2},{"nome":"Benzina","costo":120},{"nome":"Spesa","costo":103},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":41.4}],"svago":740.51,"totaleComplessivo":1930.92},{"mese":"Maggio","anno":2025,"stipendio":1100,"spese":[{"nome":"Now","costo":14.99},{"nome":"Wind telefono","costo":16.99},{"nome":"Benzina","costo":30},{"nome":"Caselli","costo":16},{"nome":"Benzina","costo":20},{"nome":"Spesa","costo":17},{"nome":"Scarpe","costo":40},{"nome":"Festival Oriente","costo":16},{"nome":"Pranzo India","costo":34},{"nome":"Gatto","costo":19},{"nome":"Tabacco","costo":14},{"nome":"Spotify","costo":36},{"nome":"Regalo Gallo","costo":18},{"nome":"Pranzo Gallo","costo":42},{"nome":"Tabacco","costo":3.7},{"nome":"Cena salmon","costo":40},{"nome":"Spesa","costo":46.12},{"nome":"Vestiti","costo":140.5},{"nome":"Amazon","costo":89},{"nome":"Mufish","costo":58.5},{"nome":"Gatto","costo":8.55},{"nome":"Caffe","costo":44},{"nome":"Benzina","costo":30},{"nome":"Lenti a contatto","costo":58},{"nome":"Pranzo pizza","costo":50.5},{"nome":"Oggetti casa","costo":15.73},{"nome":"Sushi","costo":55},{"nome":"Tabacco","costo":12.6},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":59},{"nome":"Autolavaggio","costo":14}],"speseFisse":[{"nome":"Tabacco","costo":38},{"nome":"Benzina","costo":110},{"nome":"Spesa","costo":122.12},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":27.55}],"svago":675.23,"totaleComplessivo":1712.86},{"mese":"Giugno","anno":2025,"stipendio":1100,"spese":[{"nome":"Now","costo":14.99},{"nome":"Wind telefono","costo":16.99},{"nome":"Spesa","costo":8},{"nome":"Bollo auto","costo":280},{"nome":"Spesa","costo":20},{"nome":"Scarpe","costo":40},{"nome":"Regalo Mamma","costo":50},{"nome":"Regalo Brambo","costo":20},{"nome":"Colazione Signorelli","costo":11.6},{"nome":"Spesa","costo":13},{"nome":"Gatto","costo":7},{"nome":"Gelato","costo":6},{"nome":"Spesa","costo":13.29},{"nome":"Torta","costo":20},{"nome":"Sushi","costo":39},{"nome":"Assicurazione","costo":169},{"nome":"Benzina","costo":30},{"nome":"Foto","costo":11},{"nome":"Regalo Giada","costo":70},{"nome":"Cuffie","costo":39},{"nome":"Casello andata","costo":9.7},{"nome":"Caffe","costo":2.6},{"nome":"Pranzo","costo":60.5},{"nome":"Degustazione","costo":50.5},{"nome":"Cena","costo":155},{"nome":"Casa vacanze","costo":71.5},{"nome":"Pranzo domenica","costo":44},{"nome":"Caselli ritorno","costo":9.59},{"nome":"Gatto","costo":9.15},{"nome":"Tabacco","costo":12},{"nome":"Temu","costo":57},{"nome":"Draft","costo":22},{"nome":"Birra","costo":16},{"nome":"Spesa","costo":128},{"nome":"Benzina","costo":30},{"nome":"Mufish","costo":65},{"nome":"Farmacia","costo":14},{"nome":"Tabacco","costo":9},{"nome":"Visite","costo":70}],"speseFisse":[{"nome":"Tabacco","costo":21},{"nome":"Benzina","costo":60},{"nome":"Spesa","costo":216.13},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":16.15}],"svago":849.99,"totaleComplessivo":2553.6},{"mese":"Luglio","anno":2025,"stipendio":1100,"spese":[{"nome":"Now","costo":14.99},{"nome":"Wind telefono","costo":16.99},{"nome":"Spesa","costo":59},{"nome":"Gatto","costo":10},{"nome":"Spesa","costo":21},{"nome":"Svapo","costo":34},{"nome":"Scarpe","costo":90},{"nome":"Parrucchiere","costo":18},{"nome":"Mochi","costo":20},{"nome":"Profumo","costo":42.5},{"nome":"Tabacco","costo":11.2},{"nome":"Amazon","costo":69},{"nome":"Caffe","costo":55},{"nome":"Spesa","costo":27},{"nome":"Airtag","costo":85},{"nome":"Benzina","costo":50},{"nome":"Assicurazione Giapp","costo":73},{"nome":"Spesa","costo":121},{"nome":"Cuffie","costo":34},{"nome":"Birra","costo":6},{"nome":"Pranzo","costo":31.66},{"nome":"Vaccinazione","costo":50},{"nome":"Gatto","costo":9.5},{"nome":"Profumo","costo":44},{"nome":"Cena Luca","costo":78},{"nome":"Tabacco","costo":7.2},{"nome":"Cena ramen","costo":66.75},{"nome":"Amazon","costo":57.58},{"nome":"Spesa","costo":28.79},{"nome":"Visita Teamlabs","costo":46.78},{"nome":"Sushi","costo":35.5},{"nome":"Escaperoom","costo":24},{"nome":"Spesa","costo":15},{"nome":"Ciabatte","costo":21},{"nome":"Aperitivo","costo":60},{"nome":"Tabacco","costo":12.5},{"nome":"Gatto","costo":16.5}],"speseFisse":[{"nome":"Tabacco","costo":30.9},{"nome":"Benzina","costo":50},{"nome":"Spesa","costo":271.79},{"nome":"Now","costo":14.99},{"nome":"Dazn","costo":34.99},{"nome":"Gatto","costo":36}],"svago":825.07,"totaleComplessivo":2072.27},{"mese":"Agosto","anno":2025,"stipendio":1100,"spese":[{"nome":"Wind telefono","costo":16.99},{"nome":"Benzina","costo":76},{"nome":"Casello andata","costo":19.8},{"nome":"Kebab","costo":27.5},{"nome":"Aperitivo","costo":32},{"nome":"Cena","costo":37.5},{"nome":"Casello ritorno","costo":19.8},{"nome":"Acconto tattoo","costo":127.71},{"nome":"Padel","costo":15},{"nome":"Spesa","costo":38},{"nome":"Magic","costo":26},{"nome":"Birra","costo":7},{"nome":"Parrucchiere","costo":18},{"nome":"Tabacco","costo":13},{"nome":"Padel","costo":15},{"nome":"Vestiti","costo":34},{"nome":"Abito","costo":169},{"nome":"Vestiti","costo":119.7},{"nome":"Caffe","costo":10.6},{"nome":"Spesa","costo":72.3},{"nome":"Bibite","costo":12.5},{"nome":"Benzina","costo":77},{"nome":"Caselli","costo":39.6},{"nome":"Ferragosto","costo":30},{"nome":"Sagra","costo":41},{"nome":"Multa","costo":60},{"nome":"Gatto","costo":52.55},{"nome":"Spesa","costo":111},{"nome":"Valigia","costo":150},{"nome":"Padel","costo":16},{"nome":"Farmacia","costo":15},{"nome":"Esami del sangue","costo":43},{"nome":"Pizza","costo":13.1},{"nome":"Farmacia","costo":30},{"nome":"Esim","costo":43.62},{"nome":"Esami braccio","costo":35},{"nome":"Spesa","costo":17},{"nome":"App","costo":17}],"speseFisse":[{"nome":"Tabacco","costo":13},{"nome":"Benzina","costo":153},{"nome":"Spesa","costo":166}],"svago":1211.54,"totaleComplessivo":2445.87},{"mese":"Settembre","anno":2025,"stipendio":1100,"spese":[{"nome":"Wind telefono","costo":16.99},{"nome":"Ricarica conto CA","costo":100},{"nome":"Gatto","costo":12},{"nome":"Colazione","costo":13},{"nome":"Giappone revolut","costo":1600},{"nome":"Pranzo Austria","costo":11},{"nome":"Amazon","costo":34},{"nome":"Amazon","costo":239.8},{"nome":"Revolut Giappone","costo":700},{"nome":"Spesa","costo":158},{"nome":"Gatto","costo":9},{"nome":"Paypal","costo":73},{"nome":"Paypal","costo":22},{"nome":"Prelievo acqua","costo":100},{"nome":"Paypal","costo":110},{"nome":"Colazione","costo":18},{"nome":"Casello","costo":6.8},{"nome":"Spesa","costo":97.31}],"speseFisse":[{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":255.31}],"svago":3136.6,"totaleComplessivo":4412.84},{"mese":"Ottobre","anno":2025,"stipendio":2140,"spese":[{"nome":"Wind telefono","costo":16.99},{"nome":"Dazn","costo":20},{"nome":"Tabacco","costo":11},{"nome":"Amazon","costo":13},{"nome":"Revolut","costo":50},{"nome":"Gatto","costo":20},{"nome":"Parrucchiere","costo":18},{"nome":"Cinatown","costo":92},{"nome":"Pizza","costo":63},{"nome":"Amazon","costo":50},{"nome":"Assicurazione","costo":170},{"nome":"Amazon","costo":34},{"nome":"Voli Bucarest","costo":120},{"nome":"Benzina","costo":40},{"nome":"Caselli","costo":16},{"nome":"Cena Zucca","costo":59.5},{"nome":"Posti volo","costo":31},{"nome":"Spesa","costo":193.7},{"nome":"Tabacco","costo":11.4},{"nome":"Tavolo rata 1","costo":95.67},{"nome":"Deliveroo","costo":9},{"nome":"Amazon","costo":10.69},{"nome":"Autolavaggio","costo":18},{"nome":"Pranzo","costo":17},{"nome":"Sushi","costo":45},{"nome":"Alba","costo":12.6},{"nome":"Caselli","costo":18.88},{"nome":"Alba","costo":37.17},{"nome":"Gatto","costo":18.21},{"nome":"Paypal","costo":8.9},{"nome":"Paypal","costo":20},{"nome":"Cena Lecco","costo":31},{"nome":"Benzina","costo":30},{"nome":"Tabacco","costo":9.9},{"nome":"Spesa","costo":56},{"nome":"Vestiti","costo":110},{"nome":"Carta rossonero","costo":26},{"nome":"Ramen","costo":18},{"nome":"Ramen","costo":28}],"speseFisse":[{"nome":"Tabacco","costo":32.3},{"nome":"Benzina","costo":70},{"nome":"Spesa","costo":249.7},{"nome":"Dazn","costo":20}],"svago":948.74,"totaleComplessivo":2117.59},{"mese":"Novembre","anno":2025,"stipendio":2140,"spese":[{"nome":"Wind telefono","costo":16.99},{"nome":"Dazn","costo":20},{"nome":"Spesa","costo":142},{"nome":"Farmacia","costo":18},{"nome":"Parrucchiere","costo":18},{"nome":"Revolut","costo":10},{"nome":"Tabacco","costo":11.4},{"nome":"Regalo Papa'","costo":143},{"nome":"Spesa","costo":17.83},{"nome":"Gatto","costo":10},{"nome":"Pokemon","costo":15},{"nome":"Benzina","costo":30},{"nome":"Compleanno Eli","costo":28},{"nome":"Regalo Giorgia","costo":10},{"nome":"Gyozeria","costo":81},{"nome":"Tavolo rata 2","costo":96},{"nome":"Telefono","costo":298},{"nome":"Cover","costo":14},{"nome":"Gatto","costo":37},{"nome":"Caffe","costo":50},{"nome":"ETF","costo":200},{"nome":"Tabacco","costo":9},{"nome":"Vestiti","costo":27},{"nome":"Spesa","costo":78},{"nome":"McDonald's","costo":16},{"nome":"Regalo Giulia","costo":8},{"nome":"Gatto","costo":20},{"nome":"Maxfactory","costo":21},{"nome":"Iphone","costo":50},{"nome":"Assic iphone","costo":15},{"nome":"Spesa","costo":70},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":37},{"nome":"Regalo","costo":14},{"nome":"Tabacco","costo":12},{"nome":"Regalo","costo":64},{"nome":"Regalo","costo":88}],"speseFisse":[{"nome":"Tabacco","costo":32.4},{"nome":"Benzina","costo":60},{"nome":"Spesa","costo":344.83},{"nome":"Dazn","costo":20}],"svago":908,"totaleComplessivo":2600.2},{"mese":"Dicembre","anno":2025,"stipendio":2140,"spese":[{"nome":"Wind telefono","costo":16.99},{"nome":"Dazn","costo":20},{"nome":"Sparo","costo":25},{"nome":"Parrucchiere","costo":18},{"nome":"Telefono","costo":298},{"nome":"Assic iphone","costo":15},{"nome":"Tavolo rata 3","costo":96},{"nome":"ETF","costo":200},{"nome":"Spesa","costo":37},{"nome":"Playstation","costo":60},{"nome":"Bucarest","costo":168},{"nome":"Revolut","costo":30},{"nome":"Bucarest","costo":210},{"nome":"Biglietti Bucarest","costo":40},{"nome":"Amazon","costo":70.96},{"nome":"Paypal","costo":14.99},{"nome":"Revolut","costo":10},{"nome":"Tabacco","costo":11.2},{"nome":"Spesa","costo":111.48},{"nome":"Pizza","costo":26.4},{"nome":"Sushi","costo":35.7},{"nome":"Amazon","costo":31},{"nome":"Alcolici","costo":14.9},{"nome":"Gatto","costo":12},{"nome":"Parrucchiere","costo":18},{"nome":"Spesa capodanno","costo":40},{"nome":"Gatto","costo":91},{"nome":"Benzina","costo":40},{"nome":"Farmacia","costo":14},{"nome":"Amazon","costo":26}],"speseFisse":[{"nome":"Tabacco","costo":11.2},{"nome":"Benzina","costo":210},{"nome":"Spesa","costo":148.48},{"nome":"Dazn","costo":20}],"svago":1165.95,"totaleComplessivo":2542.05},{"mese":"Gennaio","anno":2026,"stipendio":2140,"spese":[{"nome":"Wind telefono","costo":16.99},{"nome":"Dazn","costo":20},{"nome":"Lavatrice","costo":200},{"nome":"Spesa","costo":240},{"nome":"Garghet","costo":158},{"nome":"Telefono","costo":298},{"nome":"Volo Napoli","costo":122.27},{"nome":"Nintendo","costo":8},{"nome":"Benzina","costo":30},{"nome":"ETF","costo":200},{"nome":"Assicurazione","costo":169},{"nome":"Farmacia","costo":12},{"nome":"Gatto","costo":40},{"nome":"Shopping Scalo","costo":191.9},{"nome":"Spesa","costo":104},{"nome":"Mic ramen","costo":32.2},{"nome":"Caffe","costo":50},{"nome":"Lenti a contatto","costo":56.49},{"nome":"Tabacco","costo":12},{"nome":"Revolut","costo":10},{"nome":"Amazon","costo":48},{"nome":"Magic","costo":23},{"nome":"Kebab","costo":12},{"nome":"Escape room","costo":20},{"nome":"Birra","costo":6},{"nome":"Gatto","costo":35},{"nome":"App QR","costo":49},{"nome":"Tabacco","costo":12},{"nome":"Gatto","costo":45},{"nome":"Benzina","costo":30},{"nome":"Shopping","costo":40},{"nome":"Leroy Merlin","costo":9},{"nome":"Spesa","costo":73.31},{"nome":"Tabacco","costo":18.9},{"nome":"Revolut","costo":12},{"nome":"Cannoli","costo":24.5},{"nome":"Ikea","costo":67.05},{"nome":"Gatto","costo":25}],"speseFisse":[{"nome":"Tabacco","costo":42.9},{"nome":"Benzina","costo":60},{"nome":"Spesa","costo":417.31},{"nome":"Dazn","costo":20}],"svago":1033.92,"totaleComplessivo":2993.59},{"mese":"Febbraio","anno":2026,"stipendio":2137,"spese":[{"nome":"Wind telefono","costo":16.99},{"nome":"Dazn","costo":20},{"nome":"Telefono","costo":298},{"nome":"Regalo Papa' Giada","costo":22.5},{"nome":"Pranzo Africa","costo":44},{"nome":"ETF","costo":200},{"nome":"Ikea","costo":118},{"nome":"Foto","costo":33.89},{"nome":"Benzina","costo":30},{"nome":"Pizza","costo":15.52},{"nome":"Paolo Sarpi","costo":12},{"nome":"Paolo Sarpi","costo":17.7},{"nome":"Birra","costo":5.8},{"nome":"Gatto","costo":32.42},{"nome":"Spesa","costo":55.77},{"nome":"Gatto","costo":29.65},{"nome":"Amina","costo":70.25},{"nome":"Vestiti","costo":30.24},{"nome":"Scarpe Cina","costo":76},{"nome":"Gatto","costo":50},{"nome":"Amazon Prime","costo":50},{"nome":"Spesa","costo":20},{"nome":"Idraulico","costo":113},{"nome":"Cinese","costo":38},{"nome":"Piante","costo":26.4},{"nome":"Spesa","costo":20},{"nome":"Sushi","costo":78}],"speseFisse":[{"nome":"Benzina","costo":60},{"nome":"Spesa","costo":229.77},{"nome":"ETF","costo":200},{"nome":"Dazn","costo":20}],"svago":645.1,"totaleComplessivo":2682.74},{"mese":"Marzo","anno":2026,"stipendio":2115,"spese":[{"nome":"ETF","costo":200},{"nome":"Wind telefono","costo":16.99},{"nome":"Cina spese","costo":575.98},{"nome":"Dazn","costo":20},{"nome":"Telefono","costo":298},{"nome":"Benzina","costo":30},{"nome":"Tabacco","costo":12},{"nome":"Dentista","costo":75},{"nome":"Spesa","costo":101.92},{"nome":"Otorino","costo":20},{"nome":"Kebab","costo":15},{"nome":"Pianta","costo":15},{"nome":"Spesa","costo":90},{"nome":"Spesa","costo":36},{"nome":"Tabacco","costo":12},{"nome":"Benzina","costo":40},{"nome":"Magic","costo":20},{"nome":"Acconto hotel Napoli","costo":45},{"nome":"Ramen","costo":52},{"nome":"Caffe","costo":42},{"nome":"Gatto","costo":32.42},{"nome":"Spesa","costo":47},{"nome":"Sushi","costo":34.9},{"nome":"Tabacco","costo":11},{"nome":"Spesa","costo":93}],"speseFisse":[{"nome":"Tabacco","costo":35},{"nome":"Benzina","costo":70},{"nome":"Spesa","costo":320.92},{"nome":"ETF","costo":200},{"nome":"Dazn","costo":20}],"svago":804.88,"totaleComplessivo":2409.29},{"mese":"Aprile","anno":2026,"stipendio":2215,"spese":[{"nome":"ETF","costo":200},{"nome":"Wind telefono","costo":16.99},{"nome":"Cina spese","costo":135.12},{"nome":"Dazn","costo":20},{"nome":"Parcheggio Napoli","costo":30},{"nome":"Piano induzione","costo":57},{"nome":"Regalo Giada","costo":100},{"nome":"Treni Napoli","costo":6.4},{"nome":"Reggia di Caserta","costo":19},{"nome":"Benzina","costo":30},{"nome":"Gatto","costo":57.14},{"nome":"Tabacco","costo":14.1},{"nome":"Spesa","costo":22},{"nome":"Spritz","costo":6},{"nome":"Passito","costo":10},{"nome":"Pasquetta","costo":23},{"nome":"Fanale Audi","costo":60},{"nome":"Autolavaggio","costo":14},{"nome":"Assicurazione","costo":169.5},{"nome":"Spotify","costo":42},{"nome":"Hotel Napoli","costo":200},{"nome":"Starita","costo":44.5},{"nome":"Caselli","costo":11},{"nome":"Santa Chiara","costo":12},{"nome":"Vesuvio","costo":83.2},{"nome":"Spesa","costo":22},{"nome":"Ramen","costo":30},{"nome":"Spesa","costo":34},{"nome":"Caffe","costo":18},{"nome":"Spesa","costo":44},{"nome":"Gatto","costo":14},{"nome":"Telefono","costo":298},{"nome":"Spesa","costo":22}],"speseFisse":[{"nome":"Tabacco","costo":14.1},{"nome":"Benzina","costo":30},{"nome":"Spesa","costo":22},{"nome":"ETF","costo":200},{"nome":"Dazn","costo":20}],"svago":1046.22,"totaleComplessivo":2239.56}];

const DEFAULT_STATE = {
  stipendio: "2215",
  spese: [],
  speseFisse: [],
  conti: [
    { id: "c1", nome: "Conto Intesa", saldo: "7140.65", auto: true },
    { id: "c2", nome: "Conto CA", saldo: "827.1", auto: false },
    { id: "c3", nome: "Scalable", saldo: "1200", auto: false },
  ],
  storico: STORICO_EXCEL,
};

async function load() {
  try { const r = await window.storage.get("finanze-v3"); return r ? JSON.parse(r.value) : null; } catch { return null; }
}
async function save(s) {
  try { await window.storage.set("finanze-v3", JSON.stringify(s)); } catch {}
}

function Sec({ title, color = "#C8A96E", children, right }) {
  return (
    <div style={{ marginBottom: 26 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1E1E1E", paddingBottom: 7, marginBottom: 12 }}>
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color }}>{title}</span>
        {right}
      </div>
      {children}
    </div>
  );
}
function Card({ children, style }) {
  return <div style={{ background: "#161616", border: "1px solid #222", borderRadius: 10, padding: "14px 16px", ...style }}>{children}</div>;
}
function EuroIn({ value, onChange, placeholder = "0,00", style }) {
  return (
    <div style={{ position: "relative" }}>
      <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#555", fontFamily: "'DM Mono',monospace", fontSize: 12 }}>€</span>
      <input type="number" min="0" step="0.01" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{ paddingLeft: 24, ...style }} />
    </div>
  );
}
function Tog({ on, onChange, label, color = "#B447E8" }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
      <div onClick={() => onChange(!on)} style={{ width: 32, height: 18, borderRadius: 9, background: on ? color : "#222", border: `1px solid ${on ? color : "#333"}`, position: "relative", transition: "all .2s", flexShrink: 0 }}>
        <div style={{ position: "absolute", top: 2, left: on ? 14 : 2, width: 12, height: 12, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
      </div>
      <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: on ? color : "#555" }}>{label}</span>
    </label>
  );
}

export default function App() {
  const [st, setSt] = useState(DEFAULT_STATE);
  const [tab, setTab] = useState("dashboard");
  const [loaded, setLoaded] = useState(false);
  const [newS, setNewS] = useState({ nome: "", costo: "", svago: false });
  const [newF, setNewF] = useState({ nome: "", costo: "" });
  const [editId, setEditId] = useState(null);
  const [editFId, setEditFId] = useState(null);
  const [toast, setToast] = useState(null);
  const [storIdx, setStorIdx] = useState(null);

  useEffect(() => { load().then(d => { if (d) setSt(d); setLoaded(true); }); }, []);
  useEffect(() => { if (loaded) save(st); }, [st, loaded]);

  function upd(p) { setSt(x => ({ ...x, ...p })); }
  function ok(msg, err = false) { setToast({ msg, err }); setTimeout(() => setToast(null), 2600); }

  const stip = num(st.stipendio);
  const totS = st.spese.reduce((a, s) => a + num(s.costo), 0);
  const totF = st.speseFisse.reduce((a, s) => a + num(s.costo), 0);
  const totSv = st.spese.filter(s => s.svago).reduce((a, s) => a + num(s.costo), 0);
  const saldoAuto = stip - totS - totF;
  const patrimonio = st.conti.reduce((a, c) => a + (c.auto ? saldoAuto : num(c.saldo)), 0);

  const tutti = [...st.storico, { svago: totSv, totFisse: totF, stipendio: stip, totSpese: totS }];
  const medSv = tutti.reduce((a, m) => a + num(m.svago), 0) / tutti.length;
  const medF = tutti.reduce((a, m) => a + num(m.totFisse || m.speseFisse?.reduce((x, f) => x + num(f.costo), 0) || 0), 0) / tutti.length;
  const totMed = medSv + medF;
  const risp = stip - totMed;

  const pieData = [
    { name: "Spese var.", value: totS },
    { name: "Fisse", value: totF },
    { name: "Disponibile", value: Math.max(stip - totS - totF, 0) },
  ].filter(d => d.value > 0);

  const barS = st.spese.sort((a, b) => num(b.costo) - num(a.costo)).slice(0, 8).map(s => ({
    name: s.nome.length > 10 ? s.nome.slice(0, 10) + "…" : s.nome,
    valore: num(s.costo), fill: s.svago ? "#B447E8" : "#C8A96E"
  }));

  const lineD = [...st.storico.slice(-12), { mese: "Ora", anno: "", svago: totSv, totFisse: totF, stipendio: stip, totSpese: totS }]
    .map(m => ({
      name: `${(m.mese || "Ora").slice(0, 3)} ${String(m.anno || "").slice(2)}`,
      spese: num(m.totSpese || m.spese?.reduce((a, s) => a + num(s.costo), 0) || 0),
      fisse: num(m.totFisse || m.speseFisse?.reduce((a, s) => a + num(s.costo), 0) || 0),
      svago: num(m.svago), stip: num(m.stipendio),
    }));

  function aggS() {
    if (!newS.nome.trim()) { ok("Inserisci un nome", true); return; }
    if (!newS.costo || num(newS.costo) <= 0) { ok("Importo non valido", true); return; }
    upd({ spese: [{ id: uid(), ...newS }, ...st.spese] });
    setNewS({ nome: "", costo: "", svago: false }); ok("Spesa aggiunta ✓");
  }
  function aggF() {
    if (!newF.nome.trim()) { ok("Inserisci un nome", true); return; }
    if (!newF.costo || num(newF.costo) <= 0) { ok("Importo non valido", true); return; }
    upd({ speseFisse: [{ id: uid(), ...newF }, ...st.speseFisse] });
    setNewF({ nome: "", costo: "" }); ok("Spesa fissa aggiunta ✓");
  }
  function archivia() {
    const d = new Date();
    const MESI = ["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"];
    upd({ storico: [...st.storico, { id: uid(), mese: MESI[d.getMonth()], anno: d.getFullYear(), svago: totSv, totFisse: totF, stipendio: stip, totSpese: totS, spese: st.spese, speseFisse: st.speseFisse }], spese: [], speseFisse: [] });
    ok("Mese archiviato ✓");
  }

  const TABS = [
    { id: "dashboard", label: "Home", icon: "◈" },
    { id: "spese", label: "Spese", icon: "≡" },
    { id: "saldo", label: "Saldo", icon: "◎" },
    { id: "medie", label: "Medie", icon: "∿" },
    { id: "storico", label: "Storico", icon: "⊙" },
    { id: "grafici", label: "Grafici", icon: "◐" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0D0D0D", color: "#F0EDE8", fontFamily: "'DM Serif Display',Georgia,serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        input,select,textarea{font-family:'DM Mono',monospace;background:#1A1A1A;border:1px solid #2A2A2A;color:#F0EDE8;border-radius:6px;padding:9px 12px;width:100%;font-size:13px;outline:none;transition:border .2s}
        input:focus,select:focus{border-color:#C8A96E}
        select option{background:#1A1A1A}
        button{cursor:pointer;font-family:'DM Mono',monospace;transition:all .18s}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#2E2E2E}
        @keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fd{from{opacity:0}to{opacity:1}}
        .anim{animation:up .3s ease forwards}
        .rh:hover{background:#1a1a1a!important}
      `}</style>
      <div style={{ position:"fixed",top:-80,right:-80,width:260,height:260,borderRadius:"50%",background:"radial-gradient(circle,#C8A96E15 0%,transparent 70%)",pointerEvents:"none" }} />

      {/* HEADER */}
      <div style={{ padding:"20px 18px 0",maxWidth:520,margin:"0 auto" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end" }}>
          <div>
            <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,letterSpacing:"0.22em",color:"#555",textTransform:"uppercase" }}>gestione personale</div>
            <h1 style={{ fontSize:24,fontStyle:"italic",color:"#C8A96E" }}>Le Mie Finanze</h1>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#444" }}>stipendio netto</div>
            <div style={{ fontSize:18 }}>{fmt(stip)}</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth:520,margin:"0 auto",padding:"16px 18px 100px" }}>

        {/* HOME */}
        {tab==="dashboard" && (
          <div className="anim">
            <Sec title="Totale">
              <Card>
                <span style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",letterSpacing:"0.12em",textTransform:"uppercase",display:"block",marginBottom:6 }}>Stipendio netto mensile</span>
                <EuroIn value={st.stipendio} onChange={v=>upd({stipendio:v})} style={{ fontSize:18 }} />
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:14 }}>
                  {[{l:"− Spese var.",v:totS,c:"#E87547"},{l:"− Spese fisse",v:totF,c:"#47B4E8"},{l:"= Disponibile",v:saldoAuto,c:saldoAuto>=0?"#7BE847":"#E84747"}].map(r=>(
                    <div key={r.l} style={{ background:"#111",borderRadius:8,padding:"10px 12px",borderLeft:`2px solid ${r.c}` }}>
                      <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",marginBottom:4 }}>{r.l}</div>
                      <div style={{ fontFamily:"'DM Mono',monospace",fontSize:13,color:r.c }}>{fmt(r.v)}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </Sec>
            <Sec title="Totale Costi">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10 }}>
                <Card><div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",marginBottom:4 }}>SPESE VARIABILI</div><div style={{ fontSize:20,color:"#E87547" }}>{fmt(totS)}</div><div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#333",marginTop:3 }}>{st.spese.length} voci</div></Card>
                <Card><div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",marginBottom:4 }}>SPESE FISSE</div><div style={{ fontSize:20,color:"#47B4E8" }}>{fmt(totF)}</div><div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#333",marginTop:3 }}>{st.speseFisse.length} voci</div></Card>
                <Card style={{ gridColumn:"span 2" }}><div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",marginBottom:4 }}>TOTALE COMPLESSIVO</div><div style={{ fontSize:24,color:"#C8A96E" }}>{fmt(totS+totF)}</div></Card>
              </div>
            </Sec>
            <Sec title="Svago" color="#B447E8">
              <Card style={{ borderColor:"#2A1F33" }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                  <div>
                    <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#777",marginBottom:4 }}>TOTALE SVAGO</div>
                    <div style={{ fontSize:26,color:"#B447E8" }}>{fmt(totSv)}</div>
                    <div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#444",marginTop:3 }}>{st.spese.filter(s=>s.svago).length} voci selezionate</div>
                  </div>
                  <div style={{ fontSize:32,opacity:0.12 }}>🎭</div>
                </div>
                {st.spese.filter(s=>s.svago).length>0 && (
                  <div style={{ marginTop:10,display:"flex",flexWrap:"wrap",gap:5 }}>
                    {st.spese.filter(s=>s.svago).map(s=>(
                      <span key={s.id} style={{ background:"#1E1228",border:"1px solid #3A1F4A",borderRadius:20,padding:"2px 9px",fontFamily:"'DM Mono',monospace",fontSize:9,color:"#B447E8" }}>{s.nome} {fmt(s.costo)}</span>
                    ))}
                  </div>
                )}
              </Card>
            </Sec>
            <button onClick={archivia} style={{ width:"100%",background:"#1A1A1A",border:"1px dashed #333",borderRadius:8,padding:"11px",color:"#555",fontSize:12,letterSpacing:"0.1em" }}>↓ Archivia mese corrente e resetta</button>
          </div>
        )}

        {/* SPESE */}
        {tab==="spese" && (
          <div className="anim">
            <Sec title="Nome Spesa">
              <Card style={{ marginBottom:12 }}>
                <div style={{ display:"flex",flexDirection:"column",gap:9 }}>
                  <input type="text" placeholder="Nome spesa (es. Sushi)" value={newS.nome} onChange={e=>setNewS(p=>({...p,nome:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&aggS()} />
                  <EuroIn value={newS.costo} onChange={v=>setNewS(p=>({...p,costo:v}))} />
                  <Tog on={newS.svago} onChange={v=>setNewS(p=>({...p,svago:v}))} label="Conta come Svago" />
                  <button onClick={aggS} style={{ background:"#C8A96E",color:"#0D0D0D",border:"none",borderRadius:6,padding:"11px",fontSize:13,fontWeight:500 }}>+ Aggiungi spesa</button>
                </div>
              </Card>
            </Sec>
            {st.spese.length>0 && (
              <Sec title={`Elenco · ${fmt(totS)}`} right={<span style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#444" }}>{st.spese.length} voci</span>}>
                {st.spese.map(s=>editId===s.id?(
                  <Card key={s.id} style={{ marginBottom:8 }}>
                    <input value={s.nome} onChange={e=>upd({spese:st.spese.map(x=>x.id===s.id?{...x,nome:e.target.value}:x)})} style={{ marginBottom:8 }} />
                    <EuroIn value={s.costo} onChange={v=>upd({spese:st.spese.map(x=>x.id===s.id?{...x,costo:v}:x)})} />
                    <div style={{ display:"flex",gap:8,marginTop:8 }}>
                      <button onClick={()=>setEditId(null)} style={{ flex:1,background:"#C8A96E",color:"#0D0D0D",border:"none",borderRadius:6,padding:"8px",fontSize:12 }}>✓ Salva</button>
                      <button onClick={()=>upd({spese:st.spese.filter(x=>x.id!==s.id)})} style={{ background:"none",border:"1px solid #E84747",color:"#E84747",borderRadius:6,padding:"8px 14px",fontSize:12 }}>✕</button>
                    </div>
                  </Card>
                ):(
                  <div key={s.id} className="rh" style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 4px",borderBottom:"1px solid #161616" }}>
                    <div style={{ display:"flex",alignItems:"center",gap:8,flex:1,minWidth:0 }}>
                      <div style={{ width:7,height:7,borderRadius:"50%",background:s.svago?"#B447E8":"#C8A96E",flexShrink:0 }} />
                      <div style={{ minWidth:0 }}>
                        <div style={{ fontSize:13,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{s.nome}</div>
                        {s.svago&&<div style={{ fontFamily:"'DM Mono',monospace",fontSize:8,color:"#7A4A9E" }}>svago</div>}
                      </div>
                    </div>
                    <div style={{ display:"flex",alignItems:"center",gap:6,flexShrink:0 }}>
                      <span style={{ fontFamily:"'DM Mono',monospace",fontSize:13,color:"#C8A96E" }}>{fmt(s.costo)}</span>
                      <button onClick={()=>upd({spese:st.spese.map(x=>x.id===s.id?{...x,svago:!x.svago}:x)})} style={{ background:"none",border:"none",color:s.svago?"#B447E8":"#333",fontSize:11,padding:"2px" }}>🎭</button>
                      <button onClick={()=>setEditId(s.id)} style={{ background:"none",border:"none",color:"#444",fontSize:13,padding:"2px" }}>✎</button>
                      <button onClick={()=>upd({spese:st.spese.filter(x=>x.id!==s.id)})} style={{ background:"none",border:"none",color:"#333",fontSize:13,padding:"2px" }}>✕</button>
                    </div>
                  </div>
                ))}
              </Sec>
            )}
            <Sec title="Spese Fisse" color="#47B4E8">
              <Card style={{ marginBottom:12 }}>
                <div style={{ display:"flex",flexDirection:"column",gap:9 }}>
                  <input type="text" placeholder="Nome spesa fissa (es. Affitto)" value={newF.nome} onChange={e=>setNewF(p=>({...p,nome:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&aggF()} />
                  <EuroIn value={newF.costo} onChange={v=>setNewF(p=>({...p,costo:v}))} />
                  <button onClick={aggF} style={{ background:"#47B4E8",color:"#0D0D0D",border:"none",borderRadius:6,padding:"11px",fontSize:13,fontWeight:500 }}>+ Aggiungi spesa fissa</button>
                </div>
              </Card>
              {st.speseFisse.map(s=>editFId===s.id?(
                <Card key={s.id} style={{ marginBottom:8 }}>
                  <input value={s.nome} onChange={e=>upd({speseFisse:st.speseFisse.map(x=>x.id===s.id?{...x,nome:e.target.value}:x)})} style={{ marginBottom:8 }} />
                  <EuroIn value={s.costo} onChange={v=>upd({speseFisse:st.speseFisse.map(x=>x.id===s.id?{...x,costo:v}:x)})} />
                  <div style={{ display:"flex",gap:8,marginTop:8 }}>
                    <button onClick={()=>setEditFId(null)} style={{ flex:1,background:"#47B4E8",color:"#0D0D0D",border:"none",borderRadius:6,padding:"8px",fontSize:12 }}>✓ Salva</button>
                    <button onClick={()=>upd({speseFisse:st.speseFisse.filter(x=>x.id!==s.id)})} style={{ background:"none",border:"1px solid #E84747",color:"#E84747",borderRadius:6,padding:"8px 14px",fontSize:12 }}>✕</button>
                  </div>
                </Card>
              ):(
                <div key={s.id} className="rh" style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 4px",borderBottom:"1px solid #161616" }}>
                  <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                    <div style={{ width:7,height:7,borderRadius:"50%",background:"#47B4E8" }} />
                    <span style={{ fontSize:13 }}>{s.nome}</span>
                  </div>
                  <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                    <span style={{ fontFamily:"'DM Mono',monospace",fontSize:13,color:"#47B4E8" }}>{fmt(s.costo)}</span>
                    <button onClick={()=>setEditFId(s.id)} style={{ background:"none",border:"none",color:"#444",fontSize:13,padding:"2px" }}>✎</button>
                    <button onClick={()=>upd({speseFisse:st.speseFisse.filter(x=>x.id!==s.id)})} style={{ background:"none",border:"none",color:"#333",fontSize:13,padding:"2px" }}>✕</button>
                  </div>
                </div>
              ))}
              {st.speseFisse.length>0&&<div style={{ display:"flex",justifyContent:"flex-end",paddingTop:10 }}><span style={{ fontFamily:"'DM Mono',monospace",fontSize:12,color:"#47B4E8" }}>Totale fisse: {fmt(totF)}</span></div>}
            </Sec>
          </div>
        )}

        {/* SALDO */}
        {tab==="saldo" && (
          <div className="anim">
            <Sec title="Saldo Conti" color="#47E8C5">
              <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
                {st.conti.map((c,i)=>(
                  <Card key={c.id} style={{ borderColor:c.auto?"#1A2E2A":"#1E1E1E" }}>
                    <div style={{ display:"flex",gap:8,marginBottom:10,alignItems:"center" }}>
                      <input value={c.nome} onChange={e=>upd({conti:st.conti.map(x=>x.id===c.id?{...x,nome:e.target.value}:x)})} style={{ flex:1,background:"transparent",border:"none",borderBottom:"1px solid #2A2A2A",borderRadius:0,padding:"3px 2px",fontSize:14 }} />
                      {c.auto&&<span style={{ fontFamily:"'DM Mono',monospace",fontSize:8,color:"#47E8C5",border:"1px solid #1A3A33",padding:"2px 6px",borderRadius:10,flexShrink:0 }}>AUTO</span>}
                    </div>
                    {c.auto?(
                      <div>
                        <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",marginBottom:4 }}>SALDO AUTOMATICO (stipendio − spese)</div>
                        <div style={{ fontSize:26,color:saldoAuto>=0?"#47E8C5":"#E84747" }}>{fmt(saldoAuto)}</div>
                        <div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#333",marginTop:3 }}>{fmt(stip)} − {fmt(totS)} − {fmt(totF)}</div>
                      </div>
                    ):(
                      <div>
                        <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",marginBottom:6 }}>SALDO MANUALE</div>
                        <EuroIn value={c.saldo} onChange={v=>upd({conti:st.conti.map(x=>x.id===c.id?{...x,saldo:v}:x)})} style={{ fontSize:18 }} />
                      </div>
                    )}
                  </Card>
                ))}
                <Card style={{ borderColor:"#2A2A1A",background:"#111" }}>
                  <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#666",letterSpacing:"0.15em",marginBottom:6 }}>TOTALE PATRIMONIO</div>
                  <div style={{ fontSize:32,color:"#C8A96E" }}>{fmt(patrimonio)}</div>
                  <div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#333",marginTop:6 }}>{st.conti.map(c=>`${c.nome}: ${fmt(c.auto?saldoAuto:num(c.saldo))}`).join("  ·  ")}</div>
                </Card>
              </div>
            </Sec>
          </div>
        )}

        {/* MEDIE */}
        {tab==="medie" && (
          <div className="anim">
            <Sec title="Media" color="#E8C547">
              <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
                {[
                  {l:"Media Svago",v:medSv,c:"#B447E8",d:`su ${tutti.length} mesi`},
                  {l:"Media Spese Fisse",v:medF,c:"#47B4E8",d:`su ${tutti.length} mesi`},
                  {l:"Totale Medie",v:totMed,c:"#E87547",d:"svago + fisse"},
                  {l:"Risparmio Stimato",v:risp,c:risp>=0?"#7BE847":"#E84747",d:"stipendio − totale medie"},
                ].map(r=>(
                  <Card key={r.l} style={{ borderLeft:`3px solid ${r.c}` }}>
                    <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",marginBottom:4 }}>{r.l.toUpperCase()}</div>
                    <div style={{ fontSize:24,color:r.c }}>{fmt(r.v)}</div>
                    <div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#333",marginTop:3 }}>{r.d}</div>
                  </Card>
                ))}
              </div>
            </Sec>
          </div>
        )}

        {/* STORICO */}
        {tab==="storico" && (
          <div className="anim">
            <Sec title="Storico Mensile" color="#47E8C5" right={storIdx!==null?<button onClick={()=>setStorIdx(null)} style={{ background:"none",border:"none",color:"#C8A96E",fontFamily:"'DM Mono',monospace",fontSize:11,cursor:"pointer" }}>← lista</button>:null}>
              {storIdx!==null?(()=>{
                const m = st.storico[storIdx];
                const tM = num(m.totSpese||m.spese?.reduce((a,s)=>a+num(s.costo),0)||0);
                const tF = num(m.totFisse||m.speseFisse?.reduce((a,s)=>a+num(s.costo),0)||0);
                return (
                  <div>
                    <div style={{ fontFamily:"'DM Mono',monospace",fontSize:11,color:"#C8A96E",marginBottom:12 }}>{m.mese} {m.anno}</div>
                    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16 }}>
                      {[{l:"Stipendio",v:m.stipendio,c:"#F0EDE8"},{l:"Spese var.",v:tM,c:"#E87547"},{l:"Spese fisse",v:tF,c:"#47B4E8"},{l:"Svago",v:m.svago,c:"#B447E8"},{l:"Totale",v:m.totaleComplessivo||tM+tF,c:"#C8A96E"}].map(r=>(
                        <Card key={r.l} style={{ ...(r.l==="Totale"?{gridColumn:"span 2"}:{}) }}>
                          <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555",marginBottom:3 }}>{r.l.toUpperCase()}</div>
                          <div style={{ fontSize:18,color:r.c }}>{fmt(r.v)}</div>
                        </Card>
                      ))}
                    </div>
                    {m.spese?.length>0&&(
                      <div>
                        <div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#444",marginBottom:8 }}>VOCI SPESE ({m.spese.length})</div>
                        {m.spese.slice(0,60).map((s,i)=>(
                          <div key={i} style={{ display:"flex",justifyContent:"space-between",padding:"7px 4px",borderBottom:"1px solid #161616" }}>
                            <span style={{ fontSize:12 }}>{s.nome}</span>
                            <span style={{ fontFamily:"'DM Mono',monospace",fontSize:12,color:"#C8A96E" }}>{fmt(s.costo)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })():(
                [...st.storico].reverse().map((m,i)=>{
                  const idx = st.storico.length-1-i;
                  return (
                    <div key={i} onClick={()=>setStorIdx(idx)} className="rh" style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 4px",borderBottom:"1px solid #161616",cursor:"pointer" }}>
                      <div>
                        <div style={{ fontSize:14 }}>{m.mese} {m.anno}</div>
                        <div style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#444",marginTop:2 }}>svago: <span style={{ color:"#B447E8" }}>{fmt(m.svago)}</span> · stipendio: {fmt(m.stipendio)}</div>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontFamily:"'DM Mono',monospace",fontSize:14,color:"#C8A96E" }}>{fmt(m.totaleComplessivo||0)}</div>
                        <div style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#333" }}>{m.spese?.length||0} voci →</div>
                      </div>
                    </div>
                  );
                })
              )}
            </Sec>
          </div>
        )}

        {/* GRAFICI */}
        {tab==="grafici" && (
          <div className="anim">
            <Sec title="Distribuzione mese corrente">
              <Card>
                {pieData.length>0?(
                  <>
                    <ResponsiveContainer width="100%" height={185}>
                      <PieChart>
                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} dataKey="value">
                          {pieData.map((_,i)=><Cell key={i} fill={PALETTE[i%PALETTE.length]} />)}
                        </Pie>
                        <Tooltip formatter={v=>fmt(v)} contentStyle={{ background:"#1A1A1A",border:"1px solid #333",borderRadius:6,fontFamily:"'DM Mono',monospace",fontSize:11 }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{ display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",marginTop:4 }}>
                      {pieData.map((d,i)=><div key={d.name} style={{ display:"flex",alignItems:"center",gap:4 }}><div style={{ width:7,height:7,borderRadius:"50%",background:PALETTE[i%PALETTE.length] }} /><span style={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#666" }}>{d.name}</span></div>)}
                    </div>
                  </>
                ):<div style={{ textAlign:"center",padding:30,color:"#333",fontFamily:"'DM Mono',monospace",fontSize:12 }}>Aggiungi spese per vedere il grafico</div>}
              </Card>
            </Sec>

            {barS.length>0&&(
              <Sec title="Top spese mese">
                <Card>
                  <ResponsiveContainer width="100%" height={170}>
                    <BarChart data={barS} margin={{ top:4,right:4,bottom:22,left:0 }}>
                      <XAxis dataKey="name" tick={{ fontFamily:"'DM Mono',monospace",fontSize:8,fill:"#555" }} angle={-30} textAnchor="end" interval={0} />
                      <YAxis tick={{ fontFamily:"'DM Mono',monospace",fontSize:8,fill:"#444" }} tickFormatter={v=>fmt(v).replace("€","").trim()} width={50} />
                      <Tooltip formatter={v=>fmt(v)} contentStyle={{ background:"#1A1A1A",border:"1px solid #333",borderRadius:6,fontFamily:"'DM Mono',monospace",fontSize:11 }} />
                      <Bar dataKey="valore" radius={[3,3,0,0]}>{barS.map((d,i)=><Cell key={i} fill={d.fill} />)}</Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              </Sec>
            )}

            <Sec title="Andamento storico">
              <Card>
                <ResponsiveContainer width="100%" height={185}>
                  <LineChart data={lineD} margin={{ top:4,right:4,bottom:4,left:0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                    <XAxis dataKey="name" tick={{ fontFamily:"'DM Mono',monospace",fontSize:8,fill:"#555" }} />
                    <YAxis tick={{ fontFamily:"'DM Mono',monospace",fontSize:8,fill:"#444" }} tickFormatter={v=>fmt(v).replace("€","").trim()} width={50} />
                    <Tooltip formatter={v=>fmt(v)} contentStyle={{ background:"#1A1A1A",border:"1px solid #333",borderRadius:6,fontFamily:"'DM Mono',monospace",fontSize:11 }} />
                    <Legend wrapperStyle={{ fontFamily:"'DM Mono',monospace",fontSize:9,color:"#555" }} />
                    <Line type="monotone" dataKey="spese" stroke="#C8A96E" strokeWidth={2} dot={{ r:2 }} name="Spese var." />
                    <Line type="monotone" dataKey="fisse" stroke="#47B4E8" strokeWidth={2} dot={{ r:2 }} name="Fisse" />
                    <Line type="monotone" dataKey="svago" stroke="#B447E8" strokeWidth={2} dot={{ r:2 }} name="Svago" />
                    <Line type="monotone" dataKey="stip" stroke="#7BE847" strokeWidth={1} strokeDasharray="4 2" dot={false} name="Stipendio" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Sec>

            <Sec title="Svago mensile storico">
              <Card>
                <ResponsiveContainer width="100%" height={155}>
                  <BarChart data={[...st.storico.slice(-18),{mese:"Ora",svago:totSv}].map(m=>({ name:`${(m.mese||"Ora").slice(0,3)} ${String(m.anno||"").slice(2)}`, svago:num(m.svago) }))} margin={{ top:4,right:4,bottom:20,left:0 }}>
                    <XAxis dataKey="name" tick={{ fontFamily:"'DM Mono',monospace",fontSize:8,fill:"#555" }} angle={-30} textAnchor="end" interval={0} />
                    <YAxis tick={{ fontFamily:"'DM Mono',monospace",fontSize:8,fill:"#444" }} tickFormatter={v=>fmt(v).replace("€","").trim()} width={50} />
                    <Tooltip formatter={v=>fmt(v)} contentStyle={{ background:"#1A1A1A",border:"1px solid #333",borderRadius:6,fontFamily:"'DM Mono',monospace",fontSize:11 }} />
                    <Bar dataKey="svago" fill="#B447E8" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Sec>

            <Sec title="Patrimonio per conto">
              <Card>
                {st.conti.map((c,i)=>{
                  const v = c.auto?saldoAuto:num(c.saldo);
                  const tot = Math.abs(patrimonio)||1;
                  return (
                    <div key={c.id} style={{ marginBottom:12 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
                        <span style={{ fontSize:13 }}>{c.nome}</span>
                        <span style={{ fontFamily:"'DM Mono',monospace",fontSize:12,color:PALETTE[i] }}>{fmt(v)}</span>
                      </div>
                      <div style={{ background:"#222",borderRadius:3,height:5,overflow:"hidden" }}>
                        <div style={{ height:"100%",width:`${Math.max((v/tot)*100,0)}%`,background:PALETTE[i],borderRadius:3,transition:"width .5s" }} />
                      </div>
                    </div>
                  );
                })}
                <div style={{ borderTop:"1px solid #222",paddingTop:10,display:"flex",justifyContent:"space-between" }}>
                  <span style={{ fontFamily:"'DM Mono',monospace",fontSize:10,color:"#555" }}>PATRIMONIO TOTALE</span>
                  <span style={{ fontFamily:"'DM Mono',monospace",fontSize:14,color:"#C8A96E" }}>{fmt(patrimonio)}</span>
                </div>
              </Card>
            </Sec>
          </div>
        )}
      </div>

      {/* NAV */}
      <div style={{ position:"fixed",bottom:0,left:0,right:0,background:"#0D0D0D",borderTop:"1px solid #1A1A1A",display:"flex",justifyContent:"space-around",padding:"8px 0 12px",zIndex:100 }}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ background:tab===t.id?"#1A1510":"none",border:"none",color:tab===t.id?"#C8A96E":"#444",display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"4px 8px",borderRadius:6 }}>
            <span style={{ fontSize:14,lineHeight:1 }}>{t.icon}</span>
            <span style={{ fontFamily:"'DM Mono',monospace",fontSize:8,letterSpacing:"0.08em",textTransform:"uppercase" }}>{t.label}</span>
          </button>
        ))}
      </div>

      {toast&&(
        <div style={{ position:"fixed",bottom:86,left:"50%",transform:"translateX(-50%)",background:toast.err?"#2E1212":"#122E1A",border:`1px solid ${toast.err?"#E84747":"#2A4A33"}`,color:toast.err?"#E84747":"#7BE847",padding:"9px 20px",borderRadius:30,fontFamily:"'DM Mono',monospace",fontSize:12,zIndex:300,animation:"fd .2s",whiteSpace:"nowrap" }}>{toast.msg}</div>
      )}
    </div>
  );
}
