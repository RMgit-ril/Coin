import { network } from "hardhat";
const { ethers } = await network.connect();

async function main() {
    const signers = await ethers.getSigners();
    for (let i = 0; i < 20; i++) {
        const balance = await ethers.provider.getBalance(signers[i]);
        console.log("account ", i, " balance: ", ethers.formatEther(balance));
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
}); 