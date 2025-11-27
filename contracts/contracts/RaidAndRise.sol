// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract RaidAndRise {
    mapping(address => uint256) public userScore;
    mapping(bytes32 => uint256) public clanScore;

    event RunSubmitted(address indexed player, bytes32 indexed clanId, uint8 difficulty, uint256 score, uint256 reward);

    function submitRun(bytes32 clanId, uint8 difficulty, uint256 score) external {
        require(score > 0, "Score must be > 0");
        require(difficulty == 1 || difficulty == 2, "Invalid difficulty");

        uint256 multiplier = difficulty == 1 ? 1 : 3;
        uint256 reward = score * multiplier;

        userScore[msg.sender] += reward;
        clanScore[clanId] += reward;

        emit RunSubmitted(msg.sender, clanId, difficulty, score, reward);
    }

    function getUserScore(address player) external view returns (uint256) {
        return userScore[player];
    }

    function getClanScore(bytes32 clanId) external view returns (uint256) {
        return clanScore[clanId];
    }
}
