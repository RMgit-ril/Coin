pragma solidity >0.5.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyCoin is ERC20 {
    address public owner;

    event Minted(address _to, uint256 _amount);
    event Transfered(address _from, address _to, uint256 _amount);

    constructor(address _owner) ERC20("RMganteng", "RM") {
        uint256 initialSupply = 1_000_000 * 10 ** 18;
        owner = _owner;
        _mint(_owner, initialSupply);
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "you are not owner");
        _;
    }

    function changeOwner(address _newOwner) public onlyOwner {
        require(owner != address(0), "invalid address");
        owner = _newOwner;
    }

    function getOwner() public view virtual returns (address) {
        return owner;
    }

    function mint(address _to, uint256 _amount) public onlyOwner {
        _mint(_to, _amount);
        emit Minted(_to, _amount);
    }

    function transferCoin(address _from, address _to, uint256 _amount) public {
        require(_amount <= balanceOf(_from), "not enough balance");
        _transfer(_from, _to, _amount);
        emit Transfered(_from, _to, _amount);
    }

    function getBalance(address _address) public view returns (uint256) {
        require(_address != address(0), "invalid address");
        require(
            msg.sender == _address,
            "only owner of address can see balance"
        );

        return balanceOf(_address);
    }
}
