import { network } from "hardhat";

const { ethers } = await network.connect();

async function main() {
    const [deployer, recipient] = await ethers.getSigners();
    console.log("📝 Deployer address:", deployer.address);
    console.log("📝 Recipient address:", recipient.address);

    // 1️⃣ Deploy the EthTransfer contract
    console.log("\n1️⃣ Deploying EthTransfer contract...");
    const EthTransfer = await ethers.getContractFactory("EthTransfer");
    const ethTransfer = await EthTransfer.deploy();
    await ethTransfer.waitForDeployment();

    const contractAddress = await ethTransfer.getAddress();
    console.log("✅ EthTransfer contract deployed to:", contractAddress);

    // 2️⃣ Check initial balances
    console.log("\n2️⃣ Checking initial balances...");
    const deployerBalance = await ethers.provider.getBalance(deployer.address);
    const recipientBalance = await ethers.provider.getBalance(recipient.address);

    console.log("Deployer ETH balance:", ethers.formatEther(deployerBalance));
    console.log("Recipient ETH balance:", ethers.formatEther(recipientBalance));

    // 3️⃣ Send some ETH to the contract first
    console.log("\n3️⃣ Sending 10 ETH to the recipient");
    const sendTx = await deployer.sendTransaction({
        from: deployer.address,
        to: recipient.address,
        value: ethers.parseEther("10")
    });
    await sendTx.wait();

    console.log("\n5️⃣ Checking final balances...");
    const finalDeployerBalance = await ethers.provider.getBalance(deployer.address);
    const finalRecipientBalance = await ethers.provider.getBalance(recipient.address);

    console.log("Deployer ETH balance:", ethers.formatEther(finalDeployerBalance));
    console.log("Recipient ETH balance:", ethers.formatEther(finalRecipientBalance));

    console.log("\n✅ ETH Transfer Demo completed successfully!");
}

// Error handling
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
