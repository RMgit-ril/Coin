pragma solidity >0.8.0;

contract Hello {
    string hello = "hello";

    constructor() {}

    function getHello(
        address _owner
    ) public view returns (string memory, address) {
        return (hello, _owner);
    }
}
