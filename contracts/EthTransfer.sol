// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract EthTransfer {
    address public owner;

    event EthTransferred(
        address indexed from,
        address indexed to,
        uint256 amount
    );
    event EthReceived(address indexed sender, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    // Transfer ETH from the caller to a specified address
    function transferEth(
        address _from,
        address payable _to,
        uint256 _amount
    ) public payable {
        require(
            _to != address(0),
            "EthTransfer: cannot transfer to zero address"
        );
        require(_amount > 0, "EthTransfer: amount must be greater than zero");
        require(
            _from.balance >= _amount,
            "EthTransfer: insufficient contract balance"
        );

        // Transfer ETH to the recipient
        (bool success, ) = _to.call{value: _amount}("");
        require(success, "EthTransfer: transfer failed");

        emit EthTransferred(_from, _to, _amount);
    }

    // Get the balance of this contract
    function getContractBalance() public view returns (uint256) {
        return address(this).balance;
    }

    // Get the balance of any address
    function getBalance(address _addr) public view returns (uint256) {
        return _addr.balance;
    }

    // Receive ETH when someone sends it directly to the contract
    receive() external payable {
        emit EthReceived(msg.sender, msg.value);
    }

    // Fallback function for any other ETH sent to the contract
    fallback() external payable {
        emit EthReceived(msg.sender, msg.value);
    }

    // Withdraw all ETH from contract (only owner)
    function withdrawAll() public {
        require(msg.sender == owner, "EthTransfer: only owner can withdraw");
        uint256 balance = address(this).balance;
        require(balance > 0, "EthTransfer: no ETH to withdraw");

        (bool success, ) = owner.call{value: balance}("");
        require(success, "EthTransfer: withdrawal failed");
    }
}

contract CalculatorWithRoyalty {
    address payable public royaltyRecipient;
    uint256 public royaltyPercentage; // Percentage (0-100)

    event Calculation(
        address indexed sender,
        uint256 a,
        uint256 b,
        uint256 result,
        uint256 royaltyPaid
    );

    constructor(address payable _royaltyRecipient, uint256 _royaltyPercentage) {
        require(_royaltyRecipient != address(0), "Invalid royalty address");
        require(_royaltyPercentage <= 100, "Percentage cannot exceed 100");
        royaltyRecipient = _royaltyRecipient;
        royaltyPercentage = _royaltyPercentage;
    }

    function multiply(
        uint256 a,
        uint256 b
    ) public payable returns (uint256, uint256) {
        uint256 result = a * b;

        uint256 royalty = 0;
        if (msg.value > 0 && royaltyPercentage > 0) {
            royalty = (msg.value * royaltyPercentage) / 100;
            (bool sent, ) = royaltyRecipient.call{value: royalty}("");
            require(sent, "Royalty payment failed");
        }

        emit Calculation(msg.sender, a, b, result, royalty);
        return (result, royalty);
    }

    // Allow contract to receive ETH
    receive() external payable {}
}
