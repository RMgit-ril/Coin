import { network } from "hardhat";
const { ethers } = await network.connect();

async function main() {
    const signers = await ethers.getSigners();

    const pemilikRoyalty = signers[3];
    const yangPanggilFunction = signers[4];

    const TesRoyalty = await ethers.getContractFactory("CalculatorWithRoyalty");
    const tesRoyalty = await TesRoyalty.deploy(pemilikRoyalty, 1);
    await tesRoyalty.waitForDeployment();

    const a = 123;
    const b = 10;

    const tesRoyaltyConnected = tesRoyalty.connect(yangPanggilFunction);

    const tx = await tesRoyaltyConnected.multiply(a, b, {
        value: ethers.parseEther("10")
    });
    await tx.wait();

    const [result, royalty] = await tesRoyaltyConnected.multiply.staticCall(a, b, {
        value: ethers.parseEther("10")
    });

    console.log("result: ", result.toString());
    console.log("Royalty: ", ethers.formatEther(royalty));
    console.log("Finish");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});