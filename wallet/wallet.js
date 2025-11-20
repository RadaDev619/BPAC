/**
 * Demonstrates the use of the Wallet API
 * 
 * Utility for managing the wallet for users in a Hyperledger Fabric network.
 */

// Required modules
const fs = require('fs');
const path = require('path');
const { Wallets } = require('fabric-network');

// Crypto materials path
const CRYPTO_CONFIG = path.resolve(__dirname, '../config/crypto-config');
const CRYPTO_CONFIG_PEER_ORGS = path.join(CRYPTO_CONFIG, 'peerOrganizations');

// Wallet folder path
const WALLET_FOLDER = './wallet';
let wallet;

// Entry point
main();

async function main() {
    // Default action is 'list'
    let action = 'list';

    if (process.argv.length > 2) {
        action = process.argv[2];
    } else {
        console.log(`
Usage:
    node wallet.js list
    node wallet.js add <org> <user>
    node wallet.js export <org> <user>
        `);
        return;
    }

    // Initialize file system wallet
    wallet = await Wallets.newFileSystemWallet(WALLET_FOLDER);

    switch (action) {
        case 'list':
            console.log("List of identities in wallet:");
            await listIdentities();
            break;

        case 'add':
        case 'export':
            if (process.argv.length < 5) {
                console.error("For 'add' or 'export', both <org> and <user> are required!");
                process.exit(1);
            }

            const org = process.argv[3];
            const user = process.argv[4];

            if (action === 'add') {
                await addToWallet(org, user);
                console.log('Done adding/updating.');
            } else {
                await exportIdentity(org, user);
            }
            break;

        default:
            console.error("Invalid action provided.");
    }
}

/**
 * Adds a new identity to the wallet
 * @param {string} org - The organization name
 * @param {string} user - The user name
 */
async function addToWallet(org, user) {
    try {
        const cert = readCertCryptogen(org, user);
        const key = readPrivateKeyCryptogen(org, user);
        const mspId = createMSPId(org);
        const identityLabel = createIdentityLabel(org, user);

        const userIdentity = await wallet.get(identityLabel);
        if (userIdentity) {
            console.log(`An identity for the user "${identityLabel}" already exists in the wallet.`);
            return;
        }

        const identity = {
            credentials: {
                certificate: cert,
                privateKey: key,
            },
            mspId: mspId,
            type: 'X.509',
        };

        await wallet.put(identityLabel, identity);
        console.log(`Successfully added user "${identityLabel}" to the wallet.`);
    } catch (e) {
        console.error(`Error reading certificate or key for ${org}/${user}:`, e.message);
        process.exit(1);
    }
}

/**
 * Lists all identities in the wallet
 */
/**
 * Lists all identities in the wallet
 */
async function listIdentities() {
    try {
        console.log("Identities in Wallet:");
        const identities = await wallet.list();

        if (identities.length === 0) {
            console.log("No identities found in the wallet.");
            return;
        }

        // Get full identity details for each label
        for (const label of identities) {
            const identity = await wallet.get(label);
            if (identity) {
                console.log(`- Label: ${label}`);
                console.log(`  MSP ID: ${identity.mspId}`);
                console.log(`  Type: ${identity.type}`);
                console.log(`  Certificate: ${identity.credentials.certificate.substring(0, 50)}...`);
                console.log('----------------------------------------');
            }
        }
    } catch (error) {
        console.error('Error listing identities:', error);
    }
}
// async function listIdentities() {
//     const identities = await wallet.list();
//     identities.forEach(identity => {
//         console.log(`User: ${identity.label}`);
//     });
// }

/**
 * Exports a specific identity from the wallet
 * @param {string} org - The organization name
 * @param {string} user - The user name
 */
async function exportIdentity(org, user) {
    const label = createIdentityLabel(org, user);
    const identity = await wallet.export(label);

    if (!identity) {
        console.log(`Identity ${user} for ${org} not found in the wallet.`);
    } else {
        console.log(identity);
    }
}

/**
 * Reads the content of the user's certificate file
 * @param {string} org - The organization name
 * @param {string} user - The user name
 * @returns {string} certificate content
 */
function readCertCryptogen(org, user) {
    const certPath = path.join(
        CRYPTO_CONFIG_PEER_ORGS,
        `${org}.com/users/${user}@${org}.com/msp/signcerts/${user}@${org}.com-cert.pem`
    );
    return fs.readFileSync(certPath).toString();
}

/**
 * Reads the content of the user's private key file
 * @param {string} org - The organization name
 * @param {string} user - The user name
 * @returns {string} private key content
 */
function readPrivateKeyCryptogen(org, user) {
    const keyFolder = path.join(
        CRYPTO_CONFIG_PEER_ORGS,
        `${org}.com/users/${user}@${org}.com/msp/keystore`
    );

    const keyFiles = fs.readdirSync(keyFolder);
    const keyFile = keyFiles[0]; // Assuming one key file per user
    return fs.readFileSync(path.join(keyFolder, keyFile)).toString();
}

/**
 * Creates an MSP ID from an organization name
 * @param {string} org - The organization name
 * @returns {string} MSP ID
 */
function createMSPId(org) {
    return org.charAt(0).toUpperCase() + org.slice(1) + 'MSP';
}

/**
 * Creates a label for an identity in the wallet
 * @param {string} org - The organization name
 * @param {string} user - The user name
 * @returns {string} identity label
 */
function createIdentityLabel(org, user) {
    return `${user}@${org}.com`;
}
