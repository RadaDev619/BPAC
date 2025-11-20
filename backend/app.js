const express = require('express');
const { Gateway, Wallets } = require('fabric-network');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const dotenv = require('dotenv');


// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Serve static files from the React app
app.use(express.static(path.join(__dirname, "../frontend/dist/index.html")));
app.use('/uploads', express.static('uploads'));

// // Handle all other routes by serving index.html
// app.get("*", (req, res) => {
//   res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
// });

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'pet-adoption-secret-key';

// Multer storage configuration for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads');
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});
const upload = multer({ storage: storage });

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// Role-based access control middleware
const authorizeRoles = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied. Insufficient permissions.' });
    }
    next();
  };
};

// Organization mapping
const orgMappings = {
  'shelter': 'ShelterMSP',
  'petadopter': 'AdopterMSP',
  'vet': 'VetMSP'
};

// Get identity based on organization
const getIdentityForOrg = (org) => {
  switch (org) {
    case 'shelter':
    case 'any':
      return 'Admin@shelter.com';
    case 'petadopter':
    case 'any':
      return 'Admin@petadopter.com';
    case 'vet':
    case 'any':
      return 'Admin@petvet.com';
    default:
      throw new Error(`Unknown organization: ${org}`);
  }
};

// Get contract for the specified organization
async function getContract(org) {
  try {
    const walletPath = path.join(process.cwd(), "wallet");
    const wallet = await Wallets.newFileSystemWallet(walletPath);
    const identity = await wallet.get(getIdentityForOrg(org));
    console.log("Iden" + identity)

    if (!identity) {
      throw new Error(`Identity for ${org} not found in wallet`);
    }

    const gateway = new Gateway();
    const connectionProfile = JSON.parse(
      fs.readFileSync(path.resolve(__dirname, "connection.json"), "utf8")
    );

    const connectionOptions = {
      wallet,
      identity: identity,
      discovery: { enabled: false, asLocalhost: true },
    };

    await gateway.connect(connectionProfile, connectionOptions);
    const network = await gateway.getNetwork("pawchainchannel");
    const contract = network.getContract("pawchainmgt");

    // Store gateway in the contract object for later disconnection
    contract.gateway = gateway;
    return contract;
  } catch (error) {
    console.error(`Failed to get contract: ${error}`);
    throw error;
  }
}

// Submit transaction to the chaincode
async function submitTransaction(org, functionName, ...args) {
  let contract;
  try {
    contract = await getContract(org);
    const result = await contract.submitTransaction(functionName, ...args);

    // For Go chaincode, we need to parse the result if it's a JSON string
    if (result && result.length > 0) {
      try {
        // Try to parse as JSON first
        return JSON.stringify(JSON.parse(result.toString()));
      } catch (e) {
        // If not valid JSON, return as string
        return result.toString();
      }
    }
    console.log("Nothing")
    return "{}"; // Return empty object if no result
  } catch (error) {
    console.error(`Failed to submit transaction: ${error}`);
    throw error;
  } finally {
    if (contract && contract.gateway) {
      await contract.gateway.disconnect();
    }
  }
}

// Evaluate transaction from the chaincode
async function evaluateTransaction(org, functionName, ...args) {
  let contract;
  try {
    contract = await getContract(org);
    console.log(contract)
    const result = await contract.evaluateTransaction(functionName, ...args);
    console.log("evaluate Transcation: " + result.toString());
    // For Go chaincode, we need to parse the result if it's a JSON string
    if (result && result.length > 0) {
      try {
        // Try to parse as JSON first
        return JSON.stringify(JSON.parse(result.toString()));
      } catch (e) {
        // If not valid JSON, return as string
        return result.toString();
      }
    }
    console.log("Nothing")
    return "{}"; // Return empty object if no result
  } catch (error) {
    console.error(`Failed to evaluate transaction: ${error}`);
    throw error;
  } finally {
    if (contract && contract.gateway) {
      await contract.gateway.disconnect();
    }
  }
}

// ==================== Authentication Routes ====================

// Login route
app.post('/api/auth/login', (req, res) => {
  try {
    const { cid, username, password, role } = req.body;

    // In a real application, you would validate credentials against a database
    // For this demo, we'll use hardcoded values
    const validUsers = {
      'shelter_admin': { password: 'password', role: 'shelter', name: 'Shelter Admin', cid: '12220001' },
      'adopter_user': { password: 'password', role: 'petadopter', name: 'Pet Adopter', cid: '12220034' },
      'vet_admin': { password: 'password', role: 'vet', name: 'Veterinary Authority', cid: '12220002' },
    };

    const user = validUsers[username];

    if (!user || user.password !== password || (role && user.role !== role)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.cid, name: user.name, role: user.role, org: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.cid, // Use cid if available, otherwise use username
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    console.error(`Login error: ${error}`);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Logout route
app.post('/api/auth/logout', authenticateToken, (req, res) => {
  // In a stateless JWT authentication system, the client is responsible for discarding the token
  // The server doesn't need to do anything special
  res.json({ message: 'Logged out successfully' });
});

// ==================== Pet Routes ====================

// Get all pets with optional filters
app.get('/api/pets', authenticateToken, async (req, res) => {
  try {
    // Convert query parameters to a JSON string for the chaincode
    // const queryString = JSON.stringify(req.query);
    const status = "available";// Default to 'available' if no status is provided
  
    // Any organization can query pets
    const org = req.user.org; // Default to adopter if not authenticated

    const result = await evaluateTransaction(org, 'GetAllPets', status);
    // console.log(queryString);
      console.log(status)
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to get pets: ${error}`);
    res.status(500).json({ error: `Failed to get pets: ${error.message}` });
  }
});


app.get('/api/allPets', async (req, res) => {
  try{
    const org = req.user?.org || 'any'; // Default to adopter if not authenticated
    const result = await evaluateTransaction(org, 'GetAllPetsUnfiltered');

    res.json(JSON.parse(result));
  } catch(error){
    console.error(`Failed to get all pets: ${error}`);
    res.status(500).json({ error: `Failed to get all pets: ${error.message}` });
  }
})

// Get a specific pet by ID
app.get('/api/pets/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Any organization can get pet details
    const org = req.user?.org || 'shelter'; // Default to adopter if not authenticated
    console.log(org)
    const result = await evaluateTransaction(org, 'GetPet', id);
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to get pet: ${error}`);
    if (error.message.includes('does not exist')) {
      res.status(404).json({ error: `Pet with ID ${req.params.id} not found` });
    } else {
      res.status(500).json({ error: `Failed to get pet: ${error.message}` });
    }
  }
});

app.get('/api/getPet/cid', authenticateToken, async (req, res) => {
  try{

  }catch(error){

  }
})

// Add a new pet (shelter only)
app.post('/api/pets', authenticateToken, authorizeRoles(['shelter']), upload.single('image'), async (req, res) => {
  try {
    const {
      id,
      name,
      age,
      breed,
      type,
      gender,
      location,
      description,
      medicalHistory,
      shelterInfo
    } = req.body;

    // If an image was uploaded, set the imageUrl
    let imageUrl = '';
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const result = await submitTransaction(
      'shelter',
      'CreatePet',
      id,
      name,
      age,
      breed,
      type,
      gender,
      location,
      description,
      imageUrl,
      medicalHistory || '{}',
      shelterInfo || '{}'
    );

    res.status(201).json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to create pet: ${error}`);
    res.status(500).json({ error: `Failed to create pet: ${error.message}` });
  }
});

// Update a pet (shelter only)
app.put('/api/pets/:id', authenticateToken, authorizeRoles(['shelter']), upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;

    // Get the current pet data
    const currentPetData = await evaluateTransaction('shelter', 'GetPet', id);
    const currentPet = JSON.parse(currentPetData);

    // Prepare update data
    const updateData = { ...req.body };

    // If an image was uploaded, update the imageUrl
    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    // Convert update data to JSON string
    const petData = JSON.stringify(updateData);

    const result = await submitTransaction('shelter', 'UpdatePet', id, petData);
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to update pet: ${error}`);
    if (error.message.includes('does not exist')) {
      res.status(404).json({ error: `Pet with ID ${req.params.id} not found` });
    } else {
      res.status(500).json({ error: `Failed to update pet: ${error.message}` });
    }
  }
});

app.put('/api/pet/:id', authenticateToken, authorizeRoles(['vet']), async (req, res) => {
  try{
    const {id} = req.params;
    const { medicalHistory } = req.body;
    
    // Convert medicalHistory to JSON string
    const medicalHistoryData = JSON.stringify(medicalHistory);
    const result = await submitTransaction('vet', 'UpdatePetMedicalHistory', id, medicalHistoryData);
    res.json(JSON.parse(result));

  }catch(error){
    console.error(`Failed to update pet: ${error}`);
    if (error.message.includes('does not exist')) {
      res.status(404).json({ error: `Pet with ID ${req.params.id} not found` });
    } else {
      res.status(500).json({ error: `Failed to update pet: ${error.message}` });
    }
  }
})

// Delete a pet (shelter only)
app.delete('/api/pets/:id', authenticateToken, authorizeRoles(['shelter']), async (req, res) => {
  try {
    const { id } = req.params;
    const result = await submitTransaction('shelter', 'DeletePet', id);
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to delete pet: ${error}`);
    if (error.message.includes('does not exist')) {
      res.status(404).json({ error: `Pet with ID ${req.params.id} not found` });
    } else {
      res.status(500).json({ error: `Failed to delete pet: ${error.message}` });
    }
  }
});

app.delete('/api/adoption-requests/:id', authenticateToken, authorizeRoles(['shelter']), async (req, res) => {
  try {
    const { id } = req.params;
    const result = await submitTransaction('shelter', 'DeleteAdoptionRequest', id);
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to delete adoption request: ${error}`);
    if (error.message.includes('does not exist')) {
      res.status(404).json({ error: `Adoption request with ID ${req.params.id} not found` });
    } else {
      res.status(500).json({ error: `Failed to delete adoption request: ${error.message}` });
    }
  }
})


app.get('/api/ownerpet/:cid', authenticateToken, async (req, res) => {
  try{
    const { cid } = req.params;

    // Use the user's organization
    const org = req.user.org || 'any'; // Default to adopter if not authenticated

    const result = await evaluateTransaction(org, 'QueryPetsByOwnerCID', cid);
    res.json(JSON.parse(result));
  }catch{
    res.status(500).json({ error: 'Failed to get owner pets' });
  }
})
// ==================== Adoption Request Routes ====================

// Get all adoption requests (filtered by role)
app.get('/api/adoption-requests', authenticateToken, async (req, res) => {
  try {
    // Convert query parameters to a JSON string for the chaincode
    const queryString = JSON.stringify(req.query);

    // Use the user's organization
    const org = req.user.org;

    const result = await evaluateTransaction(org, 'QueryAdoptionRequests', queryString);
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to get adoption requests: ${error}`);
    res.status(500).json({ error: `Failed to get adoption requests: ${error.message}` });
  }
});

app.get('/api/adoption-requests/all', async (req, res) => {
  try{
    const org = req.user?.org || 'any'; // Default to adopter if not authenticated
    const result = await evaluateTransaction(org, 'GetAllAdoptionRequests');
    res.json(JSON.parse(result));


  }catch(error){
    console.error(`Failed to get all adoption requests: ${error}`);
    res.status(500).json({ error: `Failed to get all adoption requests: ${error.message}` });
  }
});

// Get a specific adoption request
app.get('/api/adoption-requests/:cid', authenticateToken, async (req, res) => {
  try {
    const { cid } = req.params;

    // Use the user's organization
    const org = req.user.org; // Default to petadopter if not authenticated

    const result = await evaluateTransaction(org, 'GetAdoptionRequestsByAdopter', cid);
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to get adoption request: ${error}`);
    if (error.message.includes('does not exist')) {
      res.status(404).json({ error: `Adoption request with ID ${req.params.id} not found` });
    } else {
      res.status(500).json({ error: `Failed to get adoption request: ${error.message}` });
    }
  }
});

// Create a new adoption request (adopter only)
app.post('/api/adoption-requests', authenticateToken, authorizeRoles(['petadopter']), upload.array('documents', 5), async (req, res) => {
  try {
    const {
      id,
      petId,
      adopterInfo,
      reasonsForAdoption
    } = req.body;

    // Process uploaded documents
    const documentUrls = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        documentUrls.push(`/uploads/${file.filename}`);
      });
    }

    const result = await submitTransaction(
      'petadopter',
      'CreateAdoptionRequest',
      id,
      petId,
      adopterInfo || '{}',
      reasonsForAdoption || '',
      JSON.stringify(documentUrls)
    );

    res.status(201).json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to create adoption request: ${error}`);
    res.status(500).json({ error: `Failed to create adoption request: ${error.message}` });
  }
});

// Update the status of an adoption request (shelter/vet only)
app.put('/api/adoption-requests/:id/status', authenticateToken, authorizeRoles(['shelter', 'vet']), async (req, res) => {
  try {
    const { id } = req.params;
    const { status, comments } = req.body;

    // Use the user's organization
    const org = req.user.org;

    // Validate status
    if (status !== 'approved' && status !== 'rejected') {
      return res.status(400).json({ error: 'Status must be either "approved" or "rejected"' });
    }

    const result = await submitTransaction(
      org,
      'UpdateAdoptionRequestStatus',
      id,
      status,
      req.user.id,
      comments || ''
    );

    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to update adoption request status: ${error}`);
    if (error.message.includes('does not exist')) {
      res.status(404).json({ error: `Adoption request with ID ${req.params.id} not found` });
    } else {
      res.status(500).json({ error: `Failed to update adoption request status: ${error.message}` });
    }
  }
});

// Get adoption requests for a specific user
app.get('/api/adoption-requests/user/:userId', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;

    // Ensure users can only see their own requests unless they are shelter/vet
    if (req.user.id !== userId && !['shelter', 'vet'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied. You can only view your own adoption requests.' });
    }

    // Use the user's organization
    const org = req.user.org;

    // Create a query that filters by user ID
    const queryString = JSON.stringify({
      'adopterInfo.name': userId
    });

    const result = await evaluateTransaction(org, 'QueryAdoptionRequests', queryString);
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to get user adoption requests: ${error}`);
    res.status(500).json({ error: `Failed to get user adoption requests: ${error.message}` });
  }
});

// ==================== User Routes ====================

// Get the current user's profile
app.get('/api/users/profile', authenticateToken, (req, res) => {
  // Return the user information from the JWT token
  res.json({
    id: req.user.id,
    name: req.user.name,
    role: req.user.role,
    org: req.user.org
  });
});

// Update the current user's profile
app.put('/api/users/profile', authenticateToken, (req, res) => {
  try {
    // In a real application, you would update the user's profile in a database
    // For this demo, we'll just return the updated profile
    const updatedProfile = {
      ...req.user,
      ...req.body,
      // Don't allow changing the role or id
      id: req.user.id,
      role: req.user.role,
      org: req.user.org
    };

    res.json(updatedProfile);
  } catch (error) {
    console.error(`Failed to update profile: ${error}`);
    res.status(500).json({ error: `Failed to update profile: ${error.message}` });
  }
});

// ==================== Statistics Routes ====================

// Get adoption statistics
app.get('/api/statistics', async (req, res) => {
  try {
    // Any organization can get statistics
    const org = req.user?.org || 'adopter'; // Default to adopter if not authenticated

    const result = await evaluateTransaction(org, 'GetStatistics');
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to get statistics: ${error}`);
    res.status(500).json({ error: `Failed to get statistics: ${error.message}` });
  }
});

// Get statistics for a specific year
app.get('/api/statistics/:year', async (req, res) => {
  try {
    const { year } = req.params;

    // Any organization can get statistics
    const org = req.user?.org || 'adopter'; // Default to adopter if not authenticated

    const result = await evaluateTransaction(org, 'GetStatistics');
    const statistics = JSON.parse(result);

    // Filter statistics for the specified year
    const yearlyData = statistics.yearlyData.find(item => item.year === year) || null;
    const monthlyData = statistics.monthlyData[year] || null;

    res.json({
      year,
      yearlyData,
      monthlyData
    });
  } catch (error) {
    console.error(`Failed to get statistics for year ${req.params.year}: ${error}`);
    res.status(500).json({ error: `Failed to get statistics for year ${req.params.year}: ${error.message}` });
  }
});

// Update statistics (vet only)
app.put('/api/statistics', authenticateToken, authorizeRoles(['vet']), async (req, res) => {
  try {
    // Convert statistics data to JSON string
    const statisticsData = JSON.stringify(req.body);

    const result = await submitTransaction('vet', 'UpdateStatistics', statisticsData);
    res.json(JSON.parse(result));
  } catch (error) {
    console.error(`Failed to update statistics: ${error}`);
    res.status(500).json({ error: `Failed to update statistics: ${error.message}` });
  }
});

// ==================== Root Route ====================

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Pet Adoption API',
    version: '1.0.0',
    endpoints: [
      '/api/auth/login',
      '/api/auth/logout',
      '/api/pets',
      '/api/adoption-requests',
      '/api/users/profile',
      '/api/statistics'
    ]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});



module.exports = app; // Exporting app
