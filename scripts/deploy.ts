import { network } from "hardhat";

const { ethers } = await network.connect({
    network: "hardhatOp",
    chainType: "op",
});

async function main() {
    // 1️⃣ Compile and deploy the contract
    const Hello = await ethers.getContractFactory("Hello");
    const hello = await Hello.deploy();
    await hello.waitForDeployment();

    console.log("✅ Hello contract deployed to:", await hello.getAddress());

    const [deployer] = await ethers.getSigners();

    const [message, owner] = await hello.getHello(deployer.address);

    console.log("📜 Contract output:");
    console.log("Message:", message);
    console.log("Owner:", owner);

}

// 4️⃣ Run the script safely
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
