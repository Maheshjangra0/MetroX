# Security Specification for MetroX Firestore Database

## 1. Data Invariants
- `stations`: Public read access for all metro passengers. Write access restricted to authenticated administrative users.
- `networkMetrics`: Public read access for network operational stats. Write access restricted to authenticated admin users.
- Valid station IDs must be string identifiers up to 128 characters matching `^[a-zA-Z0-9_\\-]+$`.

## 2. The Dirty Dozen Payloads
1. Injecting 1MB junk document ID into `/stations/` -> Blocked by `isValidId()`.
2. Setting non-array value for `lines` field -> Blocked by type verification.
3. Unauthenticated write to `/stations/dmrc_1` -> Blocked by auth requirement.
4. Setting empty station name string -> Blocked by min size string constraint.
5. Missing required fields in `/stations/` -> Blocked by strict schema keys check.
6. Malformed `networkMetrics` payload missing route length -> Blocked by schema validation.
7. Spoofing admin write without authentication -> Blocked by `request.auth != null`.
8. Overwriting station ID with another data type -> Blocked by type safety check.
9. Attempting shadow fields in station document update -> Blocked by `affectedKeys().hasOnly()`.
10. Excessive array size for station lines (> 10) -> Blocked by array size limit.
11. Invalid timestamp injection -> Blocked by server time verification.
12. Deleting master station records without admin status -> Blocked.

## 3. Test Runner
Verification via `firestore.rules`.
