const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB connection
const mongoose = require('mongoose');
const mongoUrl = "mongodb+srv://admin:admin2002@admin.gnhjjgc.mongodb.net/?retryWrites=true&w=majority&appName=admin";

mongoose.connect(mongoUrl).then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.log(err);
});

// Models
require('./UserDetails')
const User = mongoose.model('UserInfo');
const Admin = mongoose.model('LoginInfo');
const Candidate = mongoose.model('Candidates');
const Timer = mongoose.model('Timer');

app.get("/", (req, res) => {
  res.send({ status: "Started with Jonathan" });
});

// User Register
app.post("/register", async (req, res) => {
  const { name, country, state, city, phone, dob, email, password } = req.body;
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.send({ status: "Error", data: "User already exists" });
  }

  try {
    await User.create({ name, country, state, city, phone, dob, email, password });
    res.send({ status: "Success", data: "User Registered Successfully" });
  } catch (error) {
    res.send({ status: "Error", data: error });
  }
});

// User Sign In
app.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.send({ status: "Error", data: "Please enter email and password" });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.send({ status: "Error", data: "User not found" });
    }

    if (user.password !== password) {
      return res.send({ status: "Error", data: "Incorrect password" });
    }

    res.send({ status: "Success", data: "Login successful" });
  } catch (error) {
    res.send({ status: "Error", data: error.message });
  }
});

// Admin Sign In
app.post("/adminsignin", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.send({ status: "Error", data: "Please enter email and password" });
  }

  try {
    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.send({ status: "Error", data: "User not found" });
    }

    if (admin.password !== password) {
      return res.send({ status: "Error", data: "Incorrect password" });
    }

    res.send({ status: "Success", data: "Login successful" });
  } catch (error) {
    res.send({ status: "Error", data: error.message });
  }
});

// Add Candidate
app.post('/addcandidate', async (req, res) => {
  const { position, state, name, image, party } = req.body;

  if (!position || !state || !name || !image || !party) {
    return res.send({ status: "Error", data: "All fields are required" });
  }

  try {
    await Candidate.create({ position, state, name, image, party });
    res.send({ status: "Success", data: "Candidate Added Successfully" });
  } catch (error) {
    res.send({ status: "Error", data: error.message });
  }
});

// Get Candidates
app.get('/getcandidates', async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.send({ status: "Success", data: candidates });
  } catch (error) {
    res.send({ status: "Error", data: error.message });
  }
});

// ✅ Delete Candidate
app.delete('/deletecandidate/:id', async (req, res) => {
  try {
    const candidateId = req.params.id;
    const deletedCandidate = await Candidate.findByIdAndDelete(candidateId);

    if (!deletedCandidate) {
      return res.send({ status: "Error", data: "Candidate Not Found" });
    }

    res.send({ status: "Success", data: "Candidate Deleted Successfully" });
  } catch (error) {
    res.send({ status: "Error", data: error.message });
  }
});

// ✅ Update Candidate
app.put('/updatecandidate/:id', async (req, res) => {
  try {
    const candidateId = req.params.id;
    const { name, position, state, party, image } = req.body;

    const updatedCandidate = await Candidate.findByIdAndUpdate(
      candidateId,
      { name, position, state, party, image },
      { new: true }
    );

    if (!updatedCandidate) {
      return res.send({ status: "Error", data: "Candidate Not Found" });
    }

    res.send({ status: "Success", data: "Candidate Updated Successfully" });
  } catch (error) {
    res.send({ status: "Error", data: error.message });
  }
});

app.post("/settime", async (req, res) => {
  const { hours, minutes, seconds } = req.body;

  if (hours === undefined || minutes === undefined || seconds === undefined) {
    return res.send({ status: "Error", data: "All fields (hours, minutes, seconds) are required" });
  }

  const totalSeconds = (parseInt(hours) * 3600) + (parseInt(minutes) * 60) + parseInt(seconds);

  try {
    let existingTimer = await Timer.findOne();

    if (existingTimer) {
      existingTimer.time = totalSeconds;
      await existingTimer.save();
    } else {
      await Timer.create({ time: totalSeconds });
    }

    res.send({ status: "Success", data: "Time set successfully" });
  } catch (error) {
    res.send({ status: "Error", data: error.message });
  }
});

// Get Timer
app.get("/gettime", async (req, res) => {
  try {
    let timer = await Timer.findOne();

    if (!timer) {
      return res.send({ status: "Error", data: "No timer set" });
    }

    res.send({ status: "Success", data: timer });
  } catch (error) {
    res.send({ status: "Error", data: error.message });
  }
});

app.listen(5001, () => {
  console.log('Node app is running on port 5001');
});
