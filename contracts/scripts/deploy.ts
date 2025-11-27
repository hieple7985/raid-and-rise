import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying RaidAndRise with account:", deployer.address);

  const factory = await ethers.getContractFactory("RaidAndRise");
  const contract = await factory.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("RaidAndRise deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
