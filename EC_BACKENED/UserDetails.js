const mongoose = require('mongoose');

const userDetailSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  dob: {
    type: String, // You can use Date if you want
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
}, { collection: "UserInfo" });
mongoose.model('UserInfo', userDetailSchema);


//This code is for admindashboard login
const adminDetailSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
}, { collection: "LoginInfo" });

mongoose.model('LoginInfo', adminDetailSchema);

//This code is for candidate registration

// This code is for candidate registration
const candidateSchema = new mongoose.Schema({
  position: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  party: {
    type: String,
    required: true,
  },
}, { collection: "Candidates" });

mongoose.model('Candidates', candidateSchema);


// Timer Schema
const timerSchema = new mongoose.Schema({
  time: {
    type: Number,
    required: true,
  }
}, { collection: "Timer" });

mongoose.model('Timer', timerSchema);
