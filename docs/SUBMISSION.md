# Solana Blitz V10 submission package

Target: **Friday, 27 November 2026, 22:00 Singapore / 14:00 UTC**. Source: event 17 in the organizer's live public `/api/events` response. Submit at https://build.magicblock.app/?stage=blitz#submit .

## Form copy

**Project name:** ProofPlay

**Description:**
ProofPlay turns a community challenge into a reward promise the program can enforce. A host funds an invitation for a specific player. The player completes a delivery-route puzzle, with each move validated by a Solana program running on MagicBlock’s Ephemeral Rollup. The program computes completion from the route rather than trusting an uploaded score. After commit-and-undelegate settles the result to Solana, only the invited wallet can claim the escrowed reward. Practice is playable without a wallet; funded runs use devnet test SOL. The prototype includes scoped session signing, replayable moves, deadline/refund rules, transaction evidence and a read-only verifier. It verifies valid play, not human identity or bot resistance.

**Suggested categories:** Games, Consumer, Infra (up to three).

**Project website:** https://bebe0307mz.github.io/proofplay/

**GitHub:** https://github.com/bebe0307mz/proofplay

**Pitch & demo:** https://bebe0307mz.github.io/proofplay/demo.html

**Explorer integration proof:** https://explorer.solana.com/tx/CLUJYiSxSGeVL1Kge9AGnbzf8oyCA66SYCtvKe8AJj8bS9brAzSTHxR4f1vFNxj7eXErnL6qdcdQLpjMyQVpqpq?cluster=devnet

This is the real MagicBlock delegation transaction. The evidence file also records the settled result and payout.

**Program address:** `CDszfAGqEWTviKM6m49Gqy6D39BwDFwYDsrSYc49hw3R`

**Additional information:**
Built during Blitz V10 with AI coding assistance. MagicBlock integration is Ephemeral Rollups via the Rust SDK: delegation, per-move transactions, and commit-and-undelegate. The client uses an application-scoped session authority. No VRF, privacy or Session Keys SDK integration is claimed. Testnet only, upgrade authority retained, public puzzle is automatable. See README, exact evidence and verification commands.

## Human fields to fill

Select the actual V10 event, lead first/last name, contact email, country, role(s), and the connected wallet chosen to receive any organizer prize. That payout wallet is a human choice: **do not use the temporary development wallet by default**. Optional: X account and teammate Telegram handles. The package does not invent identity, consent or payout details.

## Submission check

- Website loads signed out, and practice completes.
- Public repository is accessible and `npm ci && npm test` passes.
- Demo URL plays without private Site access.
- Real MagicBlock delegation proof is accessible, with program address entered.
- `npm run verify` passes against current finalized devnet data.
- Description remains within what is actually demonstrated.
- Human fields and any form consent are reviewed by the entrant.

Preparing and publishing this package does not submit the entry or accept organizer terms.
