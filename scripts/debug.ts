import { network } from "hardhat";

async function debugContract() {
    const { ethers } = await network.connect({
        network: "hardhatOp",
        chainType: "op",
    });

    console.log("Connected to network");

    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    const [deployer] = await ethers.getSigners();
    console.log("Deployer address:", deployer.address);

    // Check if contract exists at address
    const code = await ethers.provider.getCode(contractAddress);
    console.log("Contract code at address:", code);
    console.log("Code length:", code.length);

    if (code === "0x") {
        console.log("❌ No contract deployed at this address!");
        return;
    }

    // Get the contract factory
    const Hello = await ethers.getContractFactory("Hello");
    console.log("Got contract factory");

    // Try to attach to the contract
    const H = await Hello.attach(contractAddress);
    console.log("Attached to contract at:", contractAddress);

    try {
        // Try a simple call first
        console.log("Trying static call...");
        const result = await ethers.provider.call({
            to: contractAddress,
            data: "0x" // This would be empty, but let's try something
        });
        console.log("Static call result:", result);

    } catch (error) {
        console.error("Static call error:", error);
    }
}

debugContract().catch((error) => {
    console.error("Outer error:", error);
    process.exitCode = 1;
});
