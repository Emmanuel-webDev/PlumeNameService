// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title PlumeNameService (PNS)
 * @notice A simple name service on Plume Network.
 *         Users register .plume domain names and map them to their address.
 *         Registration fee scales with name length (shorter = more expensive).
 *         Once a name is taken it cannot be re-registered.
 *         The admin can withdraw all accumulated fees.
 *
 * Plume Mainnet : Chain ID 98866  | RPC https://rpc.plume.org
 * Plume Testnet : Chain ID 98867  | RPC https://testnet-rpc.plume.org
 */
contract PlumeNameService {

    // ─────────────────────────────────────────────────────────────────────────
    // Structs
    // ─────────────────────────────────────────────────────────────────────────

    struct Profile {
        address wallet;           // wallet address of the domain owner
        string  displayName;      // optional human-readable name e.g. "John Doe"
        string  bio;              // short bio / description
        string  avatarUrl;        // link to avatar image (IPFS or https)
        string  twitterHandle;    // social handle e.g. "@john" 
        uint256 registeredAt;     // block.timestamp when domain was first registered
        uint256 domainsOwned;     // how many .plume domains this wallet holds
    }

    // ─────────────────────────────────────────────────────────────────────────
    // State
    // ─────────────────────────────────────────────────────────────────────────

    address public admin;

    /// @dev full domain (e.g. "alice.plume") => owner address
    mapping(string => address) private _nameToOwner;

    /// @dev owner address => list of full domains they own
    mapping(address => string[]) private _ownerToNames;

    /// @dev wallet address => Profile
    mapping(address => Profile) private _profiles;

    // ─────────────────────────────────────────────────────────────────────────
    // Pricing  (in wei, paid in native PLUME)
    //
    //  3   chars  : 5 PLUME
    //  4   chars  : 3 PLUME
    //  5+  chars  : 1 PLUME
    // ─────────────────────────────────────────────────────────────────────────
    uint256 public constant PRICE_3_CHARS     = 5 ether;
    uint256 public constant PRICE_4_CHARS     = 3 ether;
    uint256 public constant PRICE_5PLUS_CHARS = 1 ether;

    uint256 public constant MIN_LENGTH = 3;
    uint256 public constant MAX_LENGTH = 60;

    // ─────────────────────────────────────────────────────────────────────────
    // Events
    // ─────────────────────────────────────────────────────────────────────────

    event NameRegistered(
        string  indexed name,
        address indexed owner,
        uint256         fee
    );

    event ProfileUpdated(address indexed wallet);

    event FeesWithdrawn(address indexed to, uint256 amount);

    event AdminTransferred(address indexed previousAdmin, address indexed newAdmin);

    // ─────────────────────────────────────────────────────────────────────────
    // Errors
    // ─────────────────────────────────────────────────────────────────────────

    error NotAdmin();
    error NameAlreadyRegistered(string name);
    error NameNotRegistered(string name);
    error NotNameOwner(string name);
    error InsufficientFee(uint256 required, uint256 sent);
    error InvalidName(string reason);
    error ZeroAddress();
    error WithdrawFailed();
    error NoProfileFound();

    // ─────────────────────────────────────────────────────────────────────────
    // Modifiers
    // ─────────────────────────────────────────────────────────────────────────

    modifier onlyAdmin() {
        if (msg.sender != admin) revert NotAdmin();
        _;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Constructor
    // ─────────────────────────────────────────────────────────────────────────

    constructor() {
        admin = msg.sender;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Registration + Profile (single function)
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * @notice Register a .plume domain and populate your profile in one transaction.
     * @param name          The label without suffix (e.g. "alice" → stored as "alice.plume").
     * @param bio           A short bio or description.
     * @param avatarUrl     URL to your avatar image (IPFS or https).
     * @param twitterHandle Your Twitter/X handle e.g. "@alice".
     */
    function register(
        string  calldata name,
        string  calldata bio,
        string  calldata avatarUrl,
        string  calldata twitterHandle
    ) external payable {

        // ── 1. Normalize & validate ───────────────────────────────────────────
        string memory normalized = _normalize(name);

        uint256 nameLen = bytes(normalized).length;
        if (nameLen < MIN_LENGTH) revert InvalidName("Character length too short");
        if (nameLen > MAX_LENGTH) revert InvalidName("Character length too long");

        _validateName(normalized);

        // ── 2. Build full domain ──────────────────────────────────────────────
        string memory fullDomain = _addSuffix(normalized);

        // ── 3. Check availability ─────────────────────────────────────────────
        if (_nameToOwner[fullDomain] != address(0)) {
            revert NameAlreadyRegistered(fullDomain);
        }

        // ── 4. Check fee — msg.value is automatically held by the contract ────
        uint256 required = registrationFee(normalized);
        if (msg.value < required) {
            revert InsufficientFee(required, msg.value);
        }

        // ── 5. Store domain under full domain key ─────────────────────────────
        _nameToOwner[fullDomain] = msg.sender;
        _ownerToNames[msg.sender].push(fullDomain);

        // ── 6. Create / update profile ────────────────────────────────────────
        Profile storage profile = _profiles[msg.sender];
        if (profile.wallet == address(0)) {
            profile.wallet       = msg.sender;
            profile.registeredAt = block.timestamp;
            profile.domainsOwned = 1;
        } else {
            profile.domainsOwned += 1;
        }
        profile.displayName   = fullDomain;
        profile.bio           = bio;
        profile.avatarUrl     = avatarUrl;
        profile.twitterHandle = twitterHandle;

        // ── 7. Refund overpayment ─────────────────────────────────────────────
        uint256 excess = msg.value - required;
        if (excess > 0) {
            (bool ok, ) = msg.sender.call{value: excess}("");
            require(ok, "Refund failed");
        }

        emit NameRegistered(fullDomain, msg.sender, required);
        emit ProfileUpdated(msg.sender);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Profile — update only
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * @notice Update profile data after registration without registering a new domain.
     */
    function updateProfile(
        string  calldata displayName,
        string  calldata bio,
        string  calldata avatarUrl,
        string  calldata twitterHandle
    ) external {
        Profile storage profile = _profiles[msg.sender];
        if (profile.wallet == address(0)) revert NoProfileFound();

        profile.displayName   = displayName;
        profile.bio           = bio;
        profile.avatarUrl     = avatarUrl;
        profile.twitterHandle = twitterHandle;

        emit ProfileUpdated(msg.sender);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Admin
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * @notice Withdraw all accumulated registration fees.
     */
    function withdrawFees() external onlyAdmin {
        uint256 balance = address(this).balance;
        (bool ok, ) = msg.sender.call{value: balance}("");
        if (!ok) revert WithdrawFailed();
        emit FeesWithdrawn(msg.sender, balance);
    }

    /**
     * @notice Transfer the admin role.
     */
    function transferAdmin(address newAdmin) external onlyAdmin {
        if (newAdmin == address(0)) revert ZeroAddress();
        emit AdminTransferred(admin, newAdmin);
        admin = newAdmin;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Views
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * @notice Get the full profile of a wallet address.
     */
    function getProfile(address wallet) external view returns (Profile memory) {
        if (_profiles[wallet].wallet == address(0)) revert NoProfileFound();
        return _profiles[wallet];
    }

    /**
     * @notice Get the profile attached to a domain name.
     * @param name  Label ("alice") or full domain ("alice.plume") — both accepted.
     */
    function getProfileByName(string calldata name) external view returns (Profile memory) {
        address owner = _nameToOwner[_toFullDomain(name)];
        if (owner == address(0)) revert NameNotRegistered(name);
        return _profiles[owner];
    }

    /**
     * @notice Get the owner of a domain.
     */
    function ownerOf(string calldata name) external view returns (address) {
        return _nameToOwner[_toFullDomain(name)];
    }

    /**
     * @notice Check whether a domain is available.
     */
    function isAvailable(string calldata name) external view returns (bool) {
        return _nameToOwner[_toFullDomain(name)] == address(0);
    }

    /**
     * @notice Get all domains owned by an address.
     */
    function namesOf(address owner) external view returns (string[] memory) {
        return _ownerToNames[owner];
    }

    /**
     * @notice Get the registration fee for a label (without .plume suffix).
     */
    function registrationFee(string memory name) public pure returns (uint256) {
        uint256 len = bytes(name).length;
        if (len == 3) return PRICE_3_CHARS;
        if (len == 4) return PRICE_4_CHARS;
        return PRICE_5PLUS_CHARS;
    }

    /**
     * @notice Total fees accumulated in the contract.
     */
    function totalFees() external view returns (uint256) {
        return address(this).balance;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Internals
    // ─────────────────────────────────────────────────────────────────────────

    function _normalize(string calldata name) internal pure returns (string memory) {
        return _toLower(name);
    }

    function _toLower(string memory str) internal pure returns (string memory) {
        bytes memory bStr   = bytes(str);
        bytes memory bLower = new bytes(bStr.length);
        for (uint256 i = 0; i < bStr.length; i++) {
            bLower[i] = (bStr[i] >= 0x41 && bStr[i] <= 0x5A)
                ? bytes1(uint8(bStr[i]) + 32)
                : bStr[i];
        }
        return string(bLower);
    }

    function _addSuffix(string memory label) internal pure returns (string memory) {
        return string(abi.encodePacked(label, ".plume"));
    }

    function _toFullDomain(string calldata name) internal pure returns (string memory) {
        string memory lower = _toLower(name);
        bytes memory b = bytes(lower);
        if (b.length > 6) {
            bool hasSuffix = (
                b[b.length - 6] == 0x2E && // .
                b[b.length - 5] == 0x70 && // p
                b[b.length - 4] == 0x6C && // l
                b[b.length - 3] == 0x75 && // u
                b[b.length - 2] == 0x6D && // m
                b[b.length - 1] == 0x65    // e
            );
            if (hasSuffix) return lower;
        }
        return _addSuffix(lower);
    }

    function _validateName(string memory name) internal pure {
        bytes memory b   = bytes(name);
        uint256      len = b.length;

        if (b[0] == 0x2D || b[len - 1] == 0x2D) {
            revert InvalidName("Hyphen cannot be first or last character");
        }

        for (uint256 i = 0; i < len; i++) {
            bytes1 c      = b[i];
            bool isLower  = (c >= 0x61 && c <= 0x7A); // a-z
            bool isDigit  = (c >= 0x30 && c <= 0x39); // 0-9
            bool isHyphen = (c == 0x2D);               // -
            if (!isLower && !isDigit && !isHyphen) {
                revert InvalidName("Only a-z, 0-9, and hyphen allowed");
            }
        }
    }
}