// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateVerification {
    address public admin;

    struct Certificate {
        string studentName;
        string courseName;
        string issuedBy;
        string dateIssued;
        string hashValue;
        bool isValid;
    }

    mapping(string => Certificate) public certificates;

    event CertificateIssued(string hashValue, string studentName, string courseName);
    event CertificateRevoked(string hashValue);

    constructor() {
        admin = msg.sender;
    }

    function issueCertificate(
        string memory _studentName,
        string memory _courseName,
        string memory _issuedBy,
        string memory _dateIssued,
        string memory _hashValue
    ) public {
        require(msg.sender == admin, "Only admin can issue certificates");
        certificates[_hashValue] = Certificate(_studentName, _courseName, _issuedBy, _dateIssued, _hashValue, true);
        emit CertificateIssued(_hashValue, _studentName, _courseName);
    }

    function verifyCertificate(string memory _hashValue) public view returns (bool) {
        return certificates[_hashValue].isValid;
    }

    function revokeCertificate(string memory _hashValue) public {
        require(msg.sender == admin, "Only admin can revoke certificates");
        certificates[_hashValue].isValid = false;
        emit CertificateRevoked(_hashValue);
    }
}
