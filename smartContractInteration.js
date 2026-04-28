const ethers = require("ethers");
const abi = require("./abi.json");

async function readContract() {
  const provider = new ethers.JsonRpcProvider(
    "https://ethereum-sepolia-rpc.publicnode.com",
  );
  const contractAddress = "0x36243EB339A33946A9B6fbC4686b2A118488992c";
  const contractInstance = new ethers.Contract(contractAddress, abi, provider);

  // Calling the functions of the contract
  let value = await contractInstance.retrieve();
  console.log("Value: ", value);
}
readContract();
