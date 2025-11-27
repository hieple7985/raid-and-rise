import { expect } from "chai";
import { ethers } from "hardhat";

describe("RaidAndRise", () => {
  it("increments user and clan score on submitRun", async () => {
    const [player] = await ethers.getSigners();

    const factory = await ethers.getContractFactory("RaidAndRise");
    const contract = await factory.deploy();
    await contract.waitForDeployment();

    const clanId = ethers.encodeBytes32String("ALPHA");
    await contract.connect(player).submitRun(clanId, 1, 10);

    const userScore = await contract.getUserScore(player.address);
    const clanScore = await contract.getClanScore(clanId);

    expect(userScore).to.equal(10n);
    expect(clanScore).to.equal(10n);
  });
});
