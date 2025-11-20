#!/bin/bash
export ORG_CONTEXT=pet
export ORG_NAME=Adopter
export CORE_PEER_LOCALMSPID=AdopterMSP
# Logging specifications
export FABRIC_LOGGING_SPEC=INFO
# Location of the core.yaml
export FABRIC_CFG_PATH=/workspaces/PawChain/config/adopter

# Address of the peer
export CORE_PEER_ADDRESS=peer0.adopter.petadopter.com:7051
# Local MSP for the admin - Commands need to be executed as org admin
export CORE_PEER_MSPCONFIGPATH=/workspaces/PawChain/config/crypto-config/peerOrganizations/petadopter.com/users/Admin@petadopter.com/msp

# Address of the orderer
export ORDERER_ADDRESS=orderer.pawchain.com:7050
export CORE_PEER_TLS_ENABLED=false

#### Chaincode related properties
export CC_NAME="pawchainmgt"
export CC_PATH="./chaincodes/pawchainmgt/"
export CC_CHANNEL_ID="pawchainchannel"
export CC_LANGUAGE="golang"


export GO111MODULE=on
export GOFLAGS="-mod=mod"

# Properties of Chaincode
export INTERNAL_DEV_VERSION="1.0"
export CC_VERSION="1.4"
export CC2_PACKAGE_FOLDER="./chaincodes/packages/"
export CC2_SEQUENCE=1
export CC2_INIT_REQUIRED="--init-required"
# Create the package with this name
export CC_PACKAGE_FILE="$CC2_PACKAGE_FOLDER$CC_NAME.$CC_VERSION-$INTERNAL_DEV_VERSION.tar.gz"
# Extracts the package ID for the installed chaincode
export CC_LABEL="$CC_NAME.$CC_VERSION-$INTERNAL_DEV_VERSION"
export GOFLAGS="-buildvcs=false"

peer channel list

#. tool-bins/set_peer_shelter.sh 
#peer channel create -c pawchainchannel -f ./config/pawchainchannel/pawchainchannel.tx --outputBlock ./config/pawchainchannel/pawchainchannel.block -o $ORDERER_ADDRESS
#peer channel join -b ./config/pawchainchannel/pawchainchannel.block -o $ORDERER_ADDRESS