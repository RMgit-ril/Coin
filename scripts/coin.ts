import { network } from "hardhat";
const { ethers } = await network.connect();

async function main() {
    const signers = await ethers.getSigners();
    const owner = signers[4];
    const account1 = signers[5];
    const account2 = signers[6];
    const account3 = signers[7];
    const account4 = signers[8];

    const myCoin = await ethers.getContractFactory("MyCoin");
    // const deployCoin = await myCoin.deploy(owner.address);
    // await deployCoin.waitForDeployment();
    // console.log("Token deployed at:", await deployCoin.getAddress());
    const deployCoin = myCoin.attach("0x8A791620dd6260079BF849Dc5567aDC3F2FdC318");

    const symbol = await deployCoin.symbol();


    const addressA = signers[5];
    const addressB = signers[6];

    const AConnect = await deployCoin.connect(signers[5]);
    const BConnect = await deployCoin.connect(signers[6]);

    const balance = await AConnect.getBalance(addressA);
    console.log(`AccountA Balance: ${ethers.formatEther(balance)} ${symbol}`);

    const tx = await AConnect.transferCoin(addressA, addressB, ethers.parseEther("1"));
    await tx.wait();

    const balance1 = await BConnect.getBalance(addressB);
    console.log(`AccountB Balance: ${ethers.formatEther(balance1)} ${symbol}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});