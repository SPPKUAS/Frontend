# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 19 + Vite + Tailwind CSS v4 + TypeScript. Frontend target is a NestJS backend and PostgreSQL database. The current prototype stores session, account, and consultation data in the browser.

## Users

- Primary users: coastal-land farmers and agricultural extension officers who assist them.
- Secondary users: students and lecturers evaluating the expert system as an academic project.

Users operate before planting season, often on a phone in the field with limited connectivity. They are not technical experts and need simple language and clear steps. Some do not have laboratory soil-test results.

## Product Purpose

Help users assess coastal land suitability quickly, understand the land's limiting factors and their severity, identify suitable crops, see possible land improvements, compare results before and after improvements, and retain consultation history.

The product provides a result in six suitability levels, a Certainty Factor value, limiting factors, crop recommendations, and improvement actions. It supports Lab & Lapangan mode with laboratory data and Lapangan-only mode without laboratory data.

## Positioning

Unlike a manual estimate, the product applies written expert rules consistently, explains limiting factors, and shows confidence instead of returning only a final score. It is an educational preliminary assessment tool that supports agronomic assessment, not a replacement for one.

## Operating Context

Primary workflows include:

1. Entering land identity and field observations.
2. Optionally entering laboratory data.
3. Reviewing a diagnosis and suitable crops.
4. Saving consultation history.
5. Editing data to simulate improvements and comparing before/after results.

The interface is used in coastal agricultural contexts and may need to remain understandable for non-experts in field conditions.

## Capabilities and Constraints

- All interface copy is in Indonesian.
- Consultations currently run locally in the browser.
- A production integration is intended for a NestJS backend and PostgreSQL database.
- Required terminology: Mode Lab & Lapangan, Certainty Factor, 6 tingkat kesesuaian, faktor pembatas, rekomendasi tanaman, and tindakan perbaikan.
- Coastal-land risks include high salinity, sandy soil, limited freshwater, and strong wind.

## Brand Commitments

The product is named SPPK Lahan Pesisir. It must remain framed as educational and must not imply that its diagnosis replaces professional agronomic assessment.

## Evidence on Hand

The incumbent frontend is implemented in `src/App.tsx` and includes a six-level result model, field and laboratory inputs, crop suggestions, consultation history, account states, and an admin view.

No independent agronomic rulebook or evidence for the underlying diagnosis model is currently documented in the repository.

## Product Principles

1. Make expert assessment understandable to non-technical users.
2. Explain every result through factors and confidence, not only a final score.
3. Provide value with or without laboratory data.
4. Show practical improvement paths and enable before/after comparison.
5. Preserve the distinction between preliminary guidance and professional agronomic assessment.

## Accessibility & Inclusion

- Target WCAG AA contrast.
- Use touch targets of at least 44px.
- Respect `prefers-reduced-motion` for all animations.
