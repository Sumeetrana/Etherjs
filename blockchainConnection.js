const ethers = require("ethers");

async function fetchAccountBalance() {
  const provider = new ethers.JsonRpcProvider(
    "https://ethereum.publicnode.com",
  );
  const balance = await provider.getBalance(
    "0xe688b84b23f322a994a53dbf8e15fa82cdb71127",
  );
  const etherBalance = ethers.formatEther(balance)
  console.log(etherBalance);
}

fetchAccountBalance();
