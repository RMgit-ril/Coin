import hre from "hardhat";

async function main() {
    // 1️⃣ Compile and deploy the contract
    const Hello = await hre.ethers.getContractFactory("Hello");
    const H = await Hello.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");

    const [deployer] = await hre.ethers.getSigners();

    const [message, owner] = await H.getHello(deployer.address);

    console.log("📜 Contract output:");
    console.log("Message:", message);
    console.log("Owner:", owner);

}
// 4️⃣ Run the script safely
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});