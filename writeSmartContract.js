const ethers = require("ethers");
const abi = require("./abi.json");
require("dotenv").config();

async function writeContract() {
  const provider = new ethers.JsonRpcProvider(
    "https://ethereum-sepolia-rpc.publicnode.com",
  );
  const contractAddress = "0x36243EB339A33946A9B6fbC4686b2A118488992c";

  const privateKey = process.env.PRIVATE_KEY;

  const wallet = new ethers.Wallet(privateKey, provider);

  const contractInstance = new ethers.Contract(contractAddress, abi, wallet);

  // Calling the functions of the contract
  await contractInstance.store(20);
}
writeContract();
