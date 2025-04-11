# set PATH so it includes HLF bin if it exists
if [ -d "/workspaces/bpac/fabric-samples/bin" ] ; then
 PATH="/workspaces/bpac/fabric-samples/bin:$PATH"
fi

chmod -R 0755 ./crypto-config
# Delete existing artifacts
rm -rf ./crypto-config

#Generate Crypto artifacts for organizations
cryptogen generate --config=./crypto-config.yaml --output=./crypto-config/

configtxgen -profile SampleMultiNodeEtcdRaft -channelID system-channel -outputBlock ./system-genesis-block/genesis.block
configtxgen -profile AdoptionChannel -outputCreateChannelTx ./net-channel/adoptionchannel.tx -channelID adoptionchannel
configtxgen -profile PetRecordsChannel -outputCreateChannelTx ./net-channel/petrecordschannel.tx -channelID petrecordschannel
