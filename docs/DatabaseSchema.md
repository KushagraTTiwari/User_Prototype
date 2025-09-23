# Database Schema

This project uses MongoDB with Mongoose to store user credentials and profile details.

## Collections

- users

## users document shape

- name: String, required, trimmed, 2–120 chars
- email: String, required, unique, lowercased, regex-validated
- password: String, required, bcrypt-hashed, minimum 8 chars
- phone: String, optional, trimmed
- address: String, optional, trimmed, up to 512 chars
- role: String, enum ['user','admin'], default 'user'
- isUserVerified: Boolean, default false
- profile_image: String, optional
- is_deleted: Boolean, default false (soft delete)
- created_at: Date, default now
- updated_at: Date, updated via hooks

## Validations and Integrity

- Unique index on `email` prevents duplicates
- Regex email validation prevents malformed addresses
- Required constraints for `name`, `email`, `password`
- Length constraints for `name`, `password`, `address`
- Enum constraint for `role`
- Pre-save and pre-update hooks update timestamps
- Passwords stored only as bcrypt hashes

## Indexes

- Ensure an index on `email` with `{ unique: true }`
